import { expect, test } from "@playwright/test";

const writingWorks = [
  { slug: "jungle-justice", title: "Jungle Justice: A Legitimate Response to Institutional Failure or a Violation of Fundamental Human Rights?" },
  { slug: "evolution-of-advertising", title: "The Evolution of Advertising" },
  { slug: "africa-un-security-council", title: "Africa and the UN Security Council: Permanent Seats, Veto Power and the Reform Debate" },
  { slug: "nigerian-youths-political-apathy", title: "Nigerian Youths and Political Apathy: Lessons to Be Learned from Serbia Youths" },
  { slug: "us-as-the-world-police", title: "US as the World Police: An Agenda to Global Dictatorship" },
  { slug: "the-three-princes-of-cyprus", title: "The Tale of the Three Princes of Cyprus" },
] as const;

const projects = [
  { slug: "aunty-ire-ai", title: "Aunty Ire" },
  { slug: "arinade-ai", title: "Arinade AI" },
  { slug: "vintage-automations", title: "Vintage Automations" },
  { slug: "pocket-ledger", title: "Pocket Ledger" },
  { slug: "home-find", title: "Home Find" },
] as const;

test.describe("portfolio route and content coverage", () => {
  test("homepage exposes the main content regions and working contact destinations", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("main")).toBeVisible();
    for (const id of ["skills", "work", "websites", "writing", "faq-review", "booking", "contact"]) {
      await expect(page.locator(`#${id}`), `homepage section #${id}`).toBeAttached();
    await expect(page.locator("#skills").getByRole("heading", { level: 2 })).toContainText("multidisciplinary");
    }

    await expect(page.locator(".contact-email")).toHaveAttribute("href", /^mailto:/);
    const socials = page.getByRole("navigation", { name: "Social media links" });
    await expect(socials.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\//);
    await expect(socials.getByRole("link", { name: "Facebook" })).toHaveAttribute("href", /^https:\/\/www\.facebook\.com\//);
    await expect(socials.getByRole("link", { name: "Substack" })).toHaveAttribute("href", /^https:\/\/substack\.com\//);
  });

  test("about page exposes its major sections and project links", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Where technology meets");
    for (const id of ["my-journey", "capabilities", "projects", "direction", "connect"]) {
      await expect(page.locator(`#${id}`), `about section #${id}`).toBeAttached();
    }
    for (const project of projects) {
      await expect(page.locator(`a[href="/projects/${project.slug}"]`).first()).toBeAttached();
    }
  });

  for (const project of projects) {
    test(`project route renders the ${project.title} case study`, async ({ page }) => {
      await page.goto(`/projects/${project.slug}`);
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toContainText(project.title);
      if (project.slug === "aunty-ire-ai") await expect(page.locator(".case-conclusion")).toBeVisible();
      else await expect(page.locator(".detail-panel")).toBeVisible();
    });
  }

  test("unknown project route returns a not-found response", async ({ page }) => {
    const response = await page.goto("/projects/this-project-does-not-exist");
    expect(response?.status()).toBe(404);
  });

  test("writing collection lists exactly six selected works", async ({ page }) => {
    await page.goto("/writing");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Thoughts in");
    await expect(page.locator("a.writing-featured")).toHaveCount(1);
    await expect(page.locator(".writing-index-item")).toHaveCount(5);
    for (const work of writingWorks) {
      await expect(page.locator(`a[href="/writing/${work.slug}"]`).first()).toBeAttached();
    }
  });

  for (const [index, work] of writingWorks.entries()) {
    const nextWork = writingWorks[(index + 1) % writingWorks.length];
    test(`writing reader renders the full ${work.slug} work and navigation`, async ({ page }) => {
      await page.goto(`/writing/${work.slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(work.title);
      const manuscript = page.locator(".writing-reader-body");
      await expect(manuscript).toBeVisible();
      const paragraphs = manuscript.locator("p");
      expect(await paragraphs.count(), "manuscript should contain readable paragraphs").toBeGreaterThan(0);
      const manuscriptText = (await manuscript.innerText()).trim();
      expect(manuscriptText.length, "manuscript should not be an empty placeholder").toBeGreaterThan(500);
      await expect(page.getByRole("link", { name: /Writing collection/ })).toHaveAttribute("href", "/writing");
      await expect(page.locator(".writing-next-work")).toHaveAttribute("href", `/writing/${nextWork.slug}`);
    });
  }

  test("unknown writing route returns a not-found response", async ({ page }) => {
    const response = await page.goto("/writing/not-a-real-work");
    expect(response?.status()).toBe(404);
  });

  test("booking page exposes a direct Calendly fallback and an embedded calendar", async ({ page }) => {
    await page.goto("/book-meeting");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Let's make time");
    const directLink = page.getByRole("link", { name: /Open Calendly booking/ });
    await expect(directLink).toHaveAttribute("href", "https://calendly.com/hoteposetonyon/30min");
    await expect(directLink).toHaveAttribute("target", "_blank");
    await expect(page.getByTitle("Schedule a 30-minute meeting with Hotepo Setonyon using Calendly")).toHaveAttribute("src", "https://calendly.com/hoteposetonyon/30min");
  });

  for (const engagement of [
    { slug: "capital-sports", title: "Capital Sports" },
    { slug: "afretrade", title: "Afretrade" },
  ]) {
    test(`experience route renders ${engagement.title}`, async ({ page }) => {
      await page.goto(`/experience/${engagement.slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(engagement.title);
      await expect(page.locator(".detail-panel").first()).toBeVisible();
      await expect(page.locator(".experience-actions a").first()).toHaveAttribute("target", "_blank");
    });
  }

  test("robots and sitemap metadata routes expose the canonical sitemap and portfolio URLs", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    const robotsText = await robots.text();
    expect(robotsText).toContain("User-Agent: *");
    expect(robotsText).toContain("Sitemap: https://hoteposetonyon.com/sitemap.xml");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    const sitemapText = await sitemap.text();
    expect(sitemapText).toContain("https://hoteposetonyon.com/");
    expect(sitemapText).toContain("https://hoteposetonyon.com/writing");
    for (const project of projects) {
      expect(sitemapText).toContain(`https://hoteposetonyon.com/projects/${project.slug}`);
    }
  });

  test("generated Open Graph image is served as PNG", async ({ request }) => {
    const response = await request.get("/opengraph-image");
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("image/png");
  });

  test("admin reviews route exposes the sign-in gate without exposing a dashboard by default", async ({ page }) => {
    await page.goto("/admin/reviews");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Review");
    await expect(page.getByLabel("Email")).toHaveAttribute("type", "email");
    await expect(page.getByLabel("Password")).toHaveAttribute("type", "password");
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Submissions" })).toHaveCount(0);
  });

  test("FAQ disclosures expose all four questions and can be opened", async ({ page }) => {
    await page.goto("/faq-review");
    const items = page.locator(".faq-item");
    await expect(items).toHaveCount(4);
    for (let index = 0; index < await items.count(); index += 1) {
      const item = items.nth(index);
      await item.locator("summary").click();
      await expect(item).toHaveAttribute("open", "");
      await expect(item.locator("p")).toBeVisible();
    }
  });

  test("review form reports a successful submission and resets fields", async ({ page }) => {
    await page.route("**/api/reviews", async (route) => {
      if (route.request().method() === "GET") {
        await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ reviews: [] }) });
        return;
      }
      await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ ok: true }) });
    });
    await page.goto("/faq-review");
    await page.getByLabel("Your name").fill("Playwright Test Visitor");
    await page.getByLabel("Your rating").selectOption("4");
    await page.getByLabel("Your review").fill("This is a deterministic automated review submission test.");
    await page.getByRole("button", { name: "Submit review" }).click();
    await expect(page.getByRole("status")).toContainText("awaiting approval");
    await expect(page.getByLabel("Your name")).toHaveValue("");
    await expect(page.getByLabel("Your review")).toHaveValue("");
  });

  test("review form communicates API failure and preserves the visitor's draft", async ({ page }) => {
    await page.route("**/api/reviews", async (route) => {
      if (route.request().method() === "GET") {
        await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ reviews: [] }) });
        return;
      }
      await route.fulfill({ status: 502, contentType: "application/json", body: JSON.stringify({ error: "We couldn't save your review. Please try again." }) });
    });
    await page.goto("/faq-review");
    await page.getByLabel("Your name").fill("Playwright Test Visitor");
    await page.getByLabel("Your review").fill("Keep this draft available after a simulated server failure.");
    await page.getByRole("button", { name: "Submit review" }).click();
    await expect(page.getByRole("status")).toContainText("couldn't save your review");
    await expect(page.getByLabel("Your name")).toHaveValue("Playwright Test Visitor");
    await expect(page.getByLabel("Your review")).toHaveValue("Keep this draft available after a simulated server failure.");
  });
});
