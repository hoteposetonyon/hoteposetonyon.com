import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("desktop page has no automatically detected WCAG A/AA violations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("mobile navigation works with keyboard and has no detected violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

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
  await expect(trigger).toBeFocused();
  await expect(page).toHaveURL(/#about$/);
});

test("reduced motion presents a static marquee and static 3D fallback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".kinetic-marquee-static")).toBeVisible();
  await expect(page.locator(".three-hero-static")).toBeVisible();
});

test("responsive navigation has no horizontal overflow across phone, tablet and desktop widths", async ({ page }) => {
  for (const width of [320, 360, 390, 430, 650, 768, 800, 801, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    if (width <= 800) {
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
  await page.goto("/");
  const canvas = page.locator(".three-hero-scene canvas");
  const fallback = page.locator(".three-hero-scene.three-hero-static");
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
  await page.goto("/");
  await expect(page.locator(".three-hero-scene.three-hero-static")).toBeVisible();
  await expect(page.locator(".hero-visual-motion")).toBeVisible();
});


test("WebGL context loss and restoration toggle the fallback on the real canvas", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "WEBGL_lose_context integration is exercised in Chromium only");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const canvas = page.locator(".three-hero-scene canvas");
  if (!(await canvas.count())) test.skip(true, "WebGL is unavailable in this browser environment");
  const supported = await canvas.evaluate((element) => {
    const gl = (element as HTMLCanvasElement).getContext("webgl2") || (element as HTMLCanvasElement).getContext("webgl");
    return Boolean(gl?.getExtension("WEBGL_lose_context"));
  });
  test.skip(!supported, "WEBGL_lose_context extension is unavailable in this browser environment");
  const lost = canvas.evaluate((element) => {
    const gl = (element as HTMLCanvasElement).getContext("webgl2") || (element as HTMLCanvasElement).getContext("webgl");
    gl!.getExtension("WEBGL_lose_context")!.loseContext();
  });
  await expect(page.locator(".three-hero-scene .three-hero-static")).toBeVisible();
  await lost;
  await canvas.evaluate((element) => {
    const gl = (element as HTMLCanvasElement).getContext("webgl2") || (element as HTMLCanvasElement).getContext("webgl");
    gl!.getExtension("WEBGL_lose_context")!.restoreContext();
  });
  await expect(page.locator(".three-hero-scene .three-hero-static")).toHaveCount(0, { timeout: 15000 });
  await expect(canvas).toBeVisible();
});
test("mobile Android-sized viewport renders the responsive page without horizontal overflow", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
  const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});
