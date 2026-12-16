import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

type WebGLTestWindow = Window & { __webglLost?: boolean; __webglRestored?: boolean; __restoreWebGL?: () => void };

test("desktop page has no automatically detected WCAG A/AA violations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("main")).toBeVisible();
  await page.evaluate(async () => {
    const entrance = document.querySelector(".hero-copy-wrap .hero-entrance");
    if (entrance) {
      await Promise.all(entrance.getAnimations().map((animation) => animation.finished.catch(() => undefined)));
    }
  });

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("mobile navigation works with keyboard and has no detected violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.evaluate(async () => {
    const entrance = document.querySelector(".hero-copy-wrap .hero-entrance");
    if (entrance) {
      await Promise.all(entrance.getAnimations().map((animation) => animation.finished.catch(() => undefined)));
    }
  });

  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();

  const trigger = page.getByRole("button", { name: "Open navigation menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "Home" })).toBeFocused();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  const aboutLink = menu.getByRole("link", { name: "About" });
  await aboutLink.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeHidden();

  await expect(page).toHaveURL(/\/about$/);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});

test("cinematic opening is omitted when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator(".cinematic-opening")).toHaveCount(0);
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.locator(".hero-portrait-frame img")).toBeVisible();
});

test("changing to reduced motion dismisses an active cinematic intro", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const intro = page.locator(".cinematic-opening");
  await expect(intro).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(intro).toHaveCount(0);
});

test("reduced motion keeps the hero scene static while preserving the visible fallback and portrait", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator(".cinematic-opening")).toHaveCount(0);
  const scene = page.locator(".hero-experience .three-hero-scene");
  const fallback = page.locator(".hero-experience .three-hero-scene.three-hero-static, .hero-experience .three-hero-fallback.three-hero-static");
  await expect.poll(async () => (await scene.count()) + (await fallback.count())).toBeGreaterThan(0);
  if (await scene.count()) await expect(scene).toBeVisible();
  else await expect(fallback).toBeVisible();
  await expect(page.locator(".hero-portrait-frame img")).toBeVisible();

  const dimensions = await page.evaluate(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  expect(dimensions).toBe(true);
});

test("responsive navigation has no horizontal overflow across phone, tablet and desktop widths", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  for (const width of [320, 360, 390, 430, 650, 768, 800, 820, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    if (width <= 1100) {
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeHidden();
    } else {
      await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeHidden();
    }
    const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(dimensions.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});


test("desktop hero renders WebGL or a visible static fallback", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const canvas = page.locator(".hero-experience .three-hero-scene canvas");
  const fallback = page.locator(".hero-experience .three-hero-scene.three-hero-static, .hero-experience .three-hero-fallback.three-hero-static");
  await expect.poll(async () => (await canvas.count()) + (await fallback.count())).toBeGreaterThan(0);
  if (await canvas.count()) await expect(canvas.first()).toBeVisible();
  else await expect(fallback).toBeVisible();
  await expect(page.locator(".hero-visual-motion")).toBeVisible();
});

test("desktop hero falls back cleanly when WebGL is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".hero-experience .three-hero-scene.three-hero-static, .hero-experience .three-hero-fallback.three-hero-static")).toBeVisible();
  await expect(page.locator(".hero-visual-motion")).toBeVisible();
});


test("WebGL context loss and restoration toggle the fallback on a live WebGL context", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "The controlled WebGL lifecycle test runs in Chromium only");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const canvas = page.locator(".three-hero-scene canvas");
  await expect(canvas).toBeVisible();
  // Do not dispatch context loss until the app's own renderer lifecycle listeners are attached.
  await expect(canvas).toHaveAttribute("data-webgl-lifecycle-ready", "true");
  const contextInfo = await canvas.evaluate((element) => {
    const htmlCanvas = element as HTMLCanvasElement;
    const gl = htmlCanvas.getContext("webgl2") || htmlCanvas.getContext("webgl");
    if (!gl) throw new Error("Chromium did not create a WebGL context");
    const extension = gl.getExtension("WEBGL_lose_context");
    if (!extension) throw new Error("WEBGL_lose_context extension is unavailable");
    (window as WebGLTestWindow).__restoreWebGL = () => extension.restoreContext();
    htmlCanvas.addEventListener("webglcontextlost", () => { (window as WebGLTestWindow).__webglLost = true; }, { once: true });
    htmlCanvas.addEventListener("webglcontextrestored", () => { (window as WebGLTestWindow).__webglRestored = true; }, { once: true });
    return { version: gl.getParameter(gl.VERSION), renderer: gl.getParameter(gl.RENDERER), lost: gl.isContextLost() };
  });
  expect(contextInfo.version).toMatch(/WebGL/);
  expect(contextInfo.lost).toBe(false);
  await canvas.evaluate((element) => {
    const htmlCanvas = element as HTMLCanvasElement;
    const gl = htmlCanvas.getContext("webgl2") || htmlCanvas.getContext("webgl");
    gl!.getExtension("WEBGL_lose_context")!.loseContext();
  });
  await page.waitForFunction(() => (window as WebGLTestWindow).__webglLost === true);
  await expect(page.locator(".three-hero-context-fallback")).toBeVisible();
  await page.evaluate(() => {
    const restore = (window as WebGLTestWindow).__restoreWebGL;
    if (!restore) throw new Error("WebGL restore callback was not registered");
    restore();
  });
  await page.waitForFunction(() => (window as WebGLTestWindow).__webglRestored === true, null, { timeout: 15000 });
  await page.waitForFunction(() => {
    const canvasElement = document.querySelector(".three-hero-scene canvas") as HTMLCanvasElement | null;
    const gl = canvasElement?.getContext("webgl2") || canvasElement?.getContext("webgl");
    return Boolean(gl && !gl.isContextLost());
  }, null, { timeout: 15000 });
  await expect(page.locator(".three-hero-context-fallback")).toHaveCount(0);
  await expect(canvas).toBeVisible();
  test.info().annotations.push({ type: "webgl", description: `Version: ${contextInfo.version}; renderer: ${contextInfo.renderer}` });
});
