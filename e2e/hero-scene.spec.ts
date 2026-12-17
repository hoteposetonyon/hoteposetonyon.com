import { expect, test } from "@playwright/test";

test.describe("hero animation performance and fallbacks", () => {
  test("reduced motion keeps the hero visible without starting WebGL or the intro", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const staticScene = page.locator('.three-hero-scene[data-render-mode="static"]');
    await expect(staticScene).toBeVisible();
    await expect(page.locator(".three-hero-scene canvas")).toHaveCount(0);
    await expect(page.locator(".cinematic-opening")).toHaveCount(0);
    await expect(page.locator(".hero-portrait-image")).toBeVisible();
  });

  test("the 3D render loop pauses when the hero leaves the viewport", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "WebGL lifecycle is exercised with Chromium SwiftShader in CI.");

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const scene = page.locator('.three-hero-scene[data-render-mode]');
    await expect(scene).toHaveAttribute("data-render-mode", "running", { timeout: 15000 });

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(scene).toHaveAttribute("data-render-mode", "paused", { timeout: 10000 });
  });

  test("changing the system preference stops the scene and restores it when motion is allowed", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "WebGL preference switching is exercised with Chromium SwiftShader in CI.");

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await expect(page.locator(".three-hero-scene canvas")).toHaveCount(1, { timeout: 15000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator('.three-hero-scene[data-render-mode="static"]')).toBeVisible();
    await expect(page.locator(".three-hero-scene canvas")).toHaveCount(0);

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator('.three-hero-scene[data-render-mode="running"]')).toBeVisible({ timeout: 15000 });
  });
});
