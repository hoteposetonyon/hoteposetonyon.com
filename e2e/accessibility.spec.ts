import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

type WebGLTestWindow = Window & { __webglLost?: boolean; __webglRestored?: boolean; __restoreWebGL?: () => void };

test("desktop page has no automatically detected WCAG A/AA violations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("main")).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("WhatsApp opens the supplied phone number from the contact icons", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const contactLinks = page.getByRole("navigation", { name: "Social and support links" });
  const whatsapp = contactLinks.getByRole("link", { name: "WhatsApp" });
  await expect(whatsapp).toHaveAttribute("href", "https://wa.me/2349049380275");
  await expect(whatsapp).toHaveAttribute("target", "_blank");
  await expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
});

test("HelpBnk appears as an accessible external contact link", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const contactLinks = page.getByRole("navigation", { name: "Social and support links" });
  const helpBnk = contactLinks.getByRole("link", { name: "HelpBnk" });
  await expect(helpBnk).toHaveAttribute("href", "https://helpbnk.com/@eric_vin");
  await expect(helpBnk).toHaveAttribute("target", "_blank");
  await expect(helpBnk).toHaveAttribute("rel", "noopener noreferrer");
});

test("mobile navigation works with keyboard and has no detected violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();

  const trigger = page.getByRole("button", { name: "Open navigation menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "Home" })).toBeFocused();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  const aboutLink = menu.getByRole("link", { name: "About" });
  await aboutLink.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeHidden();

  await expect(page).toHaveURL(/\/about$/);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});

test("reduced motion prevents the cinematic preloader on initial load", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator(".cinematic-opening")).toHaveCount(0);
});

test("enabling reduced motion dismisses an intro that is already running", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const intro = page.locator(".cinematic-opening");
  await expect(intro).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(intro).toHaveCount(0);
});

test("reduced motion keeps the current transition static and uses the static 3D fallback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  // The old kinetic marquee was removed; the current elliptical transition remains present without scroll animation.
  await expect(page.locator(".elliptical-wipe-plane")).toBeVisible();
  await expect(page.locator(".hero-experience .three-hero-fallback.three-hero-static")).toBeVisible();
  await expect(page.locator(".hero-experience .three-hero-scene canvas")).toHaveCount(0);
});

test("responsive navigation has no horizontal overflow across phone, tablet and desktop widths", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  for (const width of [320, 360, 390, 430, 650, 768, 800, 820, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    if (width <= 1100) {
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeHidden();
    } else {
      await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeHidden();
    }
    const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(dimensions.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});


test("desktop hero renders WebGL or a visible static fallback", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const canvas = page.locator(".hero-experience .three-hero-scene canvas");
  const fallback = page.locator(".hero-experience .three-hero-scene.three-hero-static, .hero-experience .three-hero-fallback.three-hero-static");
  await expect.poll(async () => (await canvas.count()) + (await fallback.count())).toBeGreaterThan(0);
  if (await canvas.count()) await expect(canvas.first()).toBeVisible();
  else await expect(fallback).toBeVisible();
  await expect(page.locator(".hero-visual-motion")).toBeVisible();
});

test("desktop hero falls back cleanly when WebGL is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".hero-experience .three-hero-scene.three-hero-static, .hero-experience .three-hero-fallback.three-hero-static")).toBeVisible();
  await expect(page.locator(".hero-visual-motion")).toBeVisible();
});


test("WebGL context loss and restoration toggle the fallback on a live WebGL context", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "The controlled WebGL lifecycle test runs in Chromium only");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const canvas = page.locator(".three-hero-scene canvas");
  await expect(canvas).toBeVisible();
  const contextInfo = await canvas.evaluate((element) => {
    const htmlCanvas = element as HTMLCanvasElement;
    const gl = htmlCanvas.getContext("webgl2") || htmlCanvas.getContext("webgl");
    if (!gl) throw new Error("Chromium did not create a WebGL context");
    const extension = gl.getExtension("WEBGL_lose_context");
    if (!extension) throw new Error("WEBGL_lose_context extension is unavailable");
    (window as WebGLTestWindow).__restoreWebGL = () => extension.restoreContext();
    htmlCanvas.addEventListener("webglcontextlost", () => { (window as WebGLTestWindow).__webglLost = true; }, { once: true });
    htmlCanvas.addEventListener("webglcontextrestored", () => { (window as WebGLTestWindow).__webglRestored = true; }, { once: true });
    return { version: gl.getParameter(gl.VERSION), renderer: gl.getParameter(gl.RENDERER), lost: gl.isContextLost() };
  });
  expect(contextInfo.version).toMatch(/WebGL/);
  expect(contextInfo.lost).toBe(false);
  await canvas.evaluate((element) => {
    const htmlCanvas = element as HTMLCanvasElement;
    const gl = htmlCanvas.getContext("webgl2") || htmlCanvas.getContext("webgl");
    gl!.getExtension("WEBGL_lose_context")!.loseContext();
  });
  await page.waitForFunction(() => (window as WebGLTestWindow).__webglLost === true);
  await expect(page.locator(".three-hero-context-fallback")).toBeVisible();
  await page.evaluate(() => {
    const restore = (window as WebGLTestWindow).__restoreWebGL;
    if (!restore) throw new Error("WebGL restore callback was not registered");
    restore();
  });
  await page.waitForFunction(() => (window as WebGLTestWindow).__webglRestored === true, null, { timeout: 15000 });
  await page.waitForFunction(() => {
    const canvasElement = document.querySelector(".three-hero-scene canvas") as HTMLCanvasElement | null;
    const gl = canvasElement?.getContext("webgl2") || canvasElement?.getContext("webgl");
    return Boolean(gl && !gl.isContextLost());
  }, null, { timeout: 15000 });
  await expect(page.locator(".three-hero-context-fallback")).toHaveCount(0);
  await expect(canvas).toBeVisible();
  test.info().annotations.push({ type: "webgl", description: `Version: ${contextInfo.version}; renderer: ${contextInfo.renderer}` });
});


test("all six writing readers reflow wrapped prose and retain editorial structure", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  const works = [
    "jungle-justice",
    "evolution-of-advertising",
    "africa-un-security-council",
    "nigerian-youths-political-apathy",
    "us-as-the-world-police",
    "the-three-princes-of-cyprus",
  ];

  for (const slug of works) {
    await page.goto(`/writing/${slug}`, { waitUntil: "domcontentloaded" });
    const reader = page.locator(".writing-reader-body");
    await expect(reader).toBeVisible();

    const proseHasHardWraps = await reader
      .locator("p:not(.writing-reader-preserve-breaks)")
      .evaluateAll((paragraphs) => paragraphs.some((paragraph) => paragraph.textContent?.includes("\n")));
    expect(proseHasHardWraps, `hard-wrapped prose remains in ${slug}`).toBe(false);
  }

  await page.goto("/writing/evolution-of-advertising", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".writing-reader-subheading", { hasText: "The Rise of Advertising" })).toBeVisible();

  await page.goto("/writing/us-as-the-world-police", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".writing-reader-subheading", { hasText: "Introduction" })).toBeVisible();

  await page.goto("/writing/africa-un-security-council", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".writing-reader-preserve-breaks").first()).toBeVisible();

  await page.goto("/writing/nigerian-youths-political-apathy", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".writing-reader-preserve-breaks").first()).toBeVisible();
});


test("writing portfolio renders source tables and keeps citation systems distinct", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });

  await page.goto("/writing/africa-un-security-council", { waitUntil: "domcontentloaded" });
  const africaTables = page.locator(".writing-reader-body table.writing-reader-table");
  await expect(africaTables).toHaveCount(2);
  await expect(africaTables.nth(0).getByRole("columnheader", { name: "Countries" })).toBeVisible();
  await expect(africaTables.nth(0).getByRole("row")).toHaveCount(6);
  await expect(africaTables.nth(1).getByRole("columnheader", { name: /Recognized Number of Sovereign States/i })).toBeVisible();
  await expect(africaTables.nth(1).getByRole("row")).toHaveCount(7);

  await page.goto("/writing/nigerian-youths-political-apathy", { waitUntil: "domcontentloaded" });
  const nigeriaTables = page.locator(".writing-reader-body table.writing-reader-table");
  await expect(nigeriaTables).toHaveCount(4);
  await expect(nigeriaTables.nth(0).getByRole("columnheader", { name: "Name" })).toBeVisible();
  await expect(nigeriaTables.nth(1).getByRole("columnheader", { name: "Under 40 (%)" })).toBeVisible();
  await expect(nigeriaTables.nth(2).getByRole("columnheader", { name: "Presidential nomination form" })).toBeVisible();
  await expect(nigeriaTables.nth(2).getByRole("row")).toHaveCount(12);
  await expect(nigeriaTables.nth(3).getByRole("columnheader", { name: "House of Reps" })).toBeVisible();
  await expect(nigeriaTables.nth(3).getByRole("row")).toHaveCount(11);

  await page.goto("/writing/jungle-justice", { waitUntil: "domcontentloaded" });
  const footnotes = page.locator(".writing-reader-citation-entry");
  await expect(footnotes).toHaveCount(14);
  await expect(footnotes.first()).toContainText("¹");
  await expect(footnotes.last()).toContainText("¹⁴");
  await expect(page.locator(".writing-reader-reference-entry")).toHaveCount(0);

  await page.goto("/writing/evolution-of-advertising", { waitUntil: "domcontentloaded" });
  const advertisingReferences = page.locator(".writing-reader-reference-entry");
  await expect(advertisingReferences).toHaveCount(5);
  await expect(advertisingReferences.first()).toContainText("Brierley");
  await expect(advertisingReferences.last()).toContainText("Tungate");

  await page.goto("/writing/nigerian-youths-political-apathy", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".writing-reader-reference-entry")).toHaveCount(12);
});


test("mobile menu section links use native hash navigation and reach every target", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const sectionLinks = [
    { label: "Skills", id: "skills" },
    { label: "Products", id: "work" },
    { label: "Websites", id: "websites" },
    { label: "Services", id: "services" },
    { label: "Contact", id: "contact" },
  ];

  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  for (const item of sectionLinks) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(menu).toBeVisible();
    const link = menu.getByRole("link", { name: item.label, exact: true });
    await expect(link).toHaveAttribute("href", `#${item.id}`);
    await link.click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#${item.id}$`));
    const target = page.locator(`#${item.id}`);
    await expect(target).toBeAttached();
    await expect.poll(() => target.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return rect.top >= 0 && rect.top < window.innerHeight;
    })).toBe(true);
  }
});

test("mobile menu page links open the correct routes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const pageLinks = [
    { label: "About", path: "/about" },
    { label: "Writing", path: "/writing" },
    { label: "FAQ & Reviews", path: "/faq-review" },
    { label: "Book a Meeting", path: "/book-meeting" },
  ];

  for (const item of pageLinks) {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: item.label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${item.path.replace("/", "\\/")}$`));
    await expect(page.getByRole("main")).toBeVisible();
  }
});

test("About page menu returns to the correct homepage sections", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about", { waitUntil: "domcontentloaded" });

  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  await menuButton.click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  const skillsLink = menu.getByRole("link", { name: "Skills", exact: true });
  await expect(skillsLink).toHaveAttribute("href", "/#skills");
  await skillsLink.click();

  await expect(page).toHaveURL(/\/#skills$/);
  await expect(page.locator("#skills")).toBeAttached();
  await expect.poll(() => page.locator("#skills").evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return rect.top >= 0 && rect.top < window.innerHeight;
  })).toBe(true);
});
