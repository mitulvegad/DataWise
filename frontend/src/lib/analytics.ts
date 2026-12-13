import { formatCurrency, formatMonthLabel } from '@/lib/utils';
import type {
  CategoryPerformance,
  CleanOrderRow,
  DemoFilters,
  InsightItem,
  MonthlySalesPoint,
  OverviewMetrics,
  ProductPerformance,
} from '@/types/analytics';

export function filterCleanOrders(
  rows: readonly CleanOrderRow[],
  filters: DemoFilters,
): CleanOrderRow[] {
  return rows.filter((row) => {
    const matchesMonth = filters.month === 'all' || row.monthKey === filters.month;
    const matchesCategory = filters.category === 'all' || row.category === filters.category;
    return matchesMonth && matchesCategory;
  });
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
  return sorted[mid];
}

export function generateDeterministicInsights(
  filteredRows: readonly CleanOrderRow[],
  monthlySales: readonly MonthlySalesPoint[],
  categoryPerformance: readonly CategoryPerformance[],
  totalRevenue: number,
  allRows: readonly CleanOrderRow[],
): InsightItem[] {
  const insights: InsightItem[] = [];

  if (monthlySales.length >= 2) {
    const latest = monthlySales[monthlySales.length - 1];
    const previous = monthlySales[monthlySales.length - 2];
    const delta = latest.revenue - previous.revenue;
    const pctChange = previous.revenue > 0 ? (delta / previous.revenue) * 100 : 0;
    const direction = delta >= 0 ? 'increased' : 'decreased';
    insights.push({
      id: 'period-change',
      kind: 'growth',
      title: `Month-over-month revenue ${direction}`,
      summary: `${latest.label} revenue reached ${formatCurrency(latest.revenue)} compared with ${formatCurrency(previous.revenue)} in ${previous.label}.`,
      metricValue: `${pctChange >= 0 ? '+' : ''}${pctChange.toFixed(1)}%`,
      period: `${previous.label} to ${latest.label}`,
      basis: 'Sum(quantity × unit_price) grouped by order month',
      caveat: 'Compares two consecutive months; excludes rows missing valid dates or quantities.',
    });
  }

  if (categoryPerformance.length > 0 && totalRevenue > 0) {
    const topCategory = categoryPerformance[0];
    insights.push({
      id: 'category-concentration',
      kind: 'concentration',
      title: `${topCategory.category} leads category revenue`,
      summary: `${topCategory.category} accounts for ${topCategory.sharePercent.toFixed(1)}% of filtered revenue (${formatCurrency(topCategory.revenue)} across ${topCategory.orders} orders).`,
      metricValue: `${topCategory.sharePercent.toFixed(1)}% share`,
      period: 'Selected filter window',
      basis: 'Category revenue ÷ total filtered revenue',
      caveat:
        'High concentration in one category increases sensitivity to supplier or demand shifts.',
    });
  }

  // Rule-based anomaly check on Office Supplies monthly revenue (or any category with >= 4 months)
  const officeRows = allRows.filter((r) => r.category === 'Office Supplies');
  const officeByMonth = new Map<string, number>();
  for (const r of officeRows) {
    officeByMonth.set(r.monthKey, (officeByMonth.get(r.monthKey) ?? 0) + r.revenue);
  }
  const officeEntries = [...officeByMonth.entries()].sort(([a], [b]) => a.localeCompare(b));
  if (officeEntries.length >= 4) {
    const revenues = officeEntries.map(([, val]) => val);
    const baselineMedian = median(revenues);
    const lowest = officeEntries.reduce((min, curr) => (curr[1] < min[1] ? curr : min));
    const deviationPct =
      baselineMedian > 0 ? ((lowest[1] - baselineMedian) / baselineMedian) * 100 : 0;
    if (deviationPct <= -40) {
      insights.push({
        id: 'office-anomaly',
        kind: 'anomaly',
        title: 'Unusual dip flagged in Office Supplies',
        summary: `${formatMonthLabel(lowest[0])} Office Supplies revenue fell to ${formatCurrency(lowest[1])}, ${Math.abs(deviationPct).toFixed(0)}% below the category median (${formatCurrency(baselineMedian)}).`,
        metricValue: `${deviationPct.toFixed(0)}% vs median`,
        period: formatMonthLabel(lowest[0]),
        basis: 'Deviation from category monthly median revenue',
        caveat:
          'An unusual pattern is a signal for operational review, not proof of error or fraud.',
      });
    }
  }

  if (insights.length === 0 && filteredRows.length > 0) {
    insights.push({
      id: 'single-slice',
      kind: 'quality',
      title: 'Single-period snapshot active',
      summary: `Showing ${filteredRows.length} validated line items totaling ${formatCurrency(totalRevenue)}. Select "All months" to compare trends and anomalies.`,
      metricValue: formatCurrency(totalRevenue),
      period: 'Current selection',
      basis: 'Sum(quantity × unit_price)',
      caveat: 'Multi-month comparison requires at least two months in view.',
    });
  }

  return insights;
}

export function calculateOverviewMetrics(
  filteredRows: readonly CleanOrderRow[],
  allRows: readonly CleanOrderRow[] = filteredRows,
): OverviewMetrics {
  const totalRevenue =
    Math.round(filteredRows.reduce((sum, row) => sum + row.revenue, 0) * 100) / 100;
  const distinctOrders = new Set(filteredRows.map((row) => row.orderId));
  const orderCount = distinctOrders.size;
  const averageOrderValue =
    orderCount > 0 ? Math.round((totalRevenue / orderCount) * 100) / 100 : 0;
  const totalUnits = filteredRows.reduce((sum, row) => sum + row.quantity, 0);

  const monthMap = new Map<string, { revenue: number; orderIds: Set<string>; units: number }>();
  for (const row of filteredRows) {
    const existing = monthMap.get(row.monthKey) ?? {
      revenue: 0,
      orderIds: new Set<string>(),
      units: 0,
    };
    existing.revenue += row.revenue;
    existing.orderIds.add(row.orderId);
    existing.units += row.quantity;
    monthMap.set(row.monthKey, existing);
  }

  const monthlySales: MonthlySalesPoint[] = [...monthMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, stats]) => ({
      monthKey,
      label: formatMonthLabel(monthKey),
      revenue: Math.round(stats.revenue * 100) / 100,
      orders: stats.orderIds.size,
      units: stats.units,
    }));

  const categoryMap = new Map<string, { revenue: number; orderIds: Set<string> }>();
  for (const row of filteredRows) {
    const existing = categoryMap.get(row.category) ?? {
      revenue: 0,
      orderIds: new Set<string>(),
    };
    existing.revenue += row.revenue;
    existing.orderIds.add(row.orderId);
    categoryMap.set(row.category, existing);
  }

  const categoryPerformance: CategoryPerformance[] = [...categoryMap.entries()]
    .map(([category, stats]) => ({
      category,
      revenue: Math.round(stats.revenue * 100) / 100,
      sharePercent: totalRevenue > 0 ? (stats.revenue / totalRevenue) * 100 : 0,
      orders: stats.orderIds.size,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  const productMap = new Map<
    string,
    { category: string; revenue: number; units: number; orderIds: Set<string> }
  >();
  for (const row of filteredRows) {
    const existing = productMap.get(row.product) ?? {
      category: row.category,
      revenue: 0,
      units: 0,
      orderIds: new Set<string>(),
    };
    existing.revenue += row.revenue;
    existing.units += row.quantity;
    existing.orderIds.add(row.orderId);
    productMap.set(row.product, existing);
  }

  const topProducts: ProductPerformance[] = [...productMap.entries()]
    .map(([product, stats]) => ({
      product,
      category: stats.category,
      revenue: Math.round(stats.revenue * 100) / 100,
      units: stats.units,
      orders: stats.orderIds.size,
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const insights = generateDeterministicInsights(
    filteredRows,
    monthlySales,
    categoryPerformance,
    totalRevenue,
    allRows,
  );

  return {
    totalRevenue,
    orderCount,
    averageOrderValue,
    totalUnits,
    monthlySales,
    categoryPerformance,
    topProducts,
    insights,
  };
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function generateCsvReport(
  rows: readonly CleanOrderRow[],
  metrics: OverviewMetrics,
  filters: DemoFilters,
): string {
  const lines: string[] = [
    ['DataWise Sample Business Report', 'Generated from synthetic demonstration data']
      .map(escapeCsvCell)
      .join(','),
    ['Filter - Month', filters.month === 'all' ? 'All months' : filters.month]
      .map(escapeCsvCell)
      .join(','),
    ['Filter - Category', filters.category === 'all' ? 'All categories' : filters.category]
      .map(escapeCsvCell)
      .join(','),
    ['Metric - Total Revenue (Sum of quantity * unit_price)', metrics.totalRevenue.toFixed(2)]
      .map(escapeCsvCell)
      .join(','),
    ['Metric - Distinct Order Count', metrics.orderCount].map(escapeCsvCell).join(','),
    ['Metric - Average Order Value', metrics.averageOrderValue.toFixed(2)]
      .map(escapeCsvCell)
      .join(','),
    '',
    [
      'order_id',
      'order_date',
      'product',
      'category',
      'quantity',
      'unit_price',
      'revenue',
      'customer',
      'region',
    ]
      .map(escapeCsvCell)
      .join(','),
    ...rows.map((row) =>
      [
        row.orderId,
        row.orderDate,
        row.product,
        row.category,
        row.quantity,
        row.unitPrice.toFixed(2),
        row.revenue.toFixed(2),
        row.customer,
        row.region,
      ]
        .map(escapeCsvCell)
        .join(','),
    ),
  ];
  return lines.join('\r\n');
}
