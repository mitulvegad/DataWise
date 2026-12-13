'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { buttonVariants } from '@/components/ui/button';
import { trackEvent } from '@/lib/telemetry';
import { cn } from '@/lib/utils';

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-24"
    >
      {/* Restrained geometric SVG data-flow motif */}
      <svg
        viewBox="0 0 1200 360"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      >
        <path
          d="M-40 280 C 240 200, 420 90, 680 150 C 920 205, 1060 95, 1240 40"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M-40 320 C 260 260, 460 150, 720 210 C 960 260, 1090 160, 1240 110"
          fill="none"
          stroke="#EDF1FF"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 text-center sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl">
          <h2
            id="final-cta-heading"
            className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white"
          >
            Your data has more to <span className="font-serif font-normal italic">tell you.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-primary-soft sm:text-lg">
            Discover meaningful insights from your everyday business data.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href={SITE_CONFIG.primaryCta.href}
              onClick={() => trackEvent('hero_cta_clicked', { location: 'final_cta' })}
              className={cn(
                buttonVariants({ variant: 'inverted', size: 'lg' }),
                'w-full sm:w-auto',
              )}
            >
              <span>{SITE_CONFIG.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.earlyAccessCta.href}
              onClick={() => trackEvent('early_access_clicked', { location: 'final_cta' })}
              className={cn(
                buttonVariants({ variant: 'invertedOutline', size: 'lg' }),
                'w-full sm:w-auto',
              )}
            >
              {SITE_CONFIG.earlyAccessCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
