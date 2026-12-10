# Hotepo Setonyon — Personal Portfolio

A personal portfolio built with Next.js, React, TypeScript, Motion, and Three.js. It presents AI products, digital projects, professional engagements, writing, services, and ways to get in touch.

**Live portfolio:** https://hotepo-portfolio.vercel.app  
**Latest release:** https://hotepo-portfolio-lotb4qncr-eric-e4f7.vercel.app  
**Hosting:** Vercel

## What's included

- Animated portfolio home page with responsive motion and 3D experience.
- Project case studies and professional engagements.
- Six writing pieces with individual reader pages.
- Review feature: visitors can submit reviews; only approved reviews are publicly displayed.
- Contact section and social links.
- FAQ, meeting booking, and SEO foundations.

## Technology

- Next.js 15 App Router, React 19, TypeScript
- Motion for React, Three.js, React Three Fiber, and Drei
- Supabase for review submissions and approved-review retrieval
- ESLint, Playwright, and axe-core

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

The current live portfolio is hosted on Vercel at https://hotepo-portfolio.vercel.app. The latest release-specific URL is listed above.

## Content

Shared portfolio content and project records live in `src/lib/site.ts`. Writing manuscripts are stored in `src/content/writing/` and rendered through the writing collection and individual reader pages.
