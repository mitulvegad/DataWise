import type { WorkflowStep } from '@/types/landing';

export interface ShowcaseModule {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  metricBadge: string;
}

export const SHOWCASE_MODULES: ShowcaseModule[] = [
  {
    id: 'upload-mapping',
    number: '01',
    title: 'Smart Data Upload and Column Mapping',
    shortLabel: 'Upload & Mapping',
    summary:
      'Accepts CSV and XLSX files, detects column types, and confirms date, price, and category roles.',
    metricBadge: 'CSV / XLSX',
  },
  {
    id: 'quality-verification',
    number: '02',
    title: 'Data-Quality Verification',
    shortLabel: 'Data Quality',
    summary:
      'Profiles missing cells, duplicate rows, and whitespace issues with previewable cleaning steps.',
    metricBadge: 'Non-destructive',
  },
  {
    id: 'interactive-dashboards',
    number: '03',
    title: 'Interactive Dashboards',
    shortLabel: 'Dashboards',
    summary:
      'Calculates revenue, order count, average order value, and category shares from validated rows.',
    metricBadge: 'Verified KPIs',
  },
  {
    id: 'ai-insights-anomalies',
    number: '04',
    title: 'AI Insights and Anomaly Detection',
    shortLabel: 'Insights & Flags',
    summary:
      'Generates plain-language observations with period comparisons and flags unusual shifts for review.',
    metricBadge: 'Explainable',
  },
  {
    id: 'sales-forecasting',
    number: '05',
    title: 'Sales Forecasting',
    shortLabel: 'Forecasting',
    summary:
      'Applies a moving-average baseline when valid time data exists, tested on chronological holdouts.',
    metricBadge: 'With caveats',
  },
  {
    id: 'reports-workspaces',
    number: '06',
    title: 'Reports and Workspaces',
    shortLabel: 'Reports & Export',
    summary:
      'Organizes saved views inside isolated workspaces and exports clean CSV datasets and summaries.',
    metricBadge: 'CSV / PDF plan',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: '01',
    title: 'Upload',
    description: 'Import CSV or Excel files',
    detail:
      'Validate file extensions, enforce safe size limits, and confirm detected column roles without writing SQL.',
    iconName: 'upload',
  },
  {
    stepNumber: '02',
    title: 'Prepare',
    description: 'Review data quality and confirm cleaning',
    detail:
      'Inspect missing dates, duplicate rows, and currency formatting. Preview affected rows before applying changes.',
    iconName: 'shield',
  },
  {
    stepNumber: '03',
    title: 'Analyze',
    description: 'Explore interactive business dashboards',
    detail:
      'Filter by month or product category with consistent KPIs—revenue, order count, and average order value.',
    iconName: 'barChart',
  },
  {
    stepNumber: '04',
    title: 'Discover',
    description: 'Understand insights, forecasts and reports',
    detail:
      'Read plain-language summaries backed by exact formulas, review baseline forecasts, and export reports.',
    iconName: 'sparkles',
  },
];
