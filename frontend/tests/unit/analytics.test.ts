import { describe, expect, it } from 'vitest';
import { DEFAULT_CLEANING_OPTIONS, SAMPLE_RAW_ORDERS } from '@/data/sample-business-data';
import {
  calculateOverviewMetrics,
  filterCleanOrders,
  generateCsvReport,
} from '@/lib/analytics';
import { applyCleaning, profileRawDataset } from '@/lib/data-validation';
import { computeMovingAverageForecast } from '@/lib/forecasting';

describe('DataWise data profiling and cleaning', () => {
  it('detects missing cells, duplicates, mixed numeric formats, and whitespace without mutating source', () => {
    const profile = profileRawDataset(SAMPLE_RAW_ORDERS);
    expect(profile.rowCount).toBe(44);
    expect(profile.columnCount).toBe(8);
    expect(profile.missingCells).toBe(2);
    expect(profile.missingRowsCount).toBe(2);
    expect(profile.duplicateRowsCount).toBe(2);
    expect(profile.invalidFormatCount).toBe(2);
    expect(profile.whitespaceIssueCount).toBe(4);
  });

  it('produces consistent cleaned row counts and preview diffs', () => {
    const { cleanRows, preview } = applyCleaning(SAMPLE_RAW_ORDERS, DEFAULT_CLEANING_OPTIONS);
    expect(preview.originalRows).toBe(44);
    expect(preview.duplicatesRemoved).toBe(2);
    expect(preview.incompleteRowsExcluded).toBe(2);
    expect(preview.whitespaceTrimmedCells).toBe(3);
    expect(preview.formattedNumbersParsed).toBe(2);
    expect(preview.resultingRows).toBe(40);
    expect(cleanRows).toHaveLength(40);
    expect(preview.skippedRowNumbers).toEqual([21, 30, 38, 44]);
  });

  it('does not silently replace missing quantities or dates with zero', () => {
    const { cleanRows } = applyCleaning(SAMPLE_RAW_ORDERS, {
      trimWhitespace: false,
      parseFormattedNumbers: false,
      removeExactDuplicates: false,
      excludeIncompleteRows: false,
    });
    expect(cleanRows.every((r) => r.quantity > 0 && r.orderDate.length === 10)).toBe(true);
  });
});

describe('DataWise business metrics and CSV export', () => {
  const { cleanRows } = applyCleaning(SAMPLE_RAW_ORDERS, DEFAULT_CLEANING_OPTIONS);

  it('computes exact revenue, order count, average order value, and category share', () => {
    const metrics = calculateOverviewMetrics(cleanRows, cleanRows);
    const expectedRevenue = cleanRows.reduce((sum, r) => sum + r.quantity * r.unitPrice, 0);
    expect(metrics.totalRevenue).toBeCloseTo(expectedRevenue, 2);
    expect(metrics.orderCount).toBe(40);
    expect(metrics.averageOrderValue).toBeCloseTo(expectedRevenue / 40, 2);

    const shareSum = metrics.categoryPerformance.reduce((sum, c) => sum + c.sharePercent, 0);
    expect(shareSum).toBeCloseTo(100, 1);
  });

  it('filters metrics consistently by month and category', () => {
    const filtered = filterCleanOrders(cleanRows, { month: '2026-01', category: 'Office Supplies' });
    expect(filtered).toHaveLength(1);
    const metrics = calculateOverviewMetrics(filtered, cleanRows);
    expect(metrics.totalRevenue).toBe(108);
    expect(metrics.orderCount).toBe(1);
    expect(metrics.averageOrderValue).toBe(108);
  });

  it('generates a valid CSV export containing header metadata and rows', () => {
    const metrics = calculateOverviewMetrics(cleanRows, cleanRows);
    const csv = generateCsvReport(cleanRows, metrics, { month: 'all', category: 'all' });
    expect(csv).toContain('DataWise Sample Business Report');
    expect(csv).toContain('ORD-1001,2025-07-04,Arabica Roast 1kg,Beverages');
  });
});

describe('DataWise baseline forecasting', () => {
  const { cleanRows } = applyCleaning(SAMPLE_RAW_ORDERS, DEFAULT_CLEANING_OPTIONS);
  const metrics = calculateOverviewMetrics(cleanRows, cleanRows);

  it('computes 3-month moving average forecast with chronological holdout MAE and MAPE', () => {
    const result = computeMovingAverageForecast(metrics.monthlySales, 3, 3);
    expect(result.eligible).toBe(true);
    expect(result.evaluation).not.toBeNull();
    expect(result.evaluation?.holdoutMonths).toBe(2);
    expect(result.evaluation?.mae).toBeGreaterThan(0);
    expect(result.evaluation?.mapePercent).toBeGreaterThan(0);
    expect(result.points.filter((p) => p.isForecast)).toHaveLength(3);
  });

  it('rejects forecast gracefully when fewer than 5 monthly points exist', () => {
    const singleMonth = metrics.monthlySales.slice(0, 2);
    const result = computeMovingAverageForecast(singleMonth, 3, 3);
    expect(result.eligible).toBe(false);
    expect(result.reasonIfIneligible).toBeTruthy();
  });
});
