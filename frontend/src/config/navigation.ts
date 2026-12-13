import type { NavGroup } from '@/types/landing';

export const HEADER_NAV_GROUPS: NavGroup[] = [
  {
    label: 'Product',
    items: [
      {
        label: 'Platform Showcase',
        href: '/#platform-showcase',
        description: 'See how six connected modules work together.',
      },
      {
        label: 'Interactive Demo',
        href: '/#live-demo',
        description: 'Explore sample sales data, quality checks, and forecasts.',
      },
    ],
  },
  {
    label: 'Features',
    href: '/#features',
  },
  {
    label: 'Solutions',
    href: '/#solutions',
  },
  {
    label: 'Resources',
    items: [
      {
        label: 'How It Works',
        href: '/#how-it-works',
        description: 'Four guided steps from CSV/Excel to report.',
      },
      {
        label: 'Trust & Data Handling',
        href: '/#trust',
        description: 'Workspace isolation, transparent math, and caveats.',
      },
    ],
  },
  {
    label: 'FAQ',
    href: '/faq',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Overview', href: '/#top' },
      { label: 'Features', href: '/#features' },
      { label: 'Live demo', href: '/#live-demo' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Retail & E-commerce', href: '/#solutions' },
      { label: 'Wholesale & Distribution', href: '/#solutions' },
      { label: 'Business Analytics', href: '/#solutions' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Data quality & trust', href: '/#trust' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Early access', href: '/#early-access' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
] as const;
