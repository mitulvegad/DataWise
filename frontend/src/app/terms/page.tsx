import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { DataWiseLogo } from '@/components/landing/navbar';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms governing use of the DataWise public preview and demonstration environment.',
};

export default function TermsPage() {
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
            Terms of Use
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: December 2026</p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-foreground sm:text-base">
            <section>
              <h2 className="text-lg font-semibold text-foreground-strong">
                1. Demonstration Scope
              </h2>
              <p className="mt-2 text-muted-foreground">
                The DataWise landing page provides an interactive product preview built on synthetic
                sample business records. Features marked as planned or backend-integrated represent
                our documented product roadmap and require a connected backend workspace deployment.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground-strong">
                2. Analytical Caveats &amp; Forecasting
              </h2>
              <p className="mt-2 text-muted-foreground">
                Forecast outputs shown in DataWise are baseline statistical estimates derived from
                historical sample figures and should not be treated as financial guarantees. Anomaly
                flags indicate unusual deviations for human review rather than proof of error or
                misconduct.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
