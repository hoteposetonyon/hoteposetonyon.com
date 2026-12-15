import { expect, test } from "@playwright/test";

test("home page exposes canonical, social metadata and Person/WebSite JSON-LD", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Hotepo Setonyon/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://hoteposetonyon.com");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

  const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(jsonLd).toContain('"Person"');
  expect(jsonLd).toContain('"WebSite"');
});

test("project pages have unique titles and canonical URLs", async ({ page }) => {
  await page.goto("/projects/aunty-ire-ai");
  await expect(page).toHaveTitle(/Aunty Ire \| Hotepo Setonyon/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://hoteposetonyon.com/projects/aunty-ire-ai");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Aunty Ire");

  await page.goto("/projects/arinade-ai");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Arinade AI");
});

test("booking page exposes page-specific social metadata", async ({ page }) => {
  await page.goto("/book-meeting");
  await expect(page).toHaveTitle(/Book a Meeting/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://hoteposetonyon.com/book-meeting");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Book a Meeting | Hotepo Setonyon");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", "Book a Meeting | Hotepo Setonyon");
  await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute("content", "Choose a convenient time for a 30-minute conversation.");
});

test("writing hub identifies its author", async ({ page }) => {
  await page.goto("/writing");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Thoughts in");
  await expect(page.locator(".writing-masthead-bottom")).toContainText(/HOT\s*EPO SETONYON/);
});
