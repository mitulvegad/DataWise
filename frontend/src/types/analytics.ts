export type ColumnRole =
  'order_id' | 'date' | 'product' | 'category' | 'quantity' | 'unit_price' | 'customer' | 'region';

export interface RawOrderRow {
  rowNumber: number;
  orderId: string;
  orderDate: string;
  product: string;
  category: string;
  quantity: number | string | null;
  unitPrice: number | string | null;
  customer: string;
  region: string;
}

export interface CleanOrderRow {
  orderId: string;
  orderDate: string;
  monthKey: string;
  product: string;
  category: string;
  quantity: number;
  unitPrice: number;
  revenue: number;
  customer: string;
  region: string;
}

export interface ColumnProfile {
  columnName: string;
  mappedRole: ColumnRole;
  inferredType: 'string' | 'number' | 'date' | 'mixed';
  missingCount: number;
  uniqueCount: number;
  sampleValues: string[];
}

export interface DataQualityProfile {
  rowCount: number;
  columnCount: number;
  missingCells: number;
  missingRowsCount: number;
  duplicateRowsCount: number;
  invalidFormatCount: number;
  whitespaceIssueCount: number;
  columns: ColumnProfile[];
}

export interface CleaningOptions {
  trimWhitespace: boolean;
  parseFormattedNumbers: boolean;
  removeExactDuplicates: boolean;
  excludeIncompleteRows: boolean;
}

export interface CleaningPreview {
  originalRows: number;
  resultingRows: number;
  whitespaceTrimmedCells: number;
  formattedNumbersParsed: number;
  duplicatesRemoved: number;
  incompleteRowsExcluded: number;
  skippedRowNumbers: number[];
}

export interface MonthlySalesPoint {
  monthKey: string;
  label: string;
  revenue: number;
  orders: number;
  units: number;
}

export interface CategoryPerformance {
  category: string;
  revenue: number;
  sharePercent: number;
  orders: number;
}

export interface ProductPerformance {
  product: string;
  category: string;
  revenue: number;
  units: number;
  orders: number;
}

export interface InsightItem {
  id: string;
  kind: 'growth' | 'concentration' | 'anomaly' | 'quality';
  title: string;
  summary: string;
  metricValue: string;
  period: string;
  basis: string;
  caveat: string;
}

export interface OverviewMetrics {
  totalRevenue: number;
  orderCount: number;
  averageOrderValue: number;
  totalUnits: number;
  monthlySales: MonthlySalesPoint[];
  categoryPerformance: CategoryPerformance[];
  topProducts: ProductPerformance[];
  insights: InsightItem[];
}

export interface ForecastPoint {
  monthKey: string;
  label: string;
  actualRevenue: number | null;
  forecastRevenue: number | null;
  lowerBound: number | null;
  upperBound: number | null;
  isForecast: boolean;
}

export interface ForecastEvaluation {
  holdoutMonths: number;
  mae: number;
  mapePercent: number | null;
  mapeNote: string;
}

export interface ForecastResult {
  eligible: boolean;
  reasonIfIneligible?: string;
  methodName: string;
  windowSize: number;
  horizonMonths: number;
  points: ForecastPoint[];
  evaluation: ForecastEvaluation | null;
  limitations: string[];
}

export type DemoTabId = 'overview' | 'quality' | 'forecast';

export interface DemoFilters {
  month: string;
  category: string;
}
