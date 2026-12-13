'use client';

import { AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ForecastChart } from '@/components/demo/chart-components';
import { formatCurrency } from '@/lib/utils';
import type { ForecastResult } from '@/types/analytics';

interface ForecastViewProps {
  forecast: ForecastResult;
  horizonMonths: number;
  onHorizonChange: (months: number) => void;
}

export function ForecastView({ forecast, horizonMonths, onHorizonChange }: ForecastViewProps) {
  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-background/70 p-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-foreground-strong">{forecast.methodName}</h3>
            <Badge variant="olive">Estimate only</Badge>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Evaluated on a chronological holdout window before projecting forward.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Forecast horizon:</span>
          {[1, 2, 3].map((months) => (
            <button
              key={months}
              type="button"
              onClick={() => onHorizonChange(months)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                horizonMonths === months
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-surface text-foreground hover:bg-surface-secondary/70'
              }`}
            >
              +{months} mo
            </button>
          ))}
        </div>
      </div>

      {!forecast.eligible ? (
        <div className="flex items-start gap-3 rounded-xl border border-warning/30 bg-amber-50/70 p-5 text-sm text-foreground">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
          <div>
            <p className="font-semibold text-foreground-strong">Forecast unavailable for slice</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {forecast.reasonIfIneligible}
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Holdout Evaluation Metrics */}
          {forecast.evaluation ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="text-xs text-muted-foreground">Holdout Window</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-foreground-strong">
                  {forecast.evaluation.holdoutMonths} months
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Last {forecast.evaluation.holdoutMonths} historical months held out
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="text-xs text-muted-foreground">Holdout MAE</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-foreground-strong">
                  {formatCurrency(forecast.evaluation.mae)}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Mean Absolute Error on holdout
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="text-xs text-muted-foreground">Holdout MAPE</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-foreground-strong">
                  {forecast.evaluation.mapePercent !== null
                    ? `${forecast.evaluation.mapePercent.toFixed(1)}%`
                    : 'N/A'}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {forecast.evaluation.mapeNote}
                </p>
              </div>
            </div>
          ) : null}

          {/* Chart */}
          <div className="rounded-xl border border-border bg-surface p-5">
            <ForecastChart points={forecast.points} />
          </div>

          {/* Forecast Table + Limitations */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-6">
              <h4 className="text-sm font-semibold text-foreground-strong">
                Projected Monthly Estimates
              </h4>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="pb-2 pr-3 font-medium">Month</th>
                      <th className="pb-2 pr-3 text-right font-medium">Baseline Estimate</th>
                      <th className="pb-2 text-right font-medium">Uncertainty Band</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70 font-mono">
                    {forecast.points
                      .filter((p) => p.isForecast)
                      .map((pt) => (
                        <tr key={pt.monthKey}>
                          <td className="py-2.5 pr-3 font-sans font-medium text-foreground-strong">
                            {pt.label}
                          </td>
                          <td className="py-2.5 pr-3 text-right font-semibold text-olive-deep">
                            {pt.forecastRevenue !== null ? formatCurrency(pt.forecastRevenue) : '—'}
                          </td>
                          <td className="py-2.5 text-right text-muted-foreground">
                            {pt.lowerBound !== null && pt.upperBound !== null
                              ? `${formatCurrency(pt.lowerBound)} – ${formatCurrency(pt.upperBound)}`
                              : '—'}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-sage-soft/55 p-5 lg:col-span-6">
              <h4 className="text-sm font-semibold text-foreground-strong">
                Method Assumptions &amp; Limitations
              </h4>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
                {forecast.limitations.map((lim) => (
                  <li key={lim} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-olive-dark" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
