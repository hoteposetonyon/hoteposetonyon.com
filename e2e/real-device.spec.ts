import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

type LoseContextExtension = { loseContext(): void; restoreContext(): void };

type DeviceWebGLWindow = Window & {
  __deviceWebGL?: {
    canvas: HTMLCanvasElement;
    context: WebGLRenderingContext | WebGL2RenderingContext;
    lose: LoseContextExtension;
  };
};

test("physical mobile browser loads the portfolio and mobile navigation works", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
  const device = await page.evaluate(() => ({
    userAgent: navigator.userAgent,
    width: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    devicePixelRatio: window.devicePixelRatio,
    touchPoints: navigator.maxTouchPoints,
    viewport: document.querySelector("meta[name=viewport]")?.getAttribute("content") ?? null,
  }));
  expect(device.touchPoints).toBeGreaterThan(0);
  expect(device.documentWidth).toBeLessThanOrEqual(device.width);
  expect(device.viewport ?? "").toContain("width=device-width");
  console.log("REAL_DEVICE_PROFILE", JSON.stringify(device));

  const trigger = page.getByRole("button", { name: "Open navigation menu" });
  await expect(trigger).toBeVisible();
  await trigger.tap();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "About" }).tap();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator("#about")).toBeVisible();

  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
});

test("physical mobile GPU supports WebGL context loss and successful restoration", async ({ page }) => {
  await page.goto("/");
  const profile = await page.evaluate((): { supported: boolean; reason?: string; version?: string; renderer?: string; initiallyLost?: boolean } => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    canvas.style.cssText = "position:fixed;left:-1000px;top:0;width:64px;height:64px";
    document.body.appendChild(canvas);
    const context = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!context) return { supported: false, reason: "WebGL context creation failed" };
    const lose = context.getExtension("WEBGL_lose_context");
    if (!lose) return { supported: false, reason: "WEBGL_lose_context extension unavailable" };
    const debug = context.getExtension("WEBGL_debug_renderer_info");
    const renderer = debug
      ? context.getParameter(debug.UNMASKED_RENDERER_WEBGL)
      : context.getParameter(context.RENDERER);
    (window as DeviceWebGLWindow).__deviceWebGL = { canvas, context, lose };
    return {
      supported: true,
      version: context.getParameter(context.VERSION),
      renderer,
      initiallyLost: context.isContextLost(),
    };
  });
  expect(profile.supported, profile.reason ?? "WebGL is unavailable on this device").toBe(true);
  expect(profile.initiallyLost).toBe(false);
  console.log("REAL_DEVICE_WEBGL", JSON.stringify(profile));

  const lost = await page.evaluate(() => {
    const probe = (window as DeviceWebGLWindow).__deviceWebGL;
    if (!probe) throw new Error("WebGL probe was not created");
    return new Promise<{ event: boolean; contextLost: boolean }>((resolve) => {
      const timeout = window.setTimeout(() => resolve({ event: false, contextLost: probe.context.isContextLost() }), 10000);
      probe.canvas.addEventListener("webglcontextlost", (event) => {
        event.preventDefault();
        window.clearTimeout(timeout);
        resolve({ event: true, contextLost: probe.context.isContextLost() });
      }, { once: true });
      probe.lose.loseContext();
    });
  });
  expect(lost.event).toBe(true);
  expect(lost.contextLost).toBe(true);

  const restored = await page.evaluate(() => {
    const probe = (window as DeviceWebGLWindow).__deviceWebGL;
    if (!probe) throw new Error("WebGL probe was not created");
    return new Promise<{ event: boolean; contextLost: boolean }>((resolve) => {
      const timeout = window.setTimeout(() => resolve({ event: false, contextLost: probe.context.isContextLost() }), 15000);
      probe.canvas.addEventListener("webglcontextrestored", () => {
        window.clearTimeout(timeout);
        resolve({ event: true, contextLost: probe.context.isContextLost() });
      }, { once: true });
      probe.lose.restoreContext();
    });
  });
  expect(restored.event).toBe(true);
  expect(restored.contextLost).toBe(false);
  await page.evaluate(() => (window as DeviceWebGLWindow).__deviceWebGL?.canvas.remove());
});
