# Portfolio route and component inventory

**Audited ref:** `fix/restore-full-motion-effects`  
**Audited commit:** `cbeae6cae82e5f40fb6540b8b3a5f4f93535107e`  
**Purpose:** map the implemented application surface to automated verification. This inventory describes repository code, not production availability.

## Route inventory

| Route | Source | Primary UI / components | Data or integration | Coverage priority |
|---|---|---|---|---|
| `/` | `src/app/page.tsx` | Homepage sections, `SiteNavigation`, `PortfolioMotion` reveals, `HeroExperience`, `ThreeHeroScene`, contact links | `src/lib/site.ts` | P0 |
| `/about` | `src/app/about/page.tsx` | About hero, journey, capabilities, project links, connect actions, navigation | `site`, `navigation`, local capability/project data | P1 |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | Project case-study sections, feature grids, workflow, challenges, technology, conclusion | `products` from `src/lib/site.ts`; static case-study data | P0 |
| `/writing` | `src/app/writing/page.tsx` | Writing masthead, featured work, six-work collection, Substack link | `writingWorks` from `src/lib/writing.ts` | P0 |
| `/writing/[slug]` | `src/app/writing/[slug]/page.tsx` | Writing reader, manuscript paragraphs, publication details, previous/next navigation | Six text manuscripts in `src/content/writing/` | P0 |
| `/faq-review` | `src/app/faq-review/page.tsx` | FAQ disclosure list and `ReviewSection` | `/api/reviews` | P0 |
| `/book-meeting` | `src/app/book-meeting/page.tsx` | Booking instructions, Calendly direct link and iframe | Calendly external booking URL | P1 |
| `/experience/[slug]` | `src/app/experience/[slug]/page.tsx` | Engagement detail page | `engagements` from `src/lib/site.ts` | P2 |
| `/admin/reviews` | `src/app/admin/reviews/page.tsx` | Admin sign-in, review moderation, status filters, approve/reject, sign out | Supabase Auth and PostgREST | P1 |
| `/api/reviews` GET | `src/app/api/reviews/route.ts` | Approved review retrieval | Supabase REST; 503/502 handling | P1 |
| `/api/reviews` POST | `src/app/api/reviews/route.ts` | Review validation and pending submission | Supabase REST; 201/400/502/503 handling | P1 |
| `/robots.txt` | `src/app/robots.ts` | Robots policy | Next.js metadata route | P2 |
| `/sitemap.xml` | `src/app/sitemap.ts` | Sitemap entries | Site URL and route data | P2 |
| `/opengraph-image` | `src/app/opengraph-image.tsx` | Generated social preview image | Next.js image response | P2 |

## Component inventory

| Component / module | Source | Responsibility | Required verification |
|---|---|---|---|
| SiteNavigation | `src/components/navigation/SiteNavigation.tsx` | Desktop/mobile navigation, menu state, keyboard and touch interactions | Open/close, route/anchor navigation, Escape, focus return, breakpoint visibility |
| PortfolioMotion | `src/components/motion/PortfolioMotion.tsx` | Reveal wrappers and scroll progress | Reveal completion, stable layout, no console/runtime errors |
| HeroExperience | `src/components/motion/HeroExperience.tsx` | Hero composition and visual experience | Visible hero, CTA, responsive state |
| ThreeHeroScene | `src/components/motion/ThreeHeroScene.tsx` | WebGL/Three.js canvas and fallback lifecycle | WebGL success, unavailable context, context loss/restoration |
| CinematicOpening | `src/components/motion/CinematicOpening.tsx` | Cinematic opening | Visibility, completion/dismissal behaviour, no stuck overlay |
| CinematicPreloader | `src/components/motion/CinematicPreloader.tsx` | Initial loading experience | Initial state, completion, reload/session behaviour |
| EllipticalWipe | `src/components/motion/EllipticalWipe.tsx` | Page transition wipe | Transition state and navigation completion |
| HeroEntrance | `src/components/motion/HeroEntrance.tsx` | Hero entrance animation | Visible content and completion |
| CursorAtmosphere | `src/components/motion/CursorAtmosphere.tsx` | Fine-pointer atmosphere | Fine-pointer activation and coarse-pointer exclusion |
| ReviewSection | `src/components/sections/ReviewSection.tsx` | Public review form and approved review list | Client validation, success, API failure, pending approval notice |
| StructuredData | `src/components/seo/StructuredData.tsx` | JSON-LD output | Valid expected schema types and page metadata |
| SkillsSection | `src/components/sections/SkillsSection.tsx` | Skills content section | Presence, headings and responsive rendering |

## Content and data inventory

- Five project records are defined in `src/lib/site.ts`: Aunty Ire AI, Arinade AI, Vintage Automations, Pocket Ledger and Home Find.
- Two engagement records are defined in `src/lib/site.ts`: Capital Sports and Afretrade.
- Six writing records are defined in `src/lib/writing.ts`, each backed by a text manuscript in `src/content/writing/`.
- Public reviews are read from approved records; new submissions are stored as pending.
- Admin moderation uses Supabase Auth and review status updates.

## Coverage boundaries and caveats

1. The main Playwright configuration previously matched only `accessibility`, `portfolio-motion` and `mobile-interactions`; the existing SEO spec was not included in that test match.
2. `e2e/real-device.spec.ts` is a separate BrowserStack-oriented suite and is not proof of physical-device coverage unless a real BrowserStack run is executed and its device profile is recorded.
3. Playwright viewport emulation is not equivalent to testing physical Android/iOS devices.
4. A visible booking iframe does not prove that Calendly availability, booking submission or confirmation works; that requires a controlled external integration test or a dedicated sandbox.
5. Review submission tests should mock the browser-facing API for deterministic UI states, while API integration tests need controlled Supabase test credentials/data. Do not use production review data for destructive tests.
6. Admin moderation tests must use a dedicated test account and isolated records; never put credentials in source or test fixtures.
7. Automated axe checks do not replace keyboard, screen-reader, contrast and manual accessibility review.
8. WebGL lifecycle tests are environment-sensitive. Keep the Chromium-specific controlled context test explicitly scoped and report skips in other browsers.
9. Route inventory is based on the audited branch. Verify any later route additions against the source tree before release.
