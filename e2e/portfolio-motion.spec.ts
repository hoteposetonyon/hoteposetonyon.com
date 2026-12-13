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
    await page.waitForTimeout(250);
    await expect(card).toHaveCSS("transform", initialTransform);
    return;
  }

  await expect.poll(
    () => card.evaluate((element) => getComputedStyle(element).transform),
  ).not.toBe(initialTransform);
}

test("homepage project cards respond to pointer movement", async ({ page }) => {
  await verifyProjectCardPointerMotion(page, false);
});

test("homepage project cards respect the reduced-motion preference", async ({ page }) => {
  await verifyProjectCardPointerMotion(page, true);
});

test("scroll reveals visibly animate on phone, tablet and desktop", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });

  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const card = page.locator(".work-card").first();
    await expect(card).toHaveAttribute("data-motion-card", "true");

    const initialOpacity = await card.evaluate((element) => Number(getComputedStyle(element).opacity));
    expect(initialOpacity).toBeLessThan(0.5);

    await card.scrollIntoViewIfNeeded();
    await expect.poll(
      () => card.evaluate((element) => Number(getComputedStyle(element).opacity)),
      { timeout: 3000 },
    ).toBeGreaterThan(0.98);

    const writingPanel = page.locator("#writing [data-motion-reveal] .writing-panel");
    await writingPanel.scrollIntoViewIfNeeded();
    await expect(writingPanel).toBeVisible();
    await expect.poll(
      () => writingPanel.evaluate((element) => Number(getComputedStyle(element.parentElement!).opacity)),
      { timeout: 3000 },
    ).toBeGreaterThan(0.98);
  }
});
