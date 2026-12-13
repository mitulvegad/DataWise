import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/landing/navbar';
import { Footer } from '@/components/landing/footer';
import { FaqDirectory } from '@/components/landing/faq-directory';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { FAQ_ITEMS } from '@/content/faq';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions before using DataWise: spreadsheet formats, column mapping, data cleaning, KPIs, sales forecasting caveats, and workspace privacy.',
  alternates: {
    canonical: '/faq',
  },
};

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main id="main-content" className="min-h-screen bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="primary">Help &amp; Pre-Use Guide</Badge>
            <h1 className="mt-4 text-[clamp(2.1rem,4.5vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground-strong">
              Frequently Asked{' '}
              <span className="font-serif font-normal italic text-primary">Questions</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Everything you may want to know before uploading spreadsheets or exploring DataWise
              features—with clear labels separating live demo capabilities from planned backend
              features.
            </p>
          </div>

          <div className="mt-10 sm:mt-12">
            <FaqDirectory />
          </div>

          {/* Action Banner */}
          <div className="mt-14 rounded-2xl border border-primary/20 bg-primary-soft/60 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold text-foreground-strong">
                  Want to test the workflow yourself?
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try the interactive sample dataset in your browser with zero signup required.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={SITE_CONFIG.primaryCta.href.replace('#', '/#')}
                  className={cn(buttonVariants({ variant: 'primary', size: 'md' }))}
                >
                  <span>{SITE_CONFIG.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#early-access"
                  className={cn(buttonVariants({ variant: 'secondary', size: 'md' }))}
                >
                  {SITE_CONFIG.earlyAccessCta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
