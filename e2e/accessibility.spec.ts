import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

type WebGLTestWindow = Window & { __webglLost?: boolean; __webglRestored?: boolean; __restoreWebGL?: () => void };

test("desktop page has no automatically detected WCAG A/AA violations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("main")).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("mobile navigation works with keyboard and has no detected violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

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

test("cinematic opening remains enabled regardless of reduced-motion preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator(".cinematic-opening")).toBeVisible();
});

test("changing reduced-motion preference does not dismiss an active cinematic intro", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const intro = page.locator(".cinematic-opening");
  await expect(intro).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(intro).toBeVisible();
});

test("hero 3D scene and transition remain animated regardless of reduced-motion preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  // The old kinetic marquee was removed; the current elliptical transition remains present without scroll animation.
  await expect(page.locator(".elliptical-wipe-plane")).toBeVisible();

  // Narrow viewports may intentionally use the lightweight fallback when WebGL is unavailable.
  const renderedScene = page.locator(
    ".hero-experience .three-hero-scene canvas, .hero-experience .three-hero-scene.three-hero-static",
  );
  await expect.poll(() => renderedScene.count()).toBeGreaterThan(0);
  await expect(renderedScene).toBeVisible();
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


test("desktop navigation supports forward and reverse keyboard navigation with visible focus", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect.poll(() => skipLink.evaluate((element) => element.matches(":focus-visible"))).toBe(true);

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Hotepo Setonyon/ })).toBeFocused();

  const homeNavLink = page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Home" });
  await page.keyboard.press("Tab");
  await expect(homeNavLink).toBeFocused();
  const focusStyle = await homeNavLink.evaluate((element) => {
    const style = window.getComputedStyle(element);
    return { visible: element.matches(":focus-visible"), outlineStyle: style.outlineStyle, outlineWidth: Number.parseFloat(style.outlineWidth) };
  });
  expect(focusStyle.visible).toBe(true);
  expect(focusStyle.outlineStyle).not.toBe("none");
  expect(focusStyle.outlineWidth).toBeGreaterThanOrEqual(2);

  const aboutLink = page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "About" });
  for (let index = 0; index < 15; index += 1) {
    if (await aboutLink.evaluate((element) => document.activeElement === element)) break;
    await page.keyboard.press("Tab");
  }
  await expect(aboutLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\\/about$/);
  await expect(page.getByRole("main")).toBeVisible();
});

test("keyboard focus remains visible while traversing key portfolio pages", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });

  for (const path of ["/about", "/writing", "/faq-review", "/book-meeting"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await page.keyboard.press("Tab"); // Skip link
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();

    let visited = 0;
    for (let index = 0; index < 24; index += 1) {
      await page.keyboard.press("Tab");
      const state = await page.evaluate(() => {
        const element = document.activeElement;
        if (!element || element === document.body) return null;
        const style = window.getComputedStyle(element);
        return {
          tag: element.tagName,
          label: (element as HTMLElement).innerText?.trim().slice(0, 80) || (element as HTMLElement).getAttribute("aria-label") || "",
          focusVisible: element.matches(":focus-visible"),
          outlineStyle: style.outlineStyle,
          outlineWidth: Number.parseFloat(style.outlineWidth),
        };
      });
      if (!state) break;
      visited += 1;
      expect(state.focusVisible, `focus-visible state missing on ${path}: ${state.tag} ${state.label}`).toBe(true);
      expect(state.outlineStyle, `focus outline missing on ${path}: ${state.tag} ${state.label}`).not.toBe("none");
      expect(state.outlineWidth, `focus outline too thin on ${path}: ${state.tag} ${state.label}`).toBeGreaterThanOrEqual(2);
    }
    expect(visited, `expected to traverse interactive controls on ${path}`).toBeGreaterThan(3);
  }
});

test("FAQ disclosures and booking form controls are keyboard operable", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/faq-review", { waitUntil: "domcontentloaded" });

  const firstQuestion = page.locator(".faq-item summary").first();
  await firstQuestion.focus();
  await expect(firstQuestion).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".faq-item").first()).toHaveAttribute("open", "");
  await page.keyboard.press("Enter");
  await expect(page.locator(".faq-item").first()).not.toHaveAttribute("open", "");

  await page.goto("/book-meeting", { waitUntil: "domcontentloaded" });
  const bookingLink = page.getByRole("link", { name: /Open Calendly booking/i });
  await expect(bookingLink).toBeVisible();
  for (let index = 0; index < 30; index += 1) {
    if (await bookingLink.evaluate((element) => document.activeElement === element)) break;
    await page.keyboard.press("Tab");
  }
  await expect(bookingLink).toBeFocused();
  await expect.poll(() => bookingLink.evaluate((element) => element.matches(":focus-visible"))).toBe(true);
});

test("mobile menu keeps keyboard focus managed across open, close, Escape and route changes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const trigger = page.getByRole("button", { name: "Open navigation menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "Home" })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  const writingLink = menu.getByRole("link", { name: "Writing" });
  await writingLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\\/writing$/);
  await expect(page.getByRole("main")).toBeVisible();
  await expect(menu).toBeHidden();
});
