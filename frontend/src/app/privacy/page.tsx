import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { DataWiseLogo } from '@/components/landing/navbar';

export const metadata: Metadata = {
  title: 'Privacy & Data Handling',
  description:
    'How DataWise handles demonstration sample data, early-access inquiries, and planned private workspace storage.',
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-4">
          <DataWiseLogo />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>

        <article className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-10">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground-strong">
            Privacy &amp; Responsible Data Handling
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: December 2026</p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-foreground sm:text-base">
            <section>
              <h2 className="text-lg font-semibold text-foreground-strong">
                1. Public Landing Page &amp; Sample Demonstration
              </h2>
              <p className="mt-2 text-muted-foreground">
                The interactive demonstration on the DataWise landing page runs locally in your
                browser using synthetic retail and wholesale order records. No personal spreadsheet
                files are uploaded or transmitted by the demonstration.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground-strong">
                2. Analytics &amp; Tracking
              </h2>
              <p className="mt-2 text-muted-foreground">
                DataWise does not run unauthorized third-party advertising trackers or log
                spreadsheet row contents.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground-strong">
                3. Early-Access Submissions
              </h2>
              <p className="mt-2 text-muted-foreground">
                When the backend API URL is not configured, early-access form entries are validated
                locally in your browser only and are not stored on a remote server. When connected
                to a configured FastAPI backend, submitted contact details are used solely for
                product early-access communication.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground-strong">
                4. Planned Workspace Data Architecture
              </h2>
              <p className="mt-2 text-muted-foreground">
                In the FastAPI and PostgreSQL workspace architecture, uploaded spreadsheets are kept
                in private storage under generated storage keys, separated from relational metadata
                tables, and gated by workspace membership checks on every request.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
