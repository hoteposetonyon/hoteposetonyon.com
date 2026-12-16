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

        type HeroSample = { opacity: number; translateY: number; time: number };
        const trackedWindow = window as Window & { __heroEntranceSamples?: HeroSample[] };
        trackedWindow.__heroEntranceSamples = [];

        let target: Element | null = null;
        const watched = new WeakSet<Element>();
        const inspect = (node: Node) => {
          if (!(node instanceof Element)) return;
          const candidate = node.matches("[data-hero-entrance]")
            ? node
            : node.querySelector("[data-hero-entrance]");
          if (!target && candidate) target = candidate;
          if (node.childNodes.length) node.childNodes.forEach(inspect);
        };

        const record = () => {
          if (!target) return;
          const style = getComputedStyle(target);
          const transform = style.transform;
          const translateY = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
          trackedWindow.__heroEntranceSamples?.push({
            opacity: Number(style.opacity),
            translateY,
            time: performance.now(),
          });
        };

        const beginSampling = () => {
          if (!target || watched.has(target)) return;
          watched.add(target);
          let frames = 0;
          const sampleFrame = () => {
            record();
            frames += 1;
            if (frames < 180) requestAnimationFrame(sampleFrame);
          };
          record();
          requestAnimationFrame(sampleFrame);
        };

        const observer = new MutationObserver((records) => {
          for (const mutation of records) {
            if (mutation.type === "childList") mutation.addedNodes.forEach(inspect);
            else if (mutation.type === "attributes") inspect(mutation.target);
          }
          beginSampling();
        });
        observer.observe(document, {
          subtree: true,
          childList: true,
          attributes: true,
          attributeFilter: ["data-hero-entrance"],
        });
        inspect(document.documentElement);
        beginSampling();
      });
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.goto("/", { waitUntil: "domcontentloaded" });

      const entrance = page.locator(".hero-copy-wrap [data-hero-entrance]").first();
      await expect(entrance).toBeAttached();

      // Capture the entrance from its earliest DOM appearance. Waiting until
      // domcontentloaded before sampling can miss an animation that began during hydration.
      await expect.poll(() => page.evaluate(() =>
        (window as Window & { __heroEntranceSamples?: { opacity: number; translateY: number }[] })
          .__heroEntranceSamples?.length ?? 0
      ), { timeout: 10000 }).toBeGreaterThan(10);

      const samples = await page.evaluate(() =>
        (window as Window & { __heroEntranceSamples?: { opacity: number; translateY: number }[] })
          .__heroEntranceSamples ?? []
      );
      const opacities = samples.map((sample) => sample.opacity);
      const translations = samples.map((sample) => sample.translateY);

      expect(Math.max(...opacities), "hero copy must remain visible").toBeGreaterThan(0.99);

      // Wait for the browser's actual CSSAnimation lifecycle; Firefox can
      // retain a fractional transform briefly after a fixed RAF sample window.
      await expect.poll(() => entrance.evaluate((element) => {
        const animations = element.getAnimations();
        return animations.length > 0 && animations.every((animation) => animation.playState === "finished");
      }), { timeout: 10000 }).toBe(true);
      const restingTransform = await entrance.evaluate((element) => {
        const transform = getComputedStyle(element).transform;
        return transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
      });
      expect(Math.abs(restingTransform), "hero copy must settle at its resting position").toBeLessThan(1);

      // Full visual motion is intentional for both operating-system preferences.
      expect(Math.min(...opacities), "hero copy must visibly animate its opacity").toBeLessThan(0.98);
      expect(Math.max(...translations), "hero copy must begin with a vertical offset").toBeGreaterThan(1);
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
