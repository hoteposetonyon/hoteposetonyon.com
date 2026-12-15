# Portfolio Playwright coverage matrix

**Audited ref:** `fix/restore-full-motion-effects`  
**Audited commit:** `cbeae6cae82e5f40fb6540b8b3a5f4f93535107e`

Status values: **Existing** = an automated test already exists; **Added** = added by the route-coverage suite; **Gap** = not yet automated or not yet evidenced by a successful run; **Manual** = requires human/device/provider validation.

| ID | Requirement / user journey | Route or component | Priority | Existing evidence | Work in this change | Remaining evidence |
|---|---|---|---|---|---|---|
| NAV-01 | Mobile menu opens/closes by touch | SiteNavigation | P0 | Existing mobile spec | Retained | CI |
| NAV-02 | Mobile menu supports keyboard, Escape and focus return | SiteNavigation | P0 | Existing accessibility spec | Retained | CI |
| NAV-03 | Desktop/mobile nav switches at responsive breakpoint | SiteNavigation | P1 | Existing accessibility spec | Retained | CI |
| HOME-01 | Homepage main content and key sections render | `/` | P0 | Existing accessibility/motion specs | Added route assertions | CI |
| HOME-02 | Contact email and social destinations are correct | Homepage contact | P1 | Touch target checks only | Added destination assertions | CI |
| HOME-03 | Primary CTA reaches work section | Homepage | P0 | Existing mobile spec | Retained | CI |
| ABOUT-01 | About route and core sections render | `/about` | P1 | Navigation journey only | Added route assertions | CI |
| PROJ-01 | All five project slugs resolve to the correct case study | `/projects/[slug]` | P0 | SEO spec checks two projects | Added all-five coverage | CI |
| PROJ-02 | Unknown project slug returns not-found | `/projects/[slug]` | P1 | Gap | Added | CI |
| WR-01 | Writing collection lists all six works | `/writing` | P0 | Existing mobile/SEO partial | Added count and links | CI |
| WR-02 | Each of six manuscripts opens with readable content | `/writing/[slug]` | P0 | Existing mobile spec checks one work | Added six-work direct-route coverage | CI |
| WR-03 | Reader links return to collection and move to next work | Writing reader | P1 | Existing mobile spec checks return | Added per-work next/collection assertions | CI |
| FAQ-01 | FAQ disclosures expand/collapse | `/faq-review` | P1 | Existing mobile spec | Retained | CI |
| REV-01 | Review form enforces required/minimum/maximum constraints | ReviewSection | P0 | Existing test only checks basic required validity | Added client constraint coverage | CI |
| REV-02 | Review success and server-error UI states are communicated | ReviewSection | P0 | Gap | Added deterministic mocked API paths | CI |
| REV-03 | Public review API validates payload and status codes | `/api/reviews` | P1 | Source validation exists; no deterministic integration evidence | Gap | Isolated Supabase/API tests |
| ADMIN-01 | Admin login, filtering, approve/reject and sign-out | `/admin/reviews` | P1 | No E2E evidence found | Gap | Dedicated Supabase test tenant/account |
| BOOK-01 | Booking route, iframe and direct Calendly fallback are present | `/book-meeting` | P1 | Existing visibility check | Added source/destination assertions | CI; provider sandbox remains manual |
| ENG-01 | Engagement detail pages resolve | `/experience/[slug]` | P2 | No E2E evidence found | Gap | Add after page-specific source assertions |
| SEO-01 | Canonical/social metadata and structured data | Public routes | P1 | Existing SEO spec was excluded by testMatch | Include existing SEO spec | CI |
| SEO-02 | Robots and sitemap routes return expected content | Metadata routes | P2 | Gap | Gap | CI |
| A11Y-01 | Automated WCAG A/AA scan on key routes | Public routes | P0 | Existing axe scans on selected routes | Existing plus new route coverage | CI and manual audit |
| A11Y-02 | Keyboard-only journey and visible focus | Navigation/forms | P0 | Existing partial keyboard journey | Retained | CI plus manual keyboard review |
| MOT-01 | Project hover/scroll reveal motion works | PortfolioMotion | P1 | Existing motion spec | Retained | CI |
| MOT-02 | Cinematic opening/preloader/transition complete correctly | Motion components | P1 | Existing visibility checks | Gap for completion/session edge cases | CI |
| WEBGL-01 | WebGL scene renders or static fallback is visible | ThreeHeroScene | P0 | Existing accessibility spec | Retained | CI |
| WEBGL-02 | WebGL context loss/restoration recovers | ThreeHeroScene | P1 | Chromium-only lifecycle spec | Retained | CI; physical GPU check separate |
| RWD-01 | No horizontal overflow across representative widths | Public routes | P0 | Existing mobile and accessibility specs | Retained | CI |
| ERR-01 | Browser console/page errors do not occur during core journeys | All public routes | P0 | Gap | Gap | Add global diagnostics |
| VIS-01 | Hero image and key visual layout remain unchanged | Homepage | P0 | No visual baseline evidence identified | Gap | Visual baseline approval required |
| PERF-01 | Core Web Vitals / performance budgets | Public routes | P2 | Gap | Gap | Lighthouse or web-vitals CI |

## Measurement rules

- **Test execution pass rate** = passed test executions divided by all executed test attempts; show first-attempt and final-after-retry rates separately.
- **Requirement coverage** = requirements with at least one meaningful automated test divided by all in-scope automatable requirements. Mark manual/provider-dependent requirements separately; do not count them as automated.
- **Skipped tests** are reported separately and never counted as passes.
- **Flaky tests** are tests that fail initially and pass on retry; report their rate separately.
- **Code coverage** is a separate instrumented metric. Playwright's native V8 page coverage is Chromium-only and must not be presented as cross-browser coverage.
- Release gate: at least 90% of in-scope automatable requirements covered; 100% pass on P0 journeys; at least 90% overall final execution pass rate; zero unresolved critical failures; skipped tests justified and visible.
