import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  items?: NavItem[];
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
  iconName: 'upload' | 'shield' | 'barChart' | 'sparkles';
}

export interface UseCaseItem {
  id: string;
  audience: string;
  headline: string;
  outcome: string;
  metricsLabel: string;
  sampleMetrics: { label: string; value: string }[];
  icon: LucideIcon;
}

export interface TrustPillar {
  title: string;
  description: string;
  implementationNote: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  photoSrc?: string;
  verifiedOutcome?: string;
}

export type FaqCategory =
  | 'Getting Started'
  | 'Spreadsheets & Data Prep'
  | 'Dashboards & Forecasting'
  | 'Privacy & Security';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  statusTag: 'Implemented in demo' | 'MVP architecture' | 'Planned roadmap';
}
