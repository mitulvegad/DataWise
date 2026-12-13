import type { FaqCategory, FaqItem } from '@/types/landing';

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  'Getting Started',
  'Spreadsheets & Data Prep',
  'Dashboards & Forecasting',
  'Privacy & Security',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-datawise',
    category: 'Getting Started',
    question: 'What is DataWise and who is it built for?',
    answer:
      'DataWise is a browser-based business intelligence and predictive analytics platform designed for small and medium-sized businesses—including retailers, wholesalers, e-commerce sellers, and operations teams. It turns everyday sales and order spreadsheets into profiled datasets, interactive KPI dashboards, plain-language insights, baseline forecasts, and exportable reports.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'programming-knowledge',
    category: 'Getting Started',
    question: 'Do I need programming, SQL, or advanced Excel skills?',
    answer:
      'No. The guided workflow—Upload, Profile, Clean, Analyze, Visualize, Insights, and Report—lets you confirm column roles like date, quantity, unit price, and category directly in the interface without writing SQL queries, pivot formulas, or scripts.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'explore-sample',
    category: 'Getting Started',
    question: 'Can I test DataWise with sample data before signing up?',
    answer:
      'Yes. The interactive demo on the homepage runs immediately in your browser with no registration required. You can filter a 44-row retail and wholesale order dataset, toggle cleaning rules, evaluate a 1-to-3-month moving-average forecast, and export a real CSV report.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'early-access',
    category: 'Getting Started',
    question: 'Is DataWise available for early access and what does it cost?',
    answer:
      'DataWise is currently in active MVP development. You can explore the full browser demonstration today and submit your email in the Early Access section to share feedback on the spreadsheets and business metrics your team uses most.',
    statusTag: 'Planned roadmap',
  },
  {
    id: 'supported-formats',
    category: 'Spreadsheets & Data Prep',
    question: 'Which spreadsheet formats are supported?',
    answer:
      'DataWise is built for structured CSV and Excel (.xlsx) business spreadsheets containing sales, orders, products, or customer transactions. The backend ingestion pipeline validates file extensions, real file content, and safe upload size limits before profiling.',
    statusTag: 'MVP architecture',
  },
  {
    id: 'column-names',
    category: 'Spreadsheets & Data Prep',
    question: 'Do my spreadsheet columns have to use exact header names?',
    answer:
      'No. DataWise does not assume every business file uses identical column names. During upload and profiling, the system infers data types and lets you map or confirm column roles—such as order date, quantity, unit price, product, category, and order ID.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'data-preparation',
    category: 'Spreadsheets & Data Prep',
    question: 'How does DataWise handle missing values, duplicates, and messy formats?',
    answer:
      'Before calculating KPIs, DataWise profiles missing cells, exact duplicate rows, leading/trailing whitespace, and mixed numeric formats (such as "$38.00" text strings). You preview exactly how many rows and cells will change before confirming cleaning, and missing values are never silently converted to zero.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'original-file-safe',
    category: 'Spreadsheets & Data Prep',
    question: 'Does cleaning overwrite my original spreadsheet file?',
    answer:
      'No. Original uploaded spreadsheets are preserved separately from processed copies so you can compare raw versus cleaned rows and reproduce every applied transformation without losing source records.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'core-kpis',
    category: 'Dashboards & Forecasting',
    question: 'Which business metrics and charts can DataWise generate?',
    answer:
      'Core KPIs include Total Revenue (sum of quantity × unit price), Distinct Order Count, Average Order Value, Top Products, Monthly Sales trends, and Category Revenue Share. Every metric displays its calculation formula directly in the interface and exported reports.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'anomaly-detection',
    category: 'Dashboards & Forecasting',
    question: 'How do insights and anomaly flags work—is it fraud detection?',
    answer:
      'Insights are generated deterministically from calculated metrics, citing the exact time period, percentage change, and formula basis. Unusual shifts (such as a sharp category revenue drop below the rolling median) are flagged as signals for operational review, not proof of error or fraud.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'sales-forecasting',
    category: 'Dashboards & Forecasting',
    question: 'Can DataWise forecast future sales, and how are forecasts evaluated?',
    answer:
      'Yes, when your dataset contains a valid date column and enough historical periods. DataWise starts with a transparent moving-average baseline evaluated on a chronological holdout window (reporting MAE and MAPE where valid) and displays uncertainty bounds while clearly stating that forecasts are estimates, not guarantees.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'export-reports',
    category: 'Dashboards & Forecasting',
    question: 'Can I export reports or save dashboards?',
    answer:
      'Yes. In the live browser demo you can immediately download a CSV report containing applied filters, metric formulas, calculated totals, and validated order rows. Saved dashboard layouts and PDF report generation are part of the FastAPI + PostgreSQL backend MVP.',
    statusTag: 'Implemented in demo',
  },
  {
    id: 'data-handling',
    category: 'Privacy & Security',
    question: 'How is business data handled and protected?',
    answer:
      'In the full FastAPI and PostgreSQL workspace architecture, uploaded spreadsheets are kept in private storage under generated storage keys rather than stored as raw metadata rows, passwords are hashed, and every dataset or dashboard request verifies workspace ownership. On this public landing page, the live demo runs locally in your browser on synthetic sample records.',
    statusTag: 'MVP architecture',
  },
  {
    id: 'team-workspaces',
    category: 'Privacy & Security',
    question: 'Can multiple organizations or team members use DataWise separately?',
    answer:
      'Yes. DataWise uses an organization-scoped workspace model so datasets, saved dashboards, and analysis jobs stay isolated per workspace. Authenticated membership checks enforce access on every API endpoint rather than trusting client-supplied IDs.',
    statusTag: 'MVP architecture',
  },
];
