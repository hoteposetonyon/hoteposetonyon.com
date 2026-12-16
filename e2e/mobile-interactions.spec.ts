import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("mobile touch journeys", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("mobile navigation toggles by touch and completes in-page and route navigation", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const trigger = page.getByRole("button", { name: /navigation menu/i });
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });

    const triggerBounds = await trigger.boundingBox();
    expect(triggerBounds?.width ?? 0).toBeGreaterThanOrEqual(44);
    expect(triggerBounds?.height ?? 0).toBeGreaterThanOrEqual(44);
    await trigger.tap();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toBeVisible();
    const menuLinks = await menu.getByRole("link").all();
    for (const link of menuLinks) {
      const bounds = await link.boundingBox();
      expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44);
    }

    await menu.getByRole("link", { name: "Products" }).tap();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#work$/);
    await expect(page.locator("#work")).toBeVisible();

    await trigger.tap();
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "FAQ & Reviews" }).tap();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/\/faq-review$/);
    await expect(page.getByRole("heading", { name: /Questions, clarity/ })).toBeVisible();
  });


  test("hero calls to action and secondary-page navigation work by touch", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("link", { name: /Explore my work/i }).tap();
    await expect(page).toHaveURL(/#work$/);
    await expect(page.locator("#work")).toBeVisible();

    await page.goto("/about", { waitUntil: "domcontentloaded" });
    const trigger = page.getByRole("button", { name: "Open navigation menu" });
    await trigger.tap();
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await menu.getByRole("link", { name: "Products" }).tap();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.locator("#work")).toBeVisible();
  });

  test("touch navigation opens project details and returns without a hover dependency", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const project = page.locator(".work-card-link").first();
    await project.scrollIntoViewIfNeeded();
    await project.tap();
    await expect(page).toHaveURL(/\/projects\/aunty-ire-ai$/);
    await expect(page.getByRole("main")).toBeVisible();
    await page.locator(".detail-back").first().tap();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.getByRole("heading", { name: /Building ideas into/ })).toBeVisible();
  });

  test("writing collection and an individual work are usable by touch", async ({ page }) => {
    await page.goto("/writing", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: /Thoughts in words/ })).toBeVisible();
    const featured = page.locator("a.writing-featured");
    await featured.tap();
    await expect(page).toHaveURL(/\/writing\//);
    await expect(page.locator(".writing-reader-body")).toBeVisible();
    await page.getByRole("link", { name: /Writing collection/i }).tap();
    await expect(page).toHaveURL(/\/writing$/);
  });

  test("FAQ disclosure and review form remain operable on touch screens", async ({ page }) => {
    await page.goto("/faq-review", { waitUntil: "domcontentloaded" });
    const question = page.locator(".faq-item summary").first();
    const answer = page.locator(".faq-item").first();
    await question.tap();
    await expect(answer).toHaveAttribute("open", "");
    await question.tap();
    await expect(answer).not.toHaveAttribute("open", "");

    const form = page.locator(".review-form");
    expect(await form.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(false);
    const name = page.getByLabel("Your name");
    const message = page.getByLabel("Your review");
    await name.tap();
    await name.fill("Mobile visitor");
    await page.getByLabel("Your rating").selectOption("4");
    await message.fill("The portfolio is clear and easy to navigate on a phone.");
    await expect(page.getByRole("button", { name: "Submit review" })).toBeEnabled();
    await expect(name).toHaveValue("Mobile visitor");
    await expect(message).toHaveValue("The portfolio is clear and easy to navigate on a phone.");
    expect(await form.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(true);
  });

  test("mobile contact and booking actions expose usable touch targets", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.locator("#contact").scrollIntoViewIfNeeded();
    const socialLinks = page.locator(".contact-socials a");
    await expect(socialLinks).toHaveCount(3);
    for (const link of await socialLinks.all()) {
      const box = await link.boundingBox();
      expect(box, "social link should have a measurable touch target").not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    await page.goto("/book-meeting", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("link", { name: /Open Calendly booking/i })).toBeVisible();
    const bookingAction = await page.getByRole("link", { name: /Open Calendly booking/i }).boundingBox();
    expect(bookingAction?.height ?? 0).toBeGreaterThanOrEqual(44);
  });

  test("key portfolio pages remain usable across narrow, standard and landscape viewports", async ({ page }) => {
    for (const viewport of [
      { width: 320, height: 740 },
      { width: 360, height: 800 },
      { width: 390, height: 844 },
      { width: 430, height: 932 },
      { width: 844, height: 390 },
    ]) {
      await page.setViewportSize(viewport);
      for (const path of ["/", "/about", "/writing", "/faq-review", "/book-meeting"]) {
        await page.goto(path, { waitUntil: "domcontentloaded" });
        await page.evaluate(async () => {
          const entrance = document.querySelector(".hero-copy-wrap .hero-entrance");
          if (entrance) {
            await Promise.all(entrance.getAnimations().map((animation) => animation.finished.catch(() => undefined)));
          }
        });
        await expect(page.getByRole("main")).toBeVisible();
        const dimensions = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          document: document.documentElement.scrollWidth,
        }));
        expect(dimensions.document, `horizontal overflow on ${path} at ${viewport.width}x${viewport.height}`).toBeLessThanOrEqual(dimensions.viewport);
      }
    }

    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ["/", "/about", "/writing", "/faq-review", "/book-meeting"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(audit.violations, `accessibility violations on ${path}`).toEqual([]);
    }
  });
});
