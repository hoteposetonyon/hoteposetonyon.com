import { expect, test, type Page } from "@playwright/test";

async function verifyProjectCardPointerMotion(page: Page, reducedMotion: boolean) {
  await page.emulateMedia({ reducedMotion: reducedMotion ? "reduce" : "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "networkidle" });

  const card = page.locator(".work-card").first();
  await expect(card).toBeAttached();
  await expect(card).toBeVisible();
  await card.scrollIntoViewIfNeeded();

  const initialTransform = await card.evaluate((element) => getComputedStyle(element).transform);
  const bounds = await card.boundingBox();
  if (!bounds) throw new Error("The first homepage project card has no layout bounds.");

  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  await page.mouse.move(bounds.x + bounds.width * 0.9, bounds.y + bounds.height * 0.15);

  if (reducedMotion) {
    await expect.poll(
      () => card.evaluate((element) => getComputedStyle(element).transform),
    ).toBe(initialTransform);
  } else {
    await expect.poll(
      () => card.evaluate((element) => getComputedStyle(element).transform),
    ).not.toBe(initialTransform);
  }


  if (reducedMotion) {
    expect(finalTransform, "reduced motion must suppress pointer-driven card tilt").toBe(initialTransform);
  } else {
    expect(finalTransform, "normal motion should retain the pointer-driven card tilt").not.toBe(initialTransform);
  }
}

test("homepage project cards respond to pointer movement", async ({ page }) => {
  await verifyProjectCardPointerMotion(page, false);
});

test("homepage project cards do not tilt on pointer movement when reduced motion is requested", async ({ page }) => {
  await verifyProjectCardPointerMotion(page, true);
});

test("scroll reveals visibly animate on phone, tablet and desktop", async ({ browser }) => {
  for (const width of [390, 768, 1440]) {
    // A fresh page per viewport prevents browser scroll restoration from triggering
    // whileInView before the test captures the element's initial state.
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "no-preference" });
    try {
      await page.goto("/", { waitUntil: "networkidle" });
      await page.evaluate(() => window.scrollTo(0, 0));
      expect(await page.evaluate(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(false);

      const card = page.locator(".work-card").last();
      await expect(card).toHaveAttribute("data-motion-card", "true");
      const cardPosition = await card.evaluate((element) => ({
        top: element.getBoundingClientRect().top,
        viewport: window.innerHeight,
      }));
      expect(cardPosition.top, `last project card should start below the fold at ${width}px`).toBeGreaterThan(cardPosition.viewport);

      await expect.poll(
        () => card.evaluate((element) => Number(getComputedStyle(element).opacity)),
        { timeout: 5000 },
      ).toBeLessThan(0.5);

      await card.scrollIntoViewIfNeeded();
      await expect.poll(
        () => card.evaluate((element) => Number(getComputedStyle(element).opacity)),
        { timeout: 5000 },
      ).toBeGreaterThan(0.98);

      const writingPanel = page.locator("#writing .writing-panel");
      const writingReveal = writingPanel.locator("xpath=..");
      await expect(writingReveal).toHaveAttribute("data-motion-reveal", "true");
      await expect.poll(
        () => writingReveal.evaluate((element) => Number(getComputedStyle(element).opacity)),
        { timeout: 5000 },
      ).toBeLessThan(0.5);

      await writingPanel.scrollIntoViewIfNeeded();
      await expect(writingPanel).toBeVisible();
      await expect.poll(
        () => writingReveal.evaluate((element) => Number(getComputedStyle(element).opacity)),
        { timeout: 5000 },
      ).toBeGreaterThan(0.98);
    } finally {
      await page.close();
    }
  }
});
