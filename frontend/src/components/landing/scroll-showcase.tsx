'use client';

import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BarChart3,
  FileCheck2,
  FileSpreadsheet,
  FolderKanban,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { SHOWCASE_MODULES } from '@/content/features';
import { SectionHeading } from '@/components/ui/section-heading';
import { Badge } from '@/components/ui/badge';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

const MODULE_ICONS = [FileSpreadsheet, FileCheck2, BarChart3, Sparkles, TrendingUp, FolderKanban];

// Explicit pixel top positions avoid Tailwind translate classes conflicting with GSAP transforms
const DESKTOP_CARD_CLASSES = [
  'lg:left-0 lg:top-0',
  'lg:left-0 lg:top-[190px]',
  'lg:left-0 lg:top-[380px]',
  'lg:right-0 lg:top-0',
  'lg:right-0 lg:top-[190px]',
  'lg:right-0 lg:top-[380px]',
];

// Starting offsets so cards originate clustered at the center hub and explode outward
const INITIAL_OFFSETS = [
  { x: 310, y: 160 },
  { x: 310, y: 0 },
  { x: 310, y: -160 },
  { x: -310, y: 160 },
  { x: -310, y: 0 },
  { x: -310, y: -160 },
];

const CONNECTOR_LINES = [
  { x1: 500, y1: 252, x2: 295, y2: 76 },
  { x1: 500, y1: 270, x2: 295, y2: 270 },
  { x1: 500, y1: 288, x2: 295, y2: 464 },
  { x1: 500, y1: 252, x2: 705, y2: 76 },
  { x1: 500, y1: 270, x2: 705, y2: 270 },
  { x1: 500, y1: 288, x2: 705, y2: 464 },
];

export function ScrollShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = React.useRef<HTMLDivElement>(null);
  const hubRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = React.useRef<(SVGLineElement | null)[]>([]);
  const [stageProgress, setStageProgress] = React.useState(0);

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): sticky middle-center hub explodes into 6 connected modules
    mm.add('(min-width: 1024px)', () => {
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
      const lines = lineRefs.current.filter((el): el is SVGLineElement => el !== null);

      if (!trackRef.current || !hubRef.current || cards.length !== 6) return;

      gsap.set(hubRef.current, { scale: 1.08 });
      cards.forEach((card, index) => {
        const offset = INITIAL_OFFSETS[index];
        gsap.set(card, {
          opacity: 0,
          scale: 0.72,
          x: offset.x,
          y: offset.y,
        });
      });

      lines.forEach((line) => {
        const length = line.getTotalLength();
        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 0.35,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top 55%',
          end: 'bottom 92%',
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setStageProgress(Math.round(self.progress * 100));
          },
        },
      });

      // Center hub smoothly settles in the middle of the screen
      tl.to(
        hubRef.current,
        {
          scale: 0.88,
          duration: 0.35,
          ease: 'power2.inOut',
        },
        0.02,
      );

      // Six modules explode radially outward from behind the center card
      tl.to(
        [cards[0], cards[3]],
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.38,
          ease: 'power3.out',
        },
        0.08,
      );

      tl.to(
        [cards[1], cards[4]],
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.38,
          ease: 'power3.out',
        },
        0.24,
      );

      tl.to(
        [cards[2], cards[5]],
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.38,
          ease: 'power3.out',
        },
        0.4,
      );

      // Royal-blue SVG connector lines extend outward from the center hub
      tl.to(
        lines,
        {
          strokeDashoffset: 0,
          opacity: 0.95,
          duration: 0.52,
          stagger: 0.04,
          ease: 'power2.inOut',
        },
        0.34,
      );
    });

    // Tablet & mobile (< 1024px): smooth progressive scroll-reveal per card
    mm.add('(max-width: 1023px)', () => {
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (hubRef.current) {
        gsap.fromTo(
          hubRef.current,
          { opacity: 0.4, scale: 0.96, y: 18 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: hubRef.current,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });
    });

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="platform-showcase"
      aria-labelledby="showcase-heading"
      className="border-y border-border/70 bg-surface-secondary/30 py-14 sm:py-16 lg:pb-12 lg:pt-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Connected Architecture"
          title="One unified workspace,"
          emphasis="six coordinated modules."
          description="As your spreadsheet moves from raw upload to executive report, every module shares validated column definitions and consistent KPI math."
        />

        {/* Scroll Track: sticky stage performs in the middle-center of the viewport */}
        <div
          ref={trackRef}
          data-testid="showcase-track"
          className={cn('mt-10 lg:mt-6', !prefersReducedMotion && 'lg:relative lg:h-[185vh]')}
        >
          <div
            className={cn(
              !prefersReducedMotion &&
                'lg:sticky lg:top-[74px] lg:flex lg:h-[calc(100vh-74px)] lg:items-center lg:justify-center',
            )}
          >
            <div className="relative mx-auto flex w-full flex-col items-center gap-6 lg:block lg:h-[540px] lg:max-w-[1160px]">
              {/* Desktop Dark Royal Blue SVG Connectors with subtle glow & flow */}
              <svg
                viewBox="0 0 1000 540"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="royal-line-glow pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              >
                {CONNECTOR_LINES.map((coords, idx) => (
                  <g key={SHOWCASE_MODULES[idx].id}>
                    <line
                      ref={(el) => {
                        lineRefs.current[idx] = el;
                      }}
                      x1={coords.x1}
                      y1={coords.y1}
                      x2={coords.x2}
                      y2={coords.y2}
                      stroke="#02066F"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                    />
                    {stageProgress > 45 ? (
                      <line
                        x1={coords.x1}
                        y1={coords.y1}
                        x2={coords.x2}
                        y2={coords.y2}
                        stroke="#4169E1"
                        strokeOpacity="0.45"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="royal-flow-overlay"
                      />
                    ) : null}
                  </g>
                ))}
              </svg>

              {/* Central Unified Dashboard Hub */}
              <div className="relative z-20 w-full max-w-md lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:max-w-none lg:items-center lg:justify-center">
                <div
                  ref={hubRef}
                  data-testid="showcase-hub"
                  className="pointer-events-auto w-full rounded-2xl border border-primary/25 bg-surface p-5 shadow-[0_18px_40px_-20px_rgba(36,72,197,0.28)] lg:w-[320px]"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      DataWise Core Hub
                    </span>
                    <Badge variant="primary" className="font-mono">
                      {prefersReducedMotion
                        ? '6 Modules'
                        : `Stage ${Math.max(1, Math.ceil((stageProgress / 100) * 6))}/6`}
                    </Badge>
                  </div>
                  <p className="mt-3 text-base font-semibold text-foreground-strong">
                    Unified Spreadsheet Pipeline
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Upload → Profile → Clean → Analyze → Forecast → Report inside one traceable
                    workspace.
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-background p-2">
                      <span className="block font-mono text-sm font-semibold text-foreground-strong">
                        CSV/XLSX
                      </span>
                      <span className="text-[10px] text-muted-foreground">Input</span>
                    </div>
                    <div className="rounded-lg bg-primary-soft p-2">
                      <span className="block font-mono text-sm font-semibold text-primary-hover">
                        6 Steps
                      </span>
                      <span className="text-[10px] text-muted-foreground">Validated</span>
                    </div>
                    <div className="rounded-lg bg-sage-soft p-2">
                      <span className="block font-mono text-sm font-semibold text-olive-deep">
                        1 Source
                      </span>
                      <span className="text-[10px] text-muted-foreground">Of Truth</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Six Exploding Module Cards */}
              <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:contents">
                {SHOWCASE_MODULES.map((mod, idx) => {
                  const Icon = MODULE_ICONS[idx];
                  return (
                    <div
                      key={mod.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      data-testid={`showcase-card-${idx + 1}`}
                      className={cn(
                        'relative z-10 rounded-xl border border-border bg-surface p-3.5 shadow-sm lg:absolute lg:w-[295px]',
                        DESKTOP_CARD_CLASSES[idx],
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-primary">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {mod.metricBadge}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-sm font-semibold text-foreground-strong">
                        <span className="mr-1.5 font-mono text-xs text-primary">{mod.number}</span>
                        {mod.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {mod.summary}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
