export const SITE_CONFIG = {
  name: 'DataWise',
  title: 'DataWise | Business Intelligence & Sales Forecasting Software',
  tagline: 'Smart data. Smarter decisions.',
  heroHeadline: 'One platform. Every insight.',
  description:
    'Transform Excel and CSV files into interactive dashboards, business insights and sales forecasts with DataWise. Explore business intelligence designed for everyday businesses.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '',
  primaryCta: {
    label: 'Explore live demo',
    href: '#live-demo',
  },
  secondaryCta: {
    label: 'See how it works',
    href: '#how-it-works',
  },
  earlyAccessCta: {
    label: 'Join early access',
    href: '#early-access',
  },
  copyrightYear: 2026,
} as const;
