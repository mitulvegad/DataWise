# DataWise — AI-Powered Business Intelligence & Predictive Analytics Platform

**Tagline:** Smart data. Smarter decisions.  
**Hero Promise:** One platform. Every insight.

## Workspace Structure

- [docs/project-assessment.md](docs/project-assessment.md) — Pre-implementation assessment, asset inventory, and technical risk plan.
- [.agents/skills/datawise-frontend-quality/SKILL.md](.agents/skills/datawise-frontend-quality/SKILL.md) — Workspace quality standard covering design tokens, accessibility, SEO, motion, and honest claims.
- `frontend/` — Next.js (App Router) + React + TypeScript + Tailwind CSS + GSAP landing page and interactive sample-data demonstration.

## Quick Start (Frontend)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality & Verification Commands

```bash
cd frontend
npm run lint
npx tsc --noEmit
npm test
npm run build
```

## Environment Variables (Optional Backend Integration)

- `NEXT_PUBLIC_SITE_URL` — Canonical deployment URL (defaults to `http://localhost:3000`).
- `NEXT_PUBLIC_API_BASE_URL` — Optional FastAPI backend base URL. When unset, early-access submissions run in honest local-validation mode without claiming remote persistence.

## Known Limitations

- The landing page demonstrates the full analytics pipeline (Overview KPIs, Data Quality cleaning preview, Moving-Average Forecast with chronological holdout MAE/MAPE, and CSV export) locally in the browser using synthetic sample records.
- Multi-user workspace authentication (`/login` explanation route), persistent PostgreSQL storage, Excel file uploads, and PDF generation belong to the decoupled FastAPI backend documented in the project blueprint PDFs.
