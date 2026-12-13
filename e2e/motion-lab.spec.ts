import { expect, test } from "@playwright/test";

test("Motion Lab loads all 22 Framer Motion studies", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/motion-lab", { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("heading", { name: /Motion, made tangible/i })).toBeVisible();
  await expect(page.locator(".motion-lab-card")).toHaveCount(22);
  await expect(page.locator(".motion-lab-card").first()).toBeVisible();
  await expect(page.locator(".motion-lab-card").last()).toBeVisible();
});

test("Motion Lab interactive transition responds to user input", async ({ page }) => {
  await page.goto("/motion-lab", { waitUntil: "domcontentloaded" });

  const transition = page.getByRole("button", { name: /Play transition/i }).first();
  await expect(transition).toBeVisible();
  await expect(page.getByText("DESIGN").first()).toBeVisible();
  await transition.click();
  await expect(page.getByText("ENGINEER").first()).toBeVisible();
});

test("Motion Lab is reachable from desktop and mobile navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("link", { name: "Motion Lab" })).toBeVisible();

  await page.setViewportSize({ width: 900, height: 900 });
  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  await expect(menuButton).toBeVisible();
  await menuButton.click();

  const mobileMotionLink = page.locator("#mobile-site-menu").getByRole("link", { name: "Motion Lab" });
  await expect(mobileMotionLink).toBeVisible();
  await mobileMotionLink.click();
  await expect(page).toHaveURL(/\/motion-lab$/);
  await expect(page.getByRole("heading", { name: /Motion, made tangible/i })).toBeVisible();
});

test("homepage project cards respond to pointer movement with Framer Motion", async ({ page }) => {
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

  await expect.poll(
    () => card.evaluate((element) => getComputedStyle(element).transform),
  ).not.toBe(initialTransform);
});

test("homepage project cards respect the reduced-motion preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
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
  await page.waitForTimeout(250);

  await expect(card).toHaveCSS("transform", initialTransform);
});
