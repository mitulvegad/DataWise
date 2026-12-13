'use client';

import { Download, RotateCcw, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CategoryBarChart, RevenueTrendChart } from '@/components/demo/chart-components';
import { formatCurrency, formatCurrencyPrecise, formatMonthLabel, formatNumber } from '@/lib/utils';
import type { DemoFilters, OverviewMetrics } from '@/types/analytics';

interface DashboardOverviewProps {
  metrics: OverviewMetrics;
  filters: DemoFilters;
  availableMonths: string[];
  availableCategories: string[];
  onFilterChange: (next: DemoFilters) => void;
  onResetFilters: () => void;
  onExportCsv: () => void;
}

export function DashboardOverview({
  metrics,
  filters,
  availableMonths,
  availableCategories,
  onFilterChange,
  onResetFilters,
  onExportCsv,
}: DashboardOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Filter Controls & Export */}
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-border bg-background/70 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="demo-month-filter"
              className="text-xs font-medium text-muted-foreground"
            >
              Order Month
            </label>
            <select
              id="demo-month-filter"
              value={filters.month}
              onChange={(e) => onFilterChange({ ...filters, month: e.target.value })}
              className="h-9 rounded-lg border border-border bg-surface px-3 text-sm text-foreground"
            >
              <option value="all">All months ({availableMonths.length})</option>
              {availableMonths.map((monthKey) => (
                <option key={monthKey} value={monthKey}>
                  {formatMonthLabel(monthKey)} ({monthKey})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="demo-category-filter"
              className="text-xs font-medium text-muted-foreground"
            >
              Product Category
            </label>
            <select
              id="demo-category-filter"
              value={filters.category}
              onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
              className="h-9 rounded-lg border border-border bg-surface px-3 text-sm text-foreground"
            >
              <option value="all">All categories ({availableCategories.length})</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {(filters.month !== 'all' || filters.category !== 'all') && (
            <Button variant="ghost" size="sm" onClick={onResetFilters}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear filters</span>
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={onExportCsv}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export CSV Report</span>
          </Button>
        </div>
      </div>

      {/* Synchronized KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Total Revenue
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-foreground-strong tabular-nums">
            {formatCurrency(metrics.totalRevenue)}
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Formula: Sum(quantity × unit_price)
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Order Count
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-foreground-strong tabular-nums">
            {formatNumber(metrics.orderCount)}
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Distinct order IDs ({formatNumber(metrics.totalUnits)} units)
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Average Order Value
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-foreground-strong tabular-nums">
            {formatCurrencyPrecise(metrics.averageOrderValue)}
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Formula: Total revenue ÷ distinct orders
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-7">
          <RevenueTrendChart data={metrics.monthlySales} />
        </div>
        <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground-strong">
            Category Performance
          </h3>
          <CategoryBarChart categories={metrics.categoryPerformance} />
        </div>
      </div>

      {/* Top Products + Explainable Insights */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-7">
          <h3 className="text-sm font-semibold text-foreground-strong">Top Products</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Ranked by aggregate revenue within the current filter selection
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-2.5 pr-4 font-medium">Product</th>
                  <th className="pb-2.5 pr-4 font-medium">Category</th>
                  <th className="pb-2.5 pr-4 text-right font-medium">Units</th>
                  <th className="pb-2.5 text-right font-medium">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {metrics.topProducts.map((item) => (
                  <tr key={item.product}>
                    <td className="py-2.5 pr-4 font-medium text-foreground-strong">
                      {item.product}
                    </td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{item.category}</td>
                    <td className="py-2.5 pr-4 text-right font-mono tabular-nums">
                      {formatNumber(item.units)}
                    </td>
                    <td className="py-2.5 text-right font-mono font-medium text-foreground-strong tabular-nums">
                      {formatCurrency(item.revenue)}
                    </td>
                  </tr>
                ))}
                {metrics.topProducts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-muted-foreground">
                      No products match the active filter combination.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground-strong">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Automated Insight Summary</span>
            </h3>
            <Badge variant="primary">Deterministic</Badge>
          </div>
          <div className="mt-4 space-y-3">
            {metrics.insights.map((insight) => (
              <div
                key={insight.id}
                className="rounded-lg border border-border bg-background/70 p-3.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-foreground-strong">{insight.title}</span>
                  <span className="font-mono font-semibold text-primary">
                    {insight.metricValue}
                  </span>
                </div>
                <p className="mt-1.5 leading-relaxed text-foreground">{insight.summary}</p>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  <strong className="font-medium text-foreground">Basis:</strong> {insight.basis}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  <strong className="font-medium text-foreground">Caveat:</strong> {insight.caveat}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
