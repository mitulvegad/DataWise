'use client';

import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BarChart3, ShieldCheck, Sparkles, Upload } from 'lucide-react';
import { WORKFLOW_STEPS } from '@/content/features';
import { SectionHeading } from '@/components/ui/section-heading';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

const STEP_ICONS = {
  upload: Upload,
  shield: ShieldCheck,
  barChart: BarChart3,
  sparkles: Sparkles,
};

export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = React.useRef<HTMLDivElement>(null);
  const railFillRef = React.useRef<HTMLDivElement>(null);
  const stepRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [activeStepCount, setActiveStepCount] = React.useState(1);

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const steps = stepRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (!trackRef.current || steps.length !== 4) return;

      // Step 01 is immediately present when entering; Steps 02–04 appear progressively on scroll
      gsap.set(steps[0], { opacity: 1, y: 0, scale: 1 });
      steps.slice(1).forEach((step) => {
        gsap.set(step, { opacity: 0, y: 28, scale: 0.96 });
      });

      if (railFillRef.current) {
        gsap.set(railFillRef.current, { scaleX: 0, transformOrigin: 'left center' });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top 74px',
          end: 'bottom bottom',
          scrub: 0.7,
          onUpdate: (self) => {
            const count = Math.min(4, Math.max(1, Math.floor(self.progress * 3.99) + 1));
            setActiveStepCount(count);
          },
        },
      });

      // Step 01 -> Step 02
      if (railFillRef.current) {
        tl.to(railFillRef.current, { scaleX: 0.34, duration: 0.25, ease: 'none' }, 0.08);
      }
      tl.to(steps[1], { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'power2.out' }, 0.16);

      // Step 02 -> Step 03
      if (railFillRef.current) {
        tl.to(railFillRef.current, { scaleX: 0.67, duration: 0.25, ease: 'none' }, 0.4);
      }
      tl.to(steps[2], { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'power2.out' }, 0.48);

      // Step 03 -> Step 04
      if (railFillRef.current) {
        tl.to(railFillRef.current, { scaleX: 1, duration: 0.25, ease: 'none' }, 0.72);
      }
      tl.to(steps[3], { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'power2.out' }, 0.78);
    });

    return () => {
      mm.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-y border-border/70 bg-surface-secondary/45 py-16 sm:py-20 lg:pb-12 lg:pt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Workflow"
          title="From raw data to"
          emphasis="real business insights."
          description="Four repeatable steps that guide any spreadsheet from unverified upload to shareable metrics."
        />

        {/* Progressive Scroll Track on Desktop (Step 01 -> 02 -> 03 -> 04) */}
        <div
          ref={trackRef}
          className={cn('mt-10 lg:mt-6', !prefersReducedMotion && 'lg:relative lg:h-[185vh]')}
        >
          <div
            className={cn(
              !prefersReducedMotion &&
                'lg:sticky lg:top-[74px] lg:flex lg:h-[calc(100vh-74px)] lg:flex-col lg:justify-center',
            )}
          >
            {/* Subtle step indicator on desktop */}
            <div className="mb-5 hidden items-center justify-between text-xs text-muted-foreground lg:flex">
              <span>Scroll to step through the guided pipeline</span>
              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono font-medium text-primary">
                {prefersReducedMotion ? '4 Steps' : `Step ${activeStepCount} of 4`}
              </span>
            </div>

            <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Connecting desktop horizontal base rail + animated royal-blue fill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-0.5 overflow-hidden rounded-full bg-border lg:block"
              >
                <div ref={railFillRef} className="h-full w-full bg-primary" />
              </div>

              {WORKFLOW_STEPS.map((step, index) => {
                const Icon = STEP_ICONS[step.iconName];
                const isActive = prefersReducedMotion || index < activeStepCount;
                return (
                  <div
                    key={step.stepNumber}
                    ref={(el) => {
                      stepRefs.current[index] = el;
                    }}
                    data-testid={`workflow-step-${index + 1}`}
                    className={cn(
                      'relative flex flex-col rounded-2xl border bg-surface p-6 transition-colors duration-300',
                      isActive ? 'border-primary/25 shadow-sm' : 'border-border',
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          'relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-300',
                          isActive
                            ? 'border-primary/25 bg-primary-soft text-primary'
                            : 'border-border bg-background text-muted-foreground',
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        STEP {step.stepNumber}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-foreground-strong">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary-hover">
                      {step.description}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
