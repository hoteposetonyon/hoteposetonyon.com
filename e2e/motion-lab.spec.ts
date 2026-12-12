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
