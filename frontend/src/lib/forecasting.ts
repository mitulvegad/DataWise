import { formatMonthLabel } from '@/lib/utils';
import type { ForecastPoint, ForecastResult, MonthlySalesPoint } from '@/types/analytics';

function incrementMonthKey(monthKey: string, offset: number): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const d = new Date(Date.UTC(year, month - 1 + offset, 1));
  const nextYear = d.getUTCFullYear();
  const nextMonth = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${nextYear}-${nextMonth}`;
}

/**
 * Computes a transparent trailing moving-average baseline forecast with a
 * chronological holdout evaluation (MAE and MAPE) and explicit uncertainty bounds.
 */
export function computeMovingAverageForecast(
  monthlySales: readonly MonthlySalesPoint[],
  horizonMonths: number,
  windowSize = 3,
): ForecastResult {
  const safeHorizon = Math.max(1, Math.min(6, Math.floor(horizonMonths)));

  if (monthlySales.length < windowSize + 2) {
    return {
      eligible: false,
      reasonIfIneligible: `At least ${windowSize + 2} monthly periods are required to run a ${windowSize}-month moving average with chronological holdout evaluation (currently ${monthlySales.length} available).`,
      methodName: `${windowSize}-Month Moving Average Baseline`,
      windowSize,
      horizonMonths: safeHorizon,
      points: [],
      evaluation: null,
      limitations: [
        'Insufficient monthly history in the current filter selection. Select "All categories" or "All months" to evaluate the baseline.',
      ],
    };
  }

  const ordered = [...monthlySales].sort((a, b) => a.monthKey.localeCompare(b.monthKey));
  const holdoutCount = Math.min(3, Math.max(2, Math.floor(ordered.length / 3)));
  const holdoutStartIndex = ordered.length - holdoutCount;

  const absErrors: number[] = [];
  const pctErrors: number[] = [];
  let nearZeroActuals = false;

  const points: ForecastPoint[] = ordered.map((pt, idx) => {
    let inSampleForecast: number | null = null;
    if (idx >= windowSize) {
      const slice = ordered.slice(idx - windowSize, idx);
      const avg = slice.reduce((sum, item) => sum + item.revenue, 0) / windowSize;
      inSampleForecast = Math.round(avg * 100) / 100;

      if (idx >= holdoutStartIndex) {
        const absErr = Math.abs(pt.revenue - inSampleForecast);
        absErrors.push(absErr);
        if (Math.abs(pt.revenue) < 1) {
          nearZeroActuals = true;
        } else {
          pctErrors.push((absErr / Math.abs(pt.revenue)) * 100);
        }
      }
    }

    return {
      monthKey: pt.monthKey,
      label: pt.label,
      actualRevenue: pt.revenue,
      forecastRevenue: idx >= holdoutStartIndex ? inSampleForecast : null,
      lowerBound: null,
      upperBound: null,
      isForecast: false,
    };
  });

  const mae =
    absErrors.length > 0
      ? Math.round((absErrors.reduce((s, v) => s + v, 0) / absErrors.length) * 100) / 100
      : 0;
  const mapePercent =
    !nearZeroActuals && pctErrors.length > 0
      ? Math.round((pctErrors.reduce((s, v) => s + v, 0) / pctErrors.length) * 10) / 10
      : null;

  // Iterative moving-average rollout for future horizon months
  const rollingValues = ordered.map((pt) => pt.revenue);
  const lastMonthKey = ordered[ordered.length - 1].monthKey;

  for (let step = 1; step <= safeHorizon; step += 1) {
    const windowSlice = rollingValues.slice(-windowSize);
    const nextEstimate =
      Math.round((windowSlice.reduce((s, v) => s + v, 0) / windowSlice.length) * 100) / 100;
    rollingValues.push(nextEstimate);

    const nextKey = incrementMonthKey(lastMonthKey, step);
    const bandWidth = mae * Math.sqrt(step);
    const lowerBound = Math.max(0, Math.round((nextEstimate - bandWidth) * 100) / 100);
    const upperBound = Math.round((nextEstimate + bandWidth) * 100) / 100;

    points.push({
      monthKey: nextKey,
      label: formatMonthLabel(nextKey),
      actualRevenue: null,
      forecastRevenue: nextEstimate,
      lowerBound,
      upperBound,
      isForecast: true,
    });
  }

  return {
    eligible: true,
    methodName: `${windowSize}-Month Moving Average Baseline`,
    windowSize,
    horizonMonths: safeHorizon,
    points,
    evaluation: {
      holdoutMonths: absErrors.length,
      mae,
      mapePercent,
      mapeNote: nearZeroActuals
        ? 'MAPE omitted because one or more holdout periods were near zero.'
        : 'Evaluated on chronological holdout periods without future data leakage.',
    },
    limitations: [
      'Forecasts are statistical estimates based on trailing historical averages, not guaranteed future revenue.',
      'A simple moving average does not capture abrupt promotions, seasonal spikes, or external supply disruptions.',
      'Uncertainty range (±MAE × √horizon) widens as the forecast horizon extends.',
    ],
  };
}
