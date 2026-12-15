---
name: datawise-frontend-quality
description: Enforces DataWise landing page and SaaS frontend standards covering design tokens, component architecture, WCAG 2.2 AA accessibility, Core Web Vitals budgets, GSAP scroll motion, SEO, testing, code review, and honest product claims. Use whenever building, modifying, or reviewing DataWise frontend code.
---

# DataWise Frontend Quality Standard

Apply these project-specific standards alongside the architecture and workflow rules in [docs/project-assessment.md](../../../docs/project-assessment.md) and the project blueprint PDFs.

## 1. Design Consistency
- Use centralized CSS variables in `frontend/src/app/globals.css` (Warm Ivory `#F7F6F2` background, Pure White `#FFFFFF` surfaces, Soft Beige `#EBE9E2` secondary bands, Dark Royal Blue `#02066F` / `#010452` primary CTAs & connectors, Charcoal `#242522` / Accessible Grey `#62655F` text, Muted Olive `#A5AA96` / `#747D65` forecasting & quality accents).
- Never scatter raw hex color literals across components; reference semantic tokens or Tailwind theme mappings.
- Typography: `Geist Sans` for UI/headings, `Instrument Serif` (italic) for selective editorial emphasis, `Geist Mono` for KPI figures and data tables.

## 2. Component Architecture
- Default to React Server Components in `frontend/src/app/`. Add `'use client'` only at interactive leaves (navbar drawer, GSAP scroll showcase, interactive demo tabs/filters, FAQ accordion, early-access form).
- Keep analytical calculations (`frontend/src/lib/analytics.ts`, `forecasting.ts`, `data-validation.ts`) strictly separated from UI rendering and backend API client code (`api-client.ts`).
- Enforce strict TypeScript (`strict: true`); forbid `any`, dead code, empty `catch` blocks, and inline HTML injection.

## 3. Accessibility (WCAG 2.2 AA)
- Include a visible skip-to-content link, semantic `<header>`, `<main>`, `<nav>`, `<section>`, and `<footer>` landmarks, one `<h1>` per page, and logical `<h2>`/`<h3>` nesting.
- Provide `aria-expanded`, `aria-controls`, Escape-to-close, and keyboard navigation on dropdowns, mobile drawers, tabs, and accordions.
- Never convey state or chart distinctions by color alone; pair color with labels, dashed vs. solid strokes, or icons.
- Respect `prefers-reduced-motion` across CSS transitions and GSAP animations.

## 4. Performance Budgets
- Targets: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1; Lighthouse >= 90 performance and >= 95 accessibility/SEO/best practices.
- Reserve dimensions for media containers to prevent layout shift.
- Dynamically import heavy client visualization modules if needed, keep initial JS minimal, and disable pinned scroll choreography on reduced motion or narrow mobile viewports.

## 5. SEO & Honest Product Claims
- Configure Next.js Metadata API (`title`, `description`, Open Graph, canonical URL, `sitemap.ts`, `robots.ts`) and valid `SoftwareApplication` / `Organization` JSON-LD without fabricated ratings, prices, or addresses.
- Label all demo metrics and charts clearly as **Sample Data**; preserve immutable original sample records during cleaning demos; present forecasts as baseline estimates with documented limitations (MAE/MAPE caveats).
- Never publish fake testimonials, customer counts, compliance badges (SOC 2/ISO/GDPR), or non-functional export/signup claims.

## 6. Animation Implementation
- Use GSAP + ScrollTrigger (`transform` and `opacity`, scrubbed timeline, full cleanup via `gsap.context().revert()` on unmount).
- Use CSS transforms/opacity for micro-interactions (120-250ms). Never hijack native scrolling or leave broken video placeholders.

## 7. Testing & Code Review
- Before marking work complete, verify `npm run lint`, `npx tsc --noEmit`, unit tests (analytics/forecasting/validation), `npm run build`, and Playwright/browser checks across `320px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px` (console errors, overflow, keyboard navigation, reduced motion).
