import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

type LoseContextExtension = { loseContext(): void; restoreContext(): void };
type DeviceWebGLWindow = Window & {
  __portfolioContextLost?: boolean;
  __portfolioContextRestored?: boolean;
  __portfolioWebGL?: {
    canvas: HTMLCanvasElement;
    context: WebGLRenderingContext | WebGL2RenderingContext;
    extension: LoseContextExtension;
  };
};

test("physical Android Chrome or iPhone Safari loads and supports touch navigation", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded", timeout: 60_000 });
  await expect(page.getByRole("main")).toBeVisible();
  const device = await page.evaluate(() => ({
    userAgent: navigator.userAgent,
    width: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    devicePixelRatio: window.devicePixelRatio,
    touchPoints: navigator.maxTouchPoints,
    viewport: document.querySelector("meta[name=viewport]")?.getAttribute("content") ?? null,
  }));
  expect(device.userAgent).toMatch(/Android|iPhone|iPad/i);
  expect(device.touchPoints).toBeGreaterThan(0);
  expect(device.documentWidth).toBeLessThanOrEqual(device.width);
  expect(device.viewport ?? "").toContain("width=device-width");
  console.log("PHYSICAL_DEVICE_PROFILE", JSON.stringify(device));

  const heroFallback = page.locator(".hero-experience .three-hero-scene.three-hero-static, .hero-experience .three-hero-fallback.three-hero-static");
  const heroCanvas = page.locator(".hero-experience .three-hero-scene canvas");
  await expect.poll(async () => (await heroFallback.count()) + (await heroCanvas.count())).toBeGreaterThan(0);
  if (await heroFallback.count()) await expect(heroFallback).toBeVisible();
  else await expect(heroCanvas).toBeVisible();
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

test("physical device GPU restores the portfolio Three.js canvas after context loss", async ({ page }) => {
  // Force the desktop 3D branch only in this test so the real device GPU exercises the actual portfolio Canvas.
  await page.addInitScript(() => {
    const nativeMatchMedia = window.matchMedia.bind(window);
    window.matchMedia = ((query: string) => {
      if (query.includes("(pointer: coarse)") && query.includes("(max-width:")) {
        return {
          matches: false,
          media: query,
          onchange: null,
          addListener() {},
          removeListener() {},
          addEventListener() {},
          removeEventListener() {},
          dispatchEvent() { return false; },
        } as MediaQueryList;
      }
      return nativeMatchMedia(query);
    }) as typeof window.matchMedia;
  });

  await page.goto("/", { waitUntil: "domcontentloaded", timeout: 60_000 });
  const canvas = page.locator(".hero-experience .three-hero-scene canvas");
  await expect(canvas).toBeVisible({ timeout: 60_000 });
  const profile = await canvas.evaluate((element) => {
    const htmlCanvas = element as HTMLCanvasElement;
    const context = htmlCanvas.getContext("webgl2") || htmlCanvas.getContext("webgl");
    if (!context) throw new Error("The portfolio Canvas did not create a WebGL context");
    const extension = context.getExtension("WEBGL_lose_context");
    if (!extension) throw new Error("WEBGL_lose_context is unavailable on this device GPU");
    const debug = context.getExtension("WEBGL_debug_renderer_info");
    const renderer = debug
      ? context.getParameter(debug.UNMASKED_RENDERER_WEBGL)
      : context.getParameter(context.RENDERER);
    (window as DeviceWebGLWindow).__portfolioWebGL = { canvas: htmlCanvas, context, extension };
    htmlCanvas.addEventListener("webglcontextlost", () => {
      (window as DeviceWebGLWindow).__portfolioContextLost = true;
    }, { once: true });
    htmlCanvas.addEventListener("webglcontextrestored", () => {
      (window as DeviceWebGLWindow).__portfolioContextRestored = true;
    }, { once: true });
    return {
      version: context.getParameter(context.VERSION),
      renderer: String(renderer),
      debugRendererInfoAvailable: Boolean(debug),
      initiallyLost: context.isContextLost(),
    };
  });

  expect(profile.version).toMatch(/WebGL/i);
  expect(profile.renderer).not.toMatch(/swiftshader|llvmpipe|softpipe|software rasterizer/i);
  expect(profile.initiallyLost).toBe(false);
  console.log("PORTFOLIO_SCENE_GPU", JSON.stringify(profile));

  await page.evaluate(() => {
    const webgl = (window as DeviceWebGLWindow).__portfolioWebGL;
    if (!webgl) throw new Error("Portfolio WebGL controller was not registered");
    webgl.extension.loseContext();
  });
  await page.waitForFunction(() => (window as DeviceWebGLWindow).__portfolioContextLost === true);
  await expect(page.locator(".three-hero-context-fallback")).toBeVisible();
  await expect(canvas).toBeVisible();

  await page.evaluate(() => {
    const webgl = (window as DeviceWebGLWindow).__portfolioWebGL;
    if (!webgl) throw new Error("Portfolio WebGL controller was not registered");
    webgl.extension.restoreContext();
  });
  await page.waitForFunction(() => (window as DeviceWebGLWindow).__portfolioContextRestored === true, null, { timeout: 20_000 });
  await page.waitForFunction(() => {
    const webgl = (window as DeviceWebGLWindow).__portfolioWebGL;
    return Boolean(webgl && !webgl.context.isContextLost());
  }, null, { timeout: 20_000 });
  await expect(page.locator(".three-hero-context-fallback")).toHaveCount(0, { timeout: 20_000 });
  await expect(canvas).toBeVisible();

  const recovered = await canvas.evaluate((element) => {
    const htmlCanvas = element as HTMLCanvasElement;
    const context = htmlCanvas.getContext("webgl2") || htmlCanvas.getContext("webgl");
    return { contextAvailable: Boolean(context), contextLost: context?.isContextLost() ?? true };
  });
  expect(recovered.contextAvailable).toBe(true);
  expect(recovered.contextLost).toBe(false);
  console.log("PORTFOLIO_SCENE_RECOVERED", JSON.stringify(recovered));
});
