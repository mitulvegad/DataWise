import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Database,
  Download,
  FileSpreadsheet,
  FolderLock,
  LayoutDashboard,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { SectionHeading } from '@/components/ui/section-heading';

export function FeatureBento() {
  return (
    <section id="features" aria-labelledby="features-heading" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Platform Capabilities"
          title="Everything you need to turn data into"
          emphasis="business value."
          description="Six purpose-built interfaces designed around how small businesses actually store, clean, and read operational spreadsheets."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {/* Feature 1: Smart Data Upload and Column Mapping (3 cols) */}
          <Card className="flex flex-col justify-between p-6 md:col-span-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                </span>
                <Badge variant="neutral">CSV &amp; XLSX</Badge>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground-strong">
                Smart Data Upload &amp; Column Mapping
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Drop any sales or order spreadsheet and confirm column roles without renaming
                headers manually.
              </p>
            </div>

            {/* Product-specific UI mockup */}
            <div className="mt-5 rounded-xl border border-border bg-background p-3.5 text-xs">
              <div className="flex items-center justify-between rounded-lg border border-dashed border-primary/40 bg-primary-soft/45 px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-foreground-strong">wholesale_q1_orders.xlsx</p>
                    <p className="text-[11px] text-muted-foreground">44 rows · 8 columns · 18 KB</p>
                  </div>
                </div>
                <span className="rounded bg-surface px-2 py-0.5 font-mono text-[10px] text-success">
                  Validated
                </span>
              </div>
              <div className="mt-3 space-y-1.5">
                {[
                  { source: 'Order_Dt', role: 'date' },
                  { source: 'Unit_Cost_USD', role: 'unit_price' },
                  { source: 'Qty_Ordered', role: 'quantity' },
                ].map((map) => (
                  <div
                    key={map.source}
                    className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5"
                  >
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {map.source}
                    </span>
                    <span className="text-[11px] text-muted-foreground" aria-hidden="true">
                      →
                    </span>
                    <span className="rounded bg-primary-soft px-2 py-0.5 font-mono text-[11px] font-medium text-primary-hover">
                      {map.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Feature 2: Data Quality and Preparation (3 cols) */}
          <Card className="flex flex-col justify-between p-6 md:col-span-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sage-soft text-olive-deep">
                  <Database className="h-4 w-4" aria-hidden="true" />
                </span>
                <Badge variant="olive">Preview before apply</Badge>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground-strong">
                Data Quality &amp; Preparation
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Spot missing values, duplicates, and mixed formats up front. Approve cleaning on a
                processed copy while keeping original files intact.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-background p-3.5 text-xs">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg border border-border bg-surface p-2">
                  <span className="block font-mono text-base font-semibold text-warning">2</span>
                  <span className="text-[11px] text-muted-foreground">Missing cells</span>
                </div>
                <div className="rounded-lg border border-border bg-surface p-2">
                  <span className="block font-mono text-base font-semibold text-error">2</span>
                  <span className="text-[11px] text-muted-foreground">Duplicates</span>
                </div>
                <div className="rounded-lg border border-border bg-surface p-2">
                  <span className="block font-mono text-base font-semibold text-primary">2</span>
                  <span className="text-[11px] text-muted-foreground">Text numbers</span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground">
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  <span>Original upload preserved</span>
                </span>
                <span className="font-mono text-[11px] text-primary">4 rows flagged</span>
              </div>
            </div>
          </Card>

          {/* Feature 3: Interactive Dashboards — Largest Card (4 cols) */}
          <Card className="flex flex-col justify-between p-6 md:col-span-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-lg">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <Badge variant="primary">Core Workspace</Badge>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-foreground-strong">
                  Interactive Dashboards
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Explore revenue, order volume, average order value, and category performance from
                  one synchronized filter bar with transparent metric formulas.
                </p>
              </div>
            </div>

            {/* Miniature App Interface */}
            <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-border bg-background p-3.5 sm:grid-cols-12">
              <div className="space-y-1.5 border-b border-border pb-3 sm:col-span-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-3">
                <div className="rounded-md bg-primary-soft px-2 py-1.5 text-[11px] font-semibold text-primary-hover">
                  Overview
                </div>
                <div className="px-2 py-1 text-[11px] text-muted-foreground">Top Products</div>
                <div className="px-2 py-1 text-[11px] text-muted-foreground">Categories</div>
                <div className="px-2 py-1 text-[11px] text-muted-foreground">Saved Views</div>
              </div>
              <div className="space-y-3 sm:col-span-9">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-border bg-surface p-2.5">
                    <span className="text-[10px] text-muted-foreground">Revenue</span>
                    <p className="font-mono text-sm font-semibold text-foreground-strong">
                      $25,798
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-surface p-2.5">
                    <span className="text-[10px] text-muted-foreground">Orders</span>
                    <p className="font-mono text-sm font-semibold text-foreground-strong">40</p>
                  </div>
                  <div className="rounded-lg border border-border bg-surface p-2.5">
                    <span className="text-[10px] text-muted-foreground">Avg Order</span>
                    <p className="font-mono text-sm font-semibold text-foreground-strong">$645</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-border bg-surface p-2.5">
                    <span className="text-[10px] font-medium text-muted-foreground">
                      Revenue Trend
                    </span>
                    <svg viewBox="0 0 180 54" className="mt-1.5 h-12 w-full" aria-hidden="true">
                      <polyline
                        fill="none"
                        stroke="#02066F"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        points="8,42 36,36 64,30 92,26 120,18 148,14 172,19"
                      />
                    </svg>
                  </div>
                  <div className="rounded-lg border border-border bg-surface p-2.5">
                    <span className="text-[10px] font-medium text-muted-foreground">
                      Category Mix
                    </span>
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="w-16 truncate text-foreground">Beverages</span>
                        <div className="h-1.5 flex-1 rounded-full bg-surface-secondary">
                          <div className="h-full w-4/5 rounded-full bg-primary" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="w-16 truncate text-foreground">Packaging</span>
                        <div className="h-1.5 flex-1 rounded-full bg-surface-secondary">
                          <div className="h-full w-1/2 rounded-full bg-olive-dark" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="w-16 truncate text-foreground">Pantry</span>
                        <div className="h-1.5 flex-1 rounded-full bg-surface-secondary">
                          <div className="h-full w-2/5 rounded-full bg-olive" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Feature 4: Predictive Sales Forecasting (2 cols) */}
          <Card className="flex flex-col justify-between p-6 md:col-span-2">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sage-soft text-olive-deep">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </span>
                <Badge variant="olive">Baseline estimate</Badge>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground-strong">
                Predictive Sales Forecasting
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Compare historical revenue in dark royal blue against dashed olive estimates with
                holdout error metrics.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-background p-3.5">
              <svg viewBox="0 0 210 88" className="h-20 w-full" aria-hidden="true">
                <polygon points="132,36 168,26 202,20 202,48 168,44 132,36" fill="#EBEDE5" />
                <polyline
                  fill="none"
                  stroke="#02066F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  points="12,68 42,58 72,50 102,42 132,36"
                />
                <polyline
                  fill="none"
                  stroke="#747D65"
                  strokeWidth="2.4"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                  points="132,36 168,35 202,34"
                />
              </svg>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Solid: Actual</span>
                <span className="text-olive-deep">Dashed: Estimate ± MAE</span>
              </div>
            </div>
          </Card>

          {/* Feature 5: Explainable Insights and Anomaly Detection (3 cols) */}
          <Card className="flex flex-col justify-between p-6 md:col-span-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <Badge variant="warning">Review signal</Badge>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground-strong">
                Explainable Insights &amp; Anomaly Flags
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Every observation cites its period, metric, and formula. Unusual shifts are surfaced
                for human review—never exaggerated.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-background p-4 text-xs">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 font-semibold text-foreground-strong">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                  <span>Office Supplies dropped in Jan 2026</span>
                </div>
                <span className="font-mono text-xs font-semibold text-warning">-73%</span>
              </div>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Revenue reached $108 vs. a $405 category median. Basis: deviation from rolling
                median. Flagged for operational review, not proof of error.
              </p>
            </div>
          </Card>

          {/* Feature 6: Reports and Private Workspaces (3 cols) */}
          <Card className="flex flex-col justify-between p-6 md:col-span-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface-secondary text-foreground-strong">
                  <FolderLock className="h-4 w-4" aria-hidden="true" />
                </span>
                <Badge variant="neutral">Workspaces</Badge>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground-strong">
                Reports &amp; Private Workspaces
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Save dashboard layouts inside isolated organization workspaces and export summary
                reports with metric definitions intact.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-background p-3.5 text-xs">
              <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2">
                <span className="font-medium text-foreground-strong">
                  Workspace: Northwind Wholesale
                </span>
                <span className="text-[11px] text-muted-foreground">Owner scope</span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/25 bg-primary-soft px-2.5 py-1.5 font-medium text-primary-hover">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Export CSV (Live in Demo)</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1.5 text-muted-foreground">
                  <span>PDF Summary (MVP Backend)</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
