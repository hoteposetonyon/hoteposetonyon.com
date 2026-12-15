import { expect, test } from "@playwright/test";

test.describe("hero animation verification", () => {
  test("cinematic opening appears on first visit, completes, and stays dismissed for the session", async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.removeItem("hotepo-cinematic-opening");
    });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const opening = page.locator(".cinematic-opening");
    await expect(opening).toBeVisible();
    await expect(opening).toContainText("HOTEPO SETONYON");
    await expect(opening).toBeHidden({ timeout: 5000 });

    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(opening).toHaveCount(0);
  });

  test("the supplied hero portrait loads and its iris reveal completes", async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem("hotepo-cinematic-opening", "1");
    });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const portrait = page.locator(".hero-portrait-frame img");
    await expect(portrait).toBeVisible();
    await expect.poll(() => portrait.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);

    const frame = page.locator(".hero-portrait-frame");
    await expect.poll(() => frame.evaluate((element) => getComputedStyle(element).clipPath), { timeout: 5000 })
      .toContain("100%");
  });

  for (const preference of ["no-preference", "reduce"] as const) {
    test(`hero copy entrance animation completes with ${preference} preference`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: preference });
      await page.addInitScript(() => {
        sessionStorage.setItem("hotepo-cinematic-opening", "1");
      });
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.goto("/", { waitUntil: "domcontentloaded" });

      const entrance = page.locator(".hero-copy-wrap [data-hero-entrance]").first();
      await expect(entrance).toBeAttached();

      // Verify the rendered animation itself, not internal callback bookkeeping.
      // The initial state is translated and transparent; it must visibly reach its final state.
      const translateY = () => entrance.evaluate((element) => {
        const transform = getComputedStyle(element).transform;
        return transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
      });
      await expect.poll(() => entrance.evaluate((element) => Number(getComputedStyle(element).opacity)), { timeout: 5000 })
        .toBeLessThan(1);
      await expect.poll(translateY, { timeout: 5000 }).toBeGreaterThan(0);
      await expect.poll(() => entrance.evaluate((element) => Number(getComputedStyle(element).opacity)), { timeout: 7000 })
        .toBeCloseTo(1, 2);
      await expect.poll(translateY, { timeout: 7000 }).toBeCloseTo(0, 1);
    });
  }

  test("hero portrait parallax responds to a fine-pointer mouse and resets on leave", async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem("hotepo-cinematic-opening", "1");
    });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const frame = page.locator(".hero-portrait-frame");
    await expect(frame).toBeVisible();
    const bounds = await frame.boundingBox();
    expect(bounds).not.toBeNull();

    const initial = await frame.evaluate((element) => getComputedStyle(element).transform);
    await page.mouse.move(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 2);
    await page.mouse.move(bounds!.x + bounds!.width * 0.9, bounds!.y + bounds!.height * 0.2);
    await expect.poll(() => frame.evaluate((element) => getComputedStyle(element).transform))
      .not.toBe(initial);

    await page.mouse.move(5, 5);
    await expect.poll(() => frame.evaluate((element) => {
      const transform = getComputedStyle(element).transform;
      if (transform === "none") return true;
      const matrix = new DOMMatrixReadOnly(transform);
      return Math.abs(matrix.m41) < 0.01 && Math.abs(matrix.m42) < 0.01;
    })).toBe(true);
  });

  test("hero WebGL canvas produces changing frames on desktop when WebGL is available", async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem("hotepo-cinematic-opening", "1");
    });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const canvas = page.locator(".hero-experience .three-hero-scene canvas");
    test.skip(!(await canvas.count()), "This environment selected the supported static fallback instead of WebGL.");
    await expect(canvas).toBeVisible();
    await expect(canvas).toHaveAttribute("data-webgl-lifecycle-ready", "true");

    await canvas.evaluate((element) => {
      const htmlCanvas = element as HTMLCanvasElement;
      const gl = htmlCanvas.getContext("webgl2") || htmlCanvas.getContext("webgl");
      if (!gl) throw new Error("Canvas no longer has a WebGL context");
      const trackedWindow = window as Window & { __heroDrawCalls?: number };
      trackedWindow.__heroDrawCalls = 0;

      const drawElements = gl.drawElements.bind(gl);
      gl.drawElements = ((...args: Parameters<WebGLRenderingContext["drawElements"]>) => {
        trackedWindow.__heroDrawCalls = (trackedWindow.__heroDrawCalls ?? 0) + 1;
        drawElements(...args);
      }) as typeof gl.drawElements;

      const drawArrays = gl.drawArrays.bind(gl);
      gl.drawArrays = ((...args: Parameters<WebGLRenderingContext["drawArrays"]>) => {
        trackedWindow.__heroDrawCalls = (trackedWindow.__heroDrawCalls ?? 0) + 1;
        drawArrays(...args);
      }) as typeof gl.drawArrays;
    });
    await page.waitForFunction(
      () => ((window as Window & { __heroDrawCalls?: number }).__heroDrawCalls ?? 0) > 10,
      null,
      { timeout: 5000 },
    );
  });

  test("hero scene or its fallback and the original portrait remain visible on a phone viewport", async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem("hotepo-cinematic-opening", "1");
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const scene = page.locator(
      ".hero-experience .three-hero-scene canvas, .hero-experience .three-hero-scene.three-hero-static, .hero-experience .three-hero-fallback",
    );
    await expect.poll(() => scene.count()).toBeGreaterThan(0);
    await expect(scene.first()).toBeVisible();
    await expect(page.locator(".hero-portrait-frame img")).toBeVisible();
  });
});
