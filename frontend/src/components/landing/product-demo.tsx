'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { BarChart3, RotateCcw, ShieldCheck, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, type TabOption } from '@/components/ui/tabs';
import { DEFAULT_CLEANING_OPTIONS, SAMPLE_RAW_ORDERS } from '@/data/sample-business-data';
import { calculateOverviewMetrics, filterCleanOrders, generateCsvReport } from '@/lib/analytics';
import { applyCleaning, profileRawDataset } from '@/lib/data-validation';
import { computeMovingAverageForecast } from '@/lib/forecasting';
import { trackEvent } from '@/lib/telemetry';
import type { CleaningOptions, DemoFilters, DemoTabId } from '@/types/analytics';

const DashboardOverview = dynamic(
  () => import('@/components/demo/dashboard-overview').then((m) => m.DashboardOverview),
  {
    loading: () => (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    ),
  },
);

const DataQualityView = dynamic(
  () => import('@/components/demo/data-quality').then((m) => m.DataQualityView),
  {
    loading: () => <Skeleton className="h-80 w-full" />,
  },
);

const ForecastView = dynamic(
  () => import('@/components/demo/forecast').then((m) => m.ForecastView),
  {
    loading: () => <Skeleton className="h-80 w-full" />,
  },
);

const DEMO_TABS: TabOption<DemoTabId>[] = [
  { id: 'overview', label: 'Overview', icon: <BarChart3 className="h-4 w-4" aria-hidden="true" /> },
  {
    id: 'quality',
    label: 'Data Quality',
    icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
  },
  {
    id: 'forecast',
    label: 'Forecast',
    icon: <TrendingUp className="h-4 w-4" aria-hidden="true" />,
  },
];

const RAW_PROFILE = profileRawDataset(SAMPLE_RAW_ORDERS);

export function ProductDemo() {
  const [activeTab, setActiveTab] = React.useState<DemoTabId>('overview');
  const [cleaningOptions, setCleaningOptions] = React.useState<CleaningOptions>({
    ...DEFAULT_CLEANING_OPTIONS,
  });
  const [filters, setFilters] = React.useState<DemoFilters>({
    month: 'all',
    category: 'all',
  });
  const [horizonMonths, setHorizonMonths] = React.useState<number>(3);
  const [exportMessage, setExportMessage] = React.useState<string | null>(null);

  const { cleanRows, preview } = React.useMemo(
    () => applyCleaning(SAMPLE_RAW_ORDERS, cleaningOptions),
    [cleaningOptions],
  );

  const availableMonths = React.useMemo(
    () => [...new Set(cleanRows.map((row) => row.monthKey))].sort(),
    [cleanRows],
  );

  const availableCategories = React.useMemo(
    () => [...new Set(cleanRows.map((row) => row.category))].sort(),
    [cleanRows],
  );

  const filteredRows = React.useMemo(
    () => filterCleanOrders(cleanRows, filters),
    [cleanRows, filters],
  );

  const metrics = React.useMemo(
    () => calculateOverviewMetrics(filteredRows, cleanRows),
    [filteredRows, cleanRows],
  );

  const forecast = React.useMemo(
    () => computeMovingAverageForecast(metrics.monthlySales, horizonMonths, 3),
    [metrics.monthlySales, horizonMonths],
  );

  const handleTabChange = (nextTab: DemoTabId) => {
    setActiveTab(nextTab);
    trackEvent('demo_tab_changed', { tab: nextTab });
  };

  const handleFilterChange = (nextFilters: DemoFilters) => {
    setFilters(nextFilters);
    trackEvent('demo_filter_changed', {
      month: nextFilters.month,
      category: nextFilters.category,
    });
  };

  const handleResetDemo = () => {
    setCleaningOptions({ ...DEFAULT_CLEANING_OPTIONS });
    setFilters({ month: 'all', category: 'all' });
    setHorizonMonths(3);
    setActiveTab('overview');
    setExportMessage(null);
  };

  const handleExportCsv = () => {
    const csvContent = generateCsvReport(filteredRows, metrics, filters);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `datawise-sample-report-${filters.month}-${filters.category.toLowerCase().replace(/\s+/g, '-')}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    setExportMessage(`Exported ${filteredRows.length} validated rows to CSV.`);
    trackEvent('report_exported', { format: 'csv', rows: filteredRows.length });
  };

  return (
    <section id="live-demo" aria-labelledby="demo-heading" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Interactive Product Demo"
          title="See DataWise"
          emphasis="in action."
          description="Explore a real synthetic retail & wholesale order dataset directly in your browser. Filter metrics, toggle data-cleaning rules, inspect holdout forecast errors, or download a CSV report."
        />

        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_20px_50px_-28px_rgba(20,21,19,0.16)]">
          {/* Demo Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-background/70 px-4 py-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <Tabs
                options={DEMO_TABS}
                value={activeTab}
                onChange={handleTabChange}
                ariaLabel="Interactive demo views"
              />
              <Badge variant="olive">Demonstration Sample Data</Badge>
            </div>

            <Button variant="ghost" size="sm" onClick={handleResetDemo}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset demo</span>
            </Button>
          </div>

          {exportMessage ? (
            <div
              role="status"
              className="border-b border-border bg-primary-soft/60 px-6 py-2.5 text-xs font-medium text-primary-hover"
            >
              {exportMessage}
            </div>
          ) : null}

          {/* Tab Panels */}
          <div className="p-4 sm:p-6 lg:p-8">
            <div role="tabpanel" id={`tabpanel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
              {activeTab === 'overview' ? (
                <DashboardOverview
                  metrics={metrics}
                  filters={filters}
                  availableMonths={availableMonths}
                  availableCategories={availableCategories}
                  onFilterChange={handleFilterChange}
                  onResetFilters={() => handleFilterChange({ month: 'all', category: 'all' })}
                  onExportCsv={handleExportCsv}
                />
              ) : null}

              {activeTab === 'quality' ? (
                <DataQualityView
                  profile={RAW_PROFILE}
                  options={cleaningOptions}
                  preview={preview}
                  rawRows={SAMPLE_RAW_ORDERS}
                  cleanRows={cleanRows}
                  onOptionsChange={setCleaningOptions}
                />
              ) : null}

              {activeTab === 'forecast' ? (
                <ForecastView
                  forecast={forecast}
                  horizonMonths={horizonMonths}
                  onHorizonChange={setHorizonMonths}
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
