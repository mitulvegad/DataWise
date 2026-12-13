'use client';

import * as React from 'react';
import { formatCurrency } from '@/lib/utils';
import type { CategoryPerformance, ForecastPoint, MonthlySalesPoint } from '@/types/analytics';

interface RevenueTrendChartProps {
  data: readonly MonthlySalesPoint[];
}

export function RevenueTrendChart({ data }: RevenueTrendChartProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-border bg-background text-sm text-muted-foreground">
        No monthly sales match the current filter selection.
      </div>
    );
  }

  const maxVal = Math.max(...data.map((d) => d.revenue), 1) * 1.15;
  const width = 560;
  const height = 210;
  const padL = 52;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const coords = data.map((point, idx) => {
    const x = data.length === 1 ? padL + plotW / 2 : padL + (idx / (data.length - 1)) * plotW;
    const y = padT + plotH - (point.revenue / maxVal) * plotH;
    return { ...point, x, y };
  });

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;
  const yTicks = [0, 0.5, 1].map((ratio) => ({
    value: Math.round(maxVal * ratio),
    y: padT + plotH - ratio * plotH,
  }));

  return (
    <div className="relative">
      <div className="mb-2 flex min-h-6 items-center justify-between text-xs text-muted-foreground">
        <span>Monthly Revenue (USD)</span>
        {activePoint ? (
          <span className="font-mono font-medium text-foreground-strong">
            {activePoint.label}: {formatCurrency(activePoint.revenue)} ({activePoint.orders} orders)
          </span>
        ) : (
          <span>Hover or focus points to inspect monthly values</span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-56 w-full overflow-visible"
        role="img"
        aria-label="Interactive monthly sales revenue trend chart"
      >
        {yTicks.map((tick) => (
          <g key={tick.y}>
            <line
              x1={padL}
              y1={tick.y}
              x2={width - padR}
              y2={tick.y}
              stroke="#E2E0D9"
              strokeDasharray={tick.value === 0 ? undefined : '3 3'}
            />
            <text
              x={padL - 8}
              y={tick.y + 3}
              textAnchor="end"
              fontSize="10"
              fill="#62655F"
              className="font-mono"
            >
              ${Math.round((tick.value / 1000) * 10) / 10}k
            </text>
          </g>
        ))}

        {coords.length > 1 ? (
          <polyline
            fill="none"
            stroke="#4169E1"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={coords.map((c) => `${c.x},${c.y}`).join(' ')}
          />
        ) : null}

        {coords.map((pt, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <g key={pt.monthKey}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : 4.2}
                fill={isHovered ? '#2448C5' : '#4169E1'}
                stroke="#FFFFFF"
                strokeWidth="2"
                tabIndex={0}
                role="button"
                aria-label={`${pt.label}: ${formatCurrency(pt.revenue)}, ${pt.orders} orders`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className="cursor-pointer outline-none"
              />
              <text x={pt.x} y={height - 10} textAnchor="middle" fontSize="10" fill="#62655F">
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface CategoryBarChartProps {
  categories: readonly CategoryPerformance[];
}

export function CategoryBarChart({ categories }: CategoryBarChartProps) {
  if (categories.length === 0) {
    return (
      <div className="flex h-44 items-center justify-center rounded-xl border border-dashed border-border bg-background text-sm text-muted-foreground">
        No category revenue in current selection.
      </div>
    );
  }

  return (
    <div className="space-y-3.5" role="list" aria-label="Category revenue breakdown">
      {categories.map((cat, idx) => (
        <div key={cat.category} role="listitem" className="space-y-1.5">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="font-medium text-foreground-strong">{cat.category}</span>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {formatCurrency(cat.revenue)} · {cat.sharePercent.toFixed(1)}%
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-secondary">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.max(6, cat.sharePercent)}%`,
                backgroundColor: idx === 0 ? '#4169E1' : idx === 1 ? '#2448C5' : '#747D65',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

interface ForecastChartProps {
  points: readonly ForecastPoint[];
}

export function ForecastChart({ points }: ForecastChartProps) {
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  if (points.length === 0) return null;

  const allValues = points.flatMap((p) =>
    [p.actualRevenue, p.forecastRevenue, p.upperBound].filter((v): v is number => v !== null),
  );
  const maxVal = Math.max(...allValues, 1) * 1.15;

  const width = 680;
  const height = 240;
  const padL = 56;
  const padR = 24;
  const padT = 20;
  const padB = 36;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const getX = (idx: number) =>
    points.length === 1 ? padL + plotW / 2 : padL + (idx / (points.length - 1)) * plotW;
  const getY = (val: number) => padT + plotH - (val / maxVal) * plotH;

  const actualCoords = points
    .map((p, idx) =>
      p.actualRevenue !== null ? { x: getX(idx), y: getY(p.actualRevenue), pt: p, idx } : null,
    )
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const forecastCoords = points
    .map((p, idx) =>
      p.forecastRevenue !== null ? { x: getX(idx), y: getY(p.forecastRevenue), pt: p, idx } : null,
    )
    .filter((v): v is NonNullable<typeof v> => v !== null);

  // Connect last actual to first future forecast seamlessly if needed
  const bandPoints = points
    .map((p, idx) =>
      p.isForecast && p.lowerBound !== null && p.upperBound !== null
        ? { x: getX(idx), yLow: getY(p.lowerBound), yHigh: getY(p.upperBound) }
        : null,
    )
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const lastActual = actualCoords[actualCoords.length - 1];
  const bandPolygon =
    bandPoints.length > 0 && lastActual
      ? [
          `${lastActual.x},${lastActual.y}`,
          ...bandPoints.map((b) => `${b.x},${b.yHigh}`),
          ...bandPoints
            .slice()
            .reverse()
            .map((b) => `${b.x},${b.yLow}`),
        ].join(' ')
      : '';

  const activePoint = activeIdx !== null ? points[activeIdx] : null;

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-foreground">
            <span className="inline-block h-0.5 w-4 bg-primary" />
            <span>Actual revenue</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-olive-deep">
            <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-olive-dark" />
            <span>Moving-average estimate</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span className="inline-block h-2.5 w-3 rounded-xs bg-sage-soft border border-olive/40" />
            <span>Uncertainty range</span>
          </span>
        </div>
        {activePoint ? (
          <span className="font-mono font-medium text-foreground-strong">
            {activePoint.label}:{' '}
            {activePoint.actualRevenue !== null
              ? `Actual ${formatCurrency(activePoint.actualRevenue)}`
              : ''}
            {activePoint.actualRevenue !== null && activePoint.forecastRevenue !== null
              ? ' · '
              : ''}
            {activePoint.forecastRevenue !== null
              ? `Est. ${formatCurrency(activePoint.forecastRevenue)}`
              : ''}
          </span>
        ) : null}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-60 w-full overflow-visible"
        role="img"
        aria-label="Historical revenue versus moving-average baseline forecast chart"
      >
        {[0, 0.5, 1].map((ratio) => {
          const val = Math.round(maxVal * ratio);
          const y = getY(val);
          return (
            <g key={ratio}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke="#E2E0D9"
                strokeDasharray={ratio === 0 ? undefined : '3 3'}
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                fontSize="10"
                fill="#62655F"
                className="font-mono"
              >
                ${Math.round((val / 1000) * 10) / 10}k
              </text>
            </g>
          );
        })}

        {bandPolygon ? <polygon points={bandPolygon} fill="#EBEDE5" opacity="0.85" /> : null}

        {actualCoords.length > 1 ? (
          <polyline
            fill="none"
            stroke="#4169E1"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={actualCoords.map((c) => `${c.x},${c.y}`).join(' ')}
          />
        ) : null}

        {forecastCoords.length > 1 ? (
          <polyline
            fill="none"
            stroke="#747D65"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={forecastCoords.map((c) => `${c.x},${c.y}`).join(' ')}
          />
        ) : null}

        {points.map((pt, idx) => {
          const x = getX(idx);
          return (
            <g key={pt.monthKey}>
              {pt.actualRevenue !== null ? (
                <circle
                  cx={x}
                  cy={getY(pt.actualRevenue)}
                  r="4"
                  fill="#4169E1"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                  onFocus={() => setActiveIdx(idx)}
                  onBlur={() => setActiveIdx(null)}
                  className="cursor-pointer outline-none"
                />
              ) : null}
              {pt.forecastRevenue !== null ? (
                <circle
                  cx={x}
                  cy={getY(pt.forecastRevenue)}
                  r="4"
                  fill="#747D65"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                  onFocus={() => setActiveIdx(idx)}
                  onBlur={() => setActiveIdx(null)}
                  className="cursor-pointer outline-none"
                />
              ) : null}
              <text
                x={x}
                y={height - 10}
                textAnchor="middle"
                fontSize="10"
                fill={pt.isForecast ? '#686F5C' : '#62655F'}
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
