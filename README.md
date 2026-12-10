# Hotepo Setonyon — Personal Portfolio

A personal portfolio built with Next.js, React, TypeScript, Motion, and Three.js. It presents AI products, digital projects, professional engagements, writing, services, and ways to get in touch.

**Current Vercel deployment:** https://hotepo-portfolio-lotb4qncr-eric-e4f7.vercel.app  
**Vercel project:** https://vercel.com/eric-e4f7/hotepo-portfolio  
**Source branch:** `integration/portfolio-consolidation`

## What's in the application

- **Home page** — introduction, about, product portfolio, professional engagements, services, writing links, FAQs, meeting booking, and contact details.
- **Project pages** — dynamic routes at `/projects/[slug]` for the products listed in the shared site data.
- **Writing page** — six published writing pieces with dedicated reader pages.
- **Review feature** — public visitors can submit reviews; only approved reviews are publicly displayed.
- **Contact section** — contact methods and social icons.
- **Motion and 3D experience** — responsive animated hero, Three.js scene, motion effects, and reduced-motion/static fallbacks.
- **SEO foundations** — page metadata, canonical URLs, Open Graph/Twitter metadata, structured data, robots.txt, and an XML sitemap.

## Technology

- Next.js 15 App Router
- React 19 and TypeScript
- Motion for React
- Three.js, React Three Fiber, and Drei
- Supabase for review submissions and approved-review retrieval
- ESLint
- Playwright and axe-core for browser, accessibility, and responsive checks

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
| `npm run test:e2e` | Run Playwright end-to-end, accessibility, and responsive checks |

## Deployment

The application is deployed on Vercel. The deployment URL above points to the current release built from `integration/portfolio-consolidation`. Review the Vercel deployment and the GitHub Actions checks before promoting later changes.

## Content and project data

Shared portfolio content and project records live in `src/lib/site.ts`. Writing manuscripts are stored in `src/content/writing/` and rendered through the writing collection and individual reader pages.

## Quality and release checklist

Before a later production release:

1. Confirm GitHub Actions checks pass for the exact commit being released.
2. Review the generated production build.
3. Test keyboard navigation, reduced-motion behaviour, and responsive layouts.
4. Verify the deployed site, review submission flow, contact links, sitemap, and image assets.
5. Confirm the live deployment points to the intended commit.

## Repository structure

```text
src/
  app/                  Next.js routes, metadata, sitemap, and robots
  components/            UI, motion, navigation, and SEO components
  content/writing/       Published writing manuscripts
  lib/                   Shared site details, project content, and utilities
e2e/                     Playwright end-to-end and accessibility tests
.github/workflows/       CI and QA workflows
```
