# Hotepo Setonyon — Personal Portfolio

A personal portfolio built with Next.js, React, TypeScript, Motion, and Three.js. It presents AI products, digital projects, professional engagements, writing, services, and ways to get in touch.

**Production site:** https://hoteposetonyon.com  
**Hosting configuration:** Netlify

## What's in the application

- **Home page** — introduction, about, product portfolio, professional engagements, services, writing links, FAQs, meeting booking, and contact details.
- **Project pages** — dynamic routes at `/projects/[slug]` for the products listed in the shared site data.
- **Writing page** — author information and links to external publications.
- **FAQ & Review page** — frequently asked questions and review-session contact information.
- **Book a Meeting page** — embedded Calendly booking experience with an external fallback.
- **Motion and 3D experience** — responsive animated hero, Three.js scene, motion effects, and reduced-motion/static fallbacks.
- **SEO foundations** — page metadata, canonical URLs, Open Graph/Twitter metadata, structured data, robots.txt, and an XML sitemap.

## Technology

- Next.js 15 App Router
- React 19 and TypeScript
- Motion for React
- Three.js, React Three Fiber, and Drei
- ESLint
- Playwright and axe-core for browser, accessibility, and responsive checks
- Netlify build configuration (Node.js 20)

## Run locally

Requirements: Node.js 20 and npm.

```bash
git clone https://github.com/hoteposetonyon/hoteposetonyon.com.git
cd hoteposetonyon.com
npm install
npm run dev
```

Open http://localhost:3000.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint |
| `npm run test:e2e` | Run Playwright end-to-end, accessibility, and responsive tests |
| `npm run test:real-device` | Run the BrowserStack real-device Playwright suite |

For the Playwright suite, install the required browsers with:

```bash
npx playwright install
```

## Continuous integration

The `Portfolio checks` GitHub Actions workflow runs on pushes to `main` and pull requests targeting `main`. It installs dependencies, runs the npm security audit, lint, production build, installs Chromium/Firefox/WebKit, and runs the Playwright suite.

A separate real-device workflow is configured for BrowserStack testing. It is conditional and requires the corresponding repository secrets; a skipped run does not count as a successful physical-device test.

## Deployment

The repository includes `netlify.toml`, which configures the production build command as `npm run build` and uses Node.js 20. Connect the GitHub repository to Netlify and configure the production domain and any required environment variables in the Netlify site settings.

## Content and project data

Shared portfolio content and project records currently live in `src/lib/site.ts`. Project pages use the shared project data and a common case-study template, with dedicated project-specific layouts being added where needed.

**Sanity CMS is not yet integrated.** The example environment file contains placeholder Sanity project settings for future work, but the application currently does not include the Sanity client, schemas, or a connected content-management workflow. Do not treat those variables as proof of a working CMS.

## Quality and release checklist

Before a production release:

1. Confirm the GitHub Actions checks pass for the exact commit being released.
2. Review the generated production build.
3. Test keyboard navigation, reduced-motion behaviour, and responsive layouts.
4. Run the BrowserStack workflow when its credentials and devices are available.
5. Verify the deployed site, booking link, contact links, sitemap, and image assets on the live domain.

## Repository structure

```text
src/
  app/                  Next.js routes, metadata, sitemap, and robots
  components/
    motion/             Motion and 3D experience components
    navigation/         Site navigation
    seo/                Structured data
  lib/
    site.ts             Shared site details and project content
e2e/                    Playwright end-to-end and accessibility tests
.github/workflows/      CI and real-device QA workflows
```
