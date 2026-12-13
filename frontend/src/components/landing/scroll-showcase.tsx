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
  'lg:left-0 lg:top-[196px]',
  'lg:left-0 lg:top-[392px]',
  'lg:right-0 lg:top-0',
  'lg:right-0 lg:top-[196px]',
  'lg:right-0 lg:top-[392px]',
];

// Starting offsets so cards originate clustered at the center hub and explode outward
const INITIAL_OFFSETS = [
  { x: 320, y: 165 },
  { x: 320, y: 0 },
  { x: 320, y: -165 },
  { x: -320, y: 165 },
  { x: -320, y: 0 },
  { x: -320, y: -165 },
];

const CONNECTOR_LINES = [
  { x1: 500, y1: 262, x2: 295, y2: 82 },
  { x1: 500, y1: 280, x2: 295, y2: 280 },
  { x1: 500, y1: 298, x2: 295, y2: 478 },
  { x1: 500, y1: 262, x2: 705, y2: 82 },
  { x1: 500, y1: 280, x2: 705, y2: 280 },
  { x1: 500, y1: 298, x2: 705, y2: 478 },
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

    mm.add('(min-width: 1024px)', () => {
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
      const lines = lineRefs.current.filter((el): el is SVGLineElement => el !== null);

      if (!trackRef.current || !hubRef.current || cards.length !== 6) return;

      // Start with the center card prominent in the middle of the screen and modules tucked behind it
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
          opacity: 0.3,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top 74px',
          end: 'bottom bottom',
          scrub: 0.75,
          onUpdate: (self) => {
            setStageProgress(Math.round(self.progress * 100));
          },
        },
      });

      // 0–35%: Center card smoothly settles from prominent scale down to hub size
      tl.to(
        hubRef.current,
        {
          scale: 0.88,
          duration: 0.35,
          ease: 'power2.inOut',
        },
        0.04,
      );

      // 10–78%: Six modules explode radially outward from the center card into their slots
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
        0.1,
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
        0.26,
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
        0.42,
      );

      // 38–96%: Royal-blue connector lines draw outward from the center hub as modules expand
      tl.to(
        lines,
        {
          strokeDashoffset: 0,
          opacity: 0.95,
          duration: 0.54,
          stagger: 0.04,
          ease: 'power2.inOut',
        },
        0.38,
      );
    });

    return () => {
      mm.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="platform-showcase"
      aria-labelledby="showcase-heading"
      className="border-y border-border/70 bg-surface-secondary/50 py-16 sm:py-20 lg:pb-12 lg:pt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Connected Architecture"
          title="One unified workspace,"
          emphasis="six coordinated modules."
          description="As your spreadsheet moves from raw upload to executive report, every module shares validated column definitions and consistent KPI math."
        />

        {/* Scroll Track: 225vh on desktop so sticky stage performs at middle-center of viewport */}
        <div
          ref={trackRef}
          className={cn('mt-10 lg:mt-6', !prefersReducedMotion && 'lg:relative lg:h-[225vh]')}
        >
          <div
            className={cn(
              !prefersReducedMotion &&
                'lg:sticky lg:top-[74px] lg:flex lg:h-[calc(100vh-74px)] lg:items-center lg:justify-center',
            )}
          >
            <div className="relative mx-auto flex w-full flex-col items-center gap-6 lg:block lg:h-[560px] lg:max-w-[1160px]">
              {/* Desktop Royal-Blue SVG Connectors */}
              <svg
                viewBox="0 0 1000 560"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              >
                {CONNECTOR_LINES.map((coords, idx) => (
                  <line
                    key={SHOWCASE_MODULES[idx].id}
                    ref={(el) => {
                      lineRefs.current[idx] = el;
                    }}
                    x1={coords.x1}
                    y1={coords.y1}
                    x2={coords.x2}
                    y2={coords.y2}
                    stroke="#4169E1"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                ))}
              </svg>

              {/* Central Unified Dashboard Hub (Always centered in viewport) */}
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
