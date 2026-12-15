'use client';

import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  LayoutDashboard,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { DEFAULT_CLEANING_OPTIONS, SAMPLE_RAW_ORDERS } from '@/data/sample-business-data';
import { applyCleaning, profileRawDataset } from '@/lib/data-validation';
import { calculateOverviewMetrics } from '@/lib/analytics';
import { trackEvent } from '@/lib/telemetry';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';

const { cleanRows } = applyCleaning(SAMPLE_RAW_ORDERS, DEFAULT_CLEANING_OPTIONS);
const HERO_METRICS = calculateOverviewMetrics(cleanRows, cleanRows);
const HERO_QUALITY = profileRawDataset(SAMPLE_RAW_ORDERS);

export function Hero() {
  const maxMonthRevenue = Math.max(...HERO_METRICS.monthlySales.map((m) => m.revenue), 1);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Subtle orbital ring & glowing Dark Royal Blue accent nodes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[520px] max-w-[1160px]"
      >
        <svg viewBox="0 0 1160 520" fill="none" className="h-full w-full opacity-60">
          <circle
            cx="580"
            cy="240"
            r="260"
            stroke="#02066F"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="580" cy="240" r="360" stroke="#02066F" strokeOpacity="0.06" strokeWidth="1" />
        </svg>
        <span className="royal-node-glow absolute left-[18%] top-[28%] hidden h-2 w-2 rounded-full bg-primary/70 sm:block" />
        <span className="royal-node-glow absolute right-[16%] top-[18%] hidden h-2.5 w-2.5 rounded-full bg-primary/75 sm:block" />
        <span className="royal-node-glow absolute right-[12%] top-[58%] hidden h-1.5 w-1.5 rounded-full bg-primary/65 sm:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        {/* Centered Editorial Copy */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Badge variant="primary" className="mb-5 px-3 py-1">
            <span>{SITE_CONFIG.tagline}</span>
          </Badge>

          <h1
            id="hero-heading"
            className="text-[clamp(2.65rem,6vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-foreground-strong"
          >
            One platform.{' '}
            <span className="relative inline-block font-serif font-normal italic text-primary">
              <span>Every insight.</span>
              <svg
                viewBox="0 0 360 18"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="royal-line-glow pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full overflow-visible"
              >
                <path
                  d="M4 11 C 95 4, 245 4, 356 10"
                  stroke="#02066F"
                  strokeOpacity="0.65"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="hero-underline-path"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
            Transform everyday spreadsheets into interactive dashboards, actionable business
            insights and sales forecasts — without advanced analytics skills.
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <Link
              href={SITE_CONFIG.primaryCta.href}
              onClick={() => trackEvent('hero_cta_clicked', { cta: 'explore_live_demo' })}
              className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'w-full sm:w-auto')}
            >
              <span>{SITE_CONFIG.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.secondaryCta.href}
              onClick={() => trackEvent('hero_cta_clicked', { cta: 'see_how_it_works' })}
              className={cn(
                buttonVariants({ variant: 'secondary', size: 'lg' }),
                'w-full sm:w-auto',
              )}
            >
              {SITE_CONFIG.secondaryCta.label}
            </Link>
          </div>

          <p className="mt-4 text-xs text-muted-foreground sm:text-sm">
            Built for CSV &amp; Excel (.xlsx) workflows · Explore realistic sample data below with
            no signup required.
          </p>
        </div>

        {/* Unified DataWise Software Interface Showcase (Software UI is the hero visual) */}
        <div className="mt-12 sm:mt-14">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_20px_50px_-24px_rgba(20,21,19,0.16)]">
            {/* Application Top Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background/70 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground-strong">
                  <LayoutDashboard className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Workspace: Northwind Wholesale</span>
                </span>
                <span className="hidden text-xs text-muted-foreground sm:inline">
                  wholesale_orders_2025_2026.csv
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="olive">Sample Data</Badge>
                <Badge variant="success">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  <span>{cleanRows.length} validated rows</span>
                </Badge>
              </div>
            </div>

            {/* Application Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left App Sidebar */}
              <aside
                aria-label="Preview workspace navigation"
                className="hidden border-r border-border bg-background/40 p-4 lg:col-span-3 lg:flex lg:flex-col lg:justify-between"
              >
                <div className="space-y-1">
                  <p className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Analysis Pipeline
                  </p>
                  {[
                    { label: 'Business Overview', icon: BarChart3, active: true },
                    { label: 'Data Quality Check', icon: Database, active: false },
                    { label: 'Insights & Flags', icon: Sparkles, active: false },
                    { label: 'Sales Forecast', icon: TrendingUp, active: false },
                    { label: 'CSV / Report Export', icon: FileSpreadsheet, active: false },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className={cn(
                        'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium',
                        item.active
                          ? 'bg-primary-soft text-primary-hover'
                          : 'text-muted-foreground',
                      )}
                    >
                      <item.icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>

                {/* Data Quality Status Card */}
                <div className="rounded-xl border border-border bg-surface p-3">
                  <div className="flex items-center justify-between text-xs font-medium text-foreground-strong">
                    <span>Data Quality Status</span>
                    <span className="font-mono text-olive-deep">Profiled</span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                    {HERO_QUALITY.rowCount} raw rows scanned · {HERO_QUALITY.duplicateRowsCount}{' '}
                    duplicates &amp; {HERO_QUALITY.missingCells} missing cells isolated before KPI
                    totals.
                  </p>
                </div>
              </aside>

              {/* Main Workspace Canvas */}
              <div className="p-4 sm:p-6 lg:col-span-9">
                {/* Filter Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
                  <div>
                    <h2 className="text-base font-semibold text-foreground-strong sm:text-lg">
                      Business Overview
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Calculated from validated sample orders (Jul 2025 – Feb 2026)
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md border border-border bg-background px-2.5 py-1 text-foreground">
                      Date: Jul 2025 – Feb 2026
                    </span>
                    <span className="rounded-md border border-border bg-background px-2.5 py-1 text-foreground">
                      Category: All (4)
                    </span>
                  </div>
                </div>

                {/* 3 Core KPI Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-border bg-background/50 p-4">
                    <p className="text-xs font-medium text-muted-foreground">Total Revenue</p>
                    <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-foreground-strong tabular-nums">
                      {formatCurrency(HERO_METRICS.totalRevenue)}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Sum(quantity × unit_price)
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-background/50 p-4">
                    <p className="text-xs font-medium text-muted-foreground">Distinct Orders</p>
                    <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-foreground-strong tabular-nums">
                      {formatNumber(HERO_METRICS.orderCount)}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {formatNumber(HERO_METRICS.totalUnits)} total units sold
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-background/50 p-4">
                    <p className="text-xs font-medium text-muted-foreground">Average Order Value</p>
                    <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-foreground-strong tabular-nums">
                      {formatCurrency(HERO_METRICS.averageOrderValue)}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Revenue ÷ distinct orders
                    </p>
                  </div>
                </div>

                {/* Charts + Insight + Forecast Preview */}
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
                  {/* Revenue Trend + Forecast Preview */}
                  <div className="rounded-xl border border-border bg-surface p-4 md:col-span-7">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-foreground-strong">
                          Monthly Revenue Trend &amp; Baseline Estimate
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          Solid blue: actual sample sales · Dashed olive: moving-average preview
                        </p>
                      </div>
                      <Activity className="h-4 w-4 text-primary" aria-hidden="true" />
                    </div>

                    <div className="mt-4">
                      <svg
                        viewBox="0 0 420 132"
                        className="h-32 w-full overflow-visible"
                        role="img"
                        aria-label="Sample monthly revenue line chart from July 2025 to February 2026 with a dashed baseline forecast preview"
                      >
                        <line
                          x1="20"
                          y1="20"
                          x2="400"
                          y2="20"
                          stroke="#E2E0D9"
                          strokeDasharray="3 3"
                        />
                        <line
                          x1="20"
                          y1="62"
                          x2="400"
                          y2="62"
                          stroke="#E2E0D9"
                          strokeDasharray="3 3"
                        />
                        <line x1="20" y1="104" x2="400" y2="104" stroke="#E2E0D9" />
                        {(() => {
                          const pts = HERO_METRICS.monthlySales;
                          const stepX = pts.length > 1 ? 300 / (pts.length - 1) : 150;
                          const coords = pts.map((p, idx) => {
                            const x = 24 + idx * stepX;
                            const y = 100 - (p.revenue / (maxMonthRevenue * 1.1)) * 78;
                            return { x, y, label: p.label, revenue: p.revenue };
                          });
                          const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
                          const last = coords[coords.length - 1];
                          const avgLast3 =
                            pts.slice(-3).reduce((acc, item) => acc + item.revenue, 0) / 3;
                          const forecastY = 100 - (avgLast3 / (maxMonthRevenue * 1.1)) * 78;

                          return (
                            <>
                              <polyline
                                fill="none"
                                stroke="#02066F"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                points={polyline}
                              />
                              <line
                                x1={last.x}
                                y1={last.y}
                                x2={394}
                                y2={forecastY}
                                stroke="#747D65"
                                strokeWidth="2.25"
                                strokeDasharray="5 4"
                              />
                              {coords.map((c) => (
                                <g key={c.label}>
                                  <circle
                                    cx={c.x}
                                    cy={c.y}
                                    r="3.5"
                                    fill="#02066F"
                                    stroke="#FFFFFF"
                                    strokeWidth="1.5"
                                  />
                                  <text
                                    x={c.x}
                                    y="122"
                                    textAnchor="middle"
                                    fontSize="9"
                                    fill="#62655F"
                                  >
                                    {c.label.split(' ')[0]}
                                  </text>
                                </g>
                              ))}
                              <circle
                                cx="394"
                                cy={forecastY}
                                r="3.5"
                                fill="#747D65"
                                stroke="#FFFFFF"
                                strokeWidth="1.5"
                              />
                              <text x="394" y="122" textAnchor="middle" fontSize="9" fill="#686F5C">
                                Est.
                              </text>
                            </>
                          );
                        })()}
                      </svg>
                    </div>
                  </div>

                  {/* Category Breakdown & Insight Panel */}
                  <div className="flex flex-col gap-3 md:col-span-5">
                    <div className="rounded-xl border border-border bg-surface p-4">
                      <p className="text-xs font-semibold text-foreground-strong">
                        Category Breakdown
                      </p>
                      <div className="mt-3 space-y-2.5">
                        {HERO_METRICS.categoryPerformance.map((cat) => (
                          <div key={cat.category} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-foreground">{cat.category}</span>
                              <span className="font-mono text-muted-foreground tabular-nums">
                                {formatCurrency(cat.revenue)} ({cat.sharePercent.toFixed(0)}%)
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-secondary">
                              <div
                                className="h-full rounded-full bg-primary"
                                style={{ width: `${Math.max(8, cat.sharePercent)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-primary/20 bg-primary-soft/65 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-hover">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Explainable Insight</span>
                        </span>
                        <span className="font-mono text-[11px] font-medium text-warning">
                          Review signal
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-foreground">
                        {HERO_METRICS.insights.find((i) => i.kind === 'anomaly')?.summary ??
                          HERO_METRICS.insights[0]?.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
