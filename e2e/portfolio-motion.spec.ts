import { expect, test, type Page } from "@playwright/test";

async function verifyProjectCardPointerMotion(page: Page, reducedMotion: boolean) {
  if (reducedMotion) await page.emulateMedia({ reducedMotion: "reduce" });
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
