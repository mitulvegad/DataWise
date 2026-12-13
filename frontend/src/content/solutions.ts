import { BarChart3, PackageCheck, ShoppingBag } from 'lucide-react';
import type { TrustPillar, UseCaseItem } from '@/types/landing';

export const USE_CASES: UseCaseItem[] = [
  {
    id: 'retail-ecommerce',
    audience: 'Retail & E-commerce',
    headline: 'Spot winning products and seasonal shifts early.',
    outcome:
      'Turn daily point-of-sale exports or online store order sheets into clear rankings of top products, category revenue share, and monthly trends.',
    metricsLabel: 'Sample Retail Indicators',
    sampleMetrics: [
      { label: 'Top Category', value: 'Beverages (44%)' },
      { label: 'Avg Order Value', value: '$734.25' },
    ],
    icon: ShoppingBag,
  },
  {
    id: 'wholesale-distribution',
    audience: 'Wholesale & Distribution',
    headline: 'Track bulk order volume and plan inventory.',
    outcome:
      'Analyze multi-region order frequency, surface sudden drops in a product line for operational review, and estimate near-term demand using trailing baselines.',
    metricsLabel: 'Sample Wholesale Indicators',
    sampleMetrics: [
      { label: 'Flagged Shift', value: 'Office Supplies (-62%)' },
      { label: 'Forecast Method', value: '3-Mo Moving Avg' },
    ],
    icon: PackageCheck,
  },
  {
    id: 'owners-analysts',
    audience: 'Business Owners & Analysts',
    headline: 'Stop rebuilding the same spreadsheet every Monday.',
    outcome:
      'Audit missing values and duplicate order IDs before calculating KPIs, keep every formula transparent in the UI, and export clean reports for team reviews.',
    metricsLabel: 'Sample Workflow Indicators',
    sampleMetrics: [
      { label: 'Data Audit', value: 'Before & After Diff' },
      { label: 'Export Format', value: 'CSV Summary + Rows' },
    ],
    icon: BarChart3,
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: 'You own your spreadsheet data',
    description:
      'Original uploaded files are preserved separately from processed copies, and exported datasets stay in open formats.',
    implementationNote: 'Non-destructive processing model',
  },
  {
    title: 'Private workspace isolation',
    description:
      'Planned FastAPI and PostgreSQL workspace architecture verifies authenticated organization ownership on every dataset and dashboard request.',
    implementationNote: 'Workspace-scoped authorization design',
  },
  {
    title: 'Transparent data preparation',
    description:
      'Missing values are detected and surfaced before analysis—never silently replaced with zero—and every cleaning action previews affected rows.',
    implementationNote: 'Implemented in interactive demo',
  },
  {
    title: 'Explainable forecasts and anomaly flags',
    description:
      'Forecasts display their baseline method, chronological holdout error (MAE/MAPE), and uncertainty bounds. Unusual points are flagged for review, never labeled as fraud.',
    implementationNote: 'Honest statistical caveats',
  },
];
