# DataWise Project Assessment & Architecture Plan

## 1. Project Inspection Summary

- **Workspace Path:** `d:\Intershipe`
- **Existing Files Discovered:**
  - `blueprint.pdf` (22 pages, InsightFlow project blueprint)
  - `plan.pdf` (22 pages, identical copy of `blueprint.pdf`)
  - `InsightFlow_ Complete Project Workflow, Pipeline and Guideline.pdf` (14 pages, condensed guide)
- **Existing Codebase / Tech Stack:** None initialized yet (no `package.json`, lockfile, `frontend/`, `backend/`, `AGENTS.md`, or `README.md` existed prior to this setup).
- **Local Environment Tools Verified:**
  - Node.js `v24.17.0`
  - npm `11.13.0` (`pnpm`, `yarn`, `bun` not installed)
  - Python `3.11`
  - Git installed
  - `ffmpeg` not installed
- **Installed Skills Discovered:**
  - Built-in/plugin skills in Antigravity cover scientific literature, genomics, chemistry, structural biology, Android CLI, and workflow orchestration—none cover Next.js, React, Tailwind CSS, GSAP, accessibility, or web QA.
- **Skills Selected / Created for This Task:**
  - Created workspace skill `.agents/skills/datawise-frontend-quality/SKILL.md` to govern DataWise design tokens, accessibility, performance budgets, SEO, animation, testing, and honest product claims.
- **Existing Reusable Components:** None yet (greenfield frontend build).
- **Assets Discovered:** Only the 3 PDF planning documents. No external images, screenshots, design-reference mockups, or Google Flow `.mp4`/`.webm` video files were supplied in the workspace.
- **Missing Assets & Mitigation:**
  - Because no start-frame/end-frame images or Google Flow scroll video are present, **Section C (Signature Scroll Animation)** will be implemented using real React UI components, GSAP + ScrollTrigger transforms, and animated SVG royal-blue connectors—satisfying Section 10's explicit fallback rule (*"If the supplied video is missing or unsuitable, implement the exploded-dashboard effect using real React components, CSS transforms and SVG connectors instead. Never leave a broken video placeholder."*) while keeping bundle size small and HTML semantics accessible.
  - Brand mark, favicon (`icon.svg`), Open Graph image (`opengraph-image.tsx`), and UI illustrations will be implemented as crisp SVG/Next.js vector assets.

## 2. Proposed Implementation Architecture

```text
d:\Intershipe\
  .agents/skills/datawise-frontend-quality/SKILL.md
  docs/project-assessment.md
  README.md
  frontend/
    src/
      app/
        layout.tsx              # Fonts (Geist, Instrument Serif, Geist Mono), Metadata API, Skip link
        page.tsx                # Server Component assembling Sections A–K + JSON-LD
        globals.css             # Centralized CSS design tokens & Tailwind v4/v3 theme
        icon.svg                # DataWise vector favicon
        opengraph-image.tsx     # Dynamic OG card via Next.js ImageResponse
        sitemap.ts              # Dynamic sitemap
        robots.ts               # Robots rules
        privacy/page.tsx        # Real privacy policy destination (no dead footer links)
        terms/page.tsx          # Real terms destination
      components/
        landing/                # Sections A–K (Navbar, Hero, ScrollShowcase, Bento, HowItWorks, ProductDemo, Solutions, Trust, EarlyAccess/Testimonials, FAQ, FinalCTA, Footer)
        demo/                   # Overview, DataQuality, Forecast, Lightweight SVG Chart components
        ui/                     # Reusable Button, Card, Badge, Accordion, Tabs, Skeleton primitives
      config/                   # site.ts, navigation.ts
      content/                  # features.ts, solutions.ts, faq.ts
      data/                     # sample-business-data.ts (realistic synthetic retail/wholesale dataset with deliberate quality issues)
      hooks/                    # use-reduced-motion.ts
      lib/                      # analytics.ts, forecasting.ts, data-validation.ts, api-client.ts, telemetry.ts, utils.ts
      types/                    # analytics.ts, landing.ts
    tests/
      unit/                     # Vitest unit tests for analytics, data-validation, and forecasting
      e2e/                      # Playwright E2E + responsive + keyboard + reduced-motion tests
```

## 3. Potential Technical Risks & Mitigations

1. **GSAP ScrollTrigger + React Strict Mode / Hydration:** Wrap all GSAP animations in `gsap.context()` inside `useEffect` with `ctx.revert()` cleanup, and check `prefers-reduced-motion` + viewport width via `gsap.matchMedia()` so mobile (`< 1024px`) and reduced-motion users get a clean non-pinned layout without horizontal overflow or CLS.
2. **Consistent Calculations Across Demo Views:** Centralize all filtering, KPI math (`sum(quantity * unit_price)`), data quality profiling, immutable cleaning preview, and moving-average forecasting with chronological holdout MAE/MAPE in pure TypeScript modules under `src/lib/`, backed by unit tests.
3. **No Dead Links or Fake Claims:** Implement real `/privacy` and `/terms` routes, ensure all navbar/footer anchor links resolve to real sections or pages, implement real CSV & printable/text report export in the interactive demo, and provide an honest Early Access feedback form with client-side validation and clear local-preview disclosure (ready to connect to FastAPI via `NEXT_PUBLIC_API_BASE_URL`).
4. **Desktop/Mobile Performance:** Keep heavy interactive demo state isolated to client leaves, avoid heavy WebGL/3D or large chart bundles by building accessible, responsive SVG charts with interactive tooltips, and measure build output + Playwright checks across 320px–1920px.
