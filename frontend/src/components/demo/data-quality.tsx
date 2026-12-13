'use client';

import * as React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type {
  CleaningOptions,
  CleaningPreview,
  CleanOrderRow,
  DataQualityProfile,
  RawOrderRow,
} from '@/types/analytics';

interface DataQualityViewProps {
  profile: DataQualityProfile;
  options: CleaningOptions;
  preview: CleaningPreview;
  rawRows: readonly RawOrderRow[];
  cleanRows: readonly CleanOrderRow[];
  onOptionsChange: (next: CleaningOptions) => void;
}

export function DataQualityView({
  profile,
  options,
  preview,
  rawRows,
  cleanRows,
  onOptionsChange,
}: DataQualityViewProps) {
  const [showCleanView, setShowCleanView] = React.useState(true);

  const sampleRawPreview = rawRows.filter((r) => [6, 14, 21, 30, 35, 38, 44].includes(r.rowNumber));
  const sampleCleanPreview = cleanRows.filter((r) =>
    ['ORD-1006', 'ORD-1014', 'ORD-1020', 'ORD-1034', 'ORD-1042'].includes(r.orderId),
  );

  return (
    <div className="space-y-6">
      {/* Quality Profile Counters */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">Missing Cells</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-warning">
            {profile.missingCells}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Across {profile.missingRowsCount} raw rows
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">Duplicate Rows</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-error">
            {profile.duplicateRowsCount}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">Exact order-line matches</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">Mixed Numeric Formats</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-primary">
            {profile.invalidFormatCount}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">Currency symbols or padded text</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">Whitespace Padding</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-olive-deep">
            {profile.whitespaceIssueCount}
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">Leading/trailing spaces</p>
        </div>
      </div>

      {/* Interactive Cleaning Rules + Preview Summary */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground-strong">
              Controlled Cleaning Rules
            </h3>
            <Badge variant="olive">Immutable Original</Badge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Toggle rules below to preview how rows change before calculating Overview metrics.
          </p>

          <div className="mt-4 space-y-3">
            {[
              {
                key: 'trimWhitespace' as const,
                label: 'Trim leading & trailing whitespace',
                detail: 'Normalizes "  Beverages " and "  Pantry " without altering raw file.',
              },
              {
                key: 'parseFormattedNumbers' as const,
                label: 'Parse currency & padded numeric text',
                detail: 'Converts "$38.00" and " 27 " into validated numeric fields.',
              },
              {
                key: 'removeExactDuplicates' as const,
                label: 'Remove exact duplicate order rows',
                detail: 'Drops duplicate records (rows #21 and #44) after matching all columns.',
              },
              {
                key: 'excludeIncompleteRows' as const,
                label: 'Exclude rows missing required date or quantity',
                detail: 'Prevents silently replacing missing values with zero (rows #30 and #38).',
              },
            ].map((rule) => (
              <label
                key={rule.key}
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-background/60 p-3 transition-colors hover:bg-background"
              >
                <input
                  type="checkbox"
                  checked={options[rule.key]}
                  onChange={(e) => onOptionsChange({ ...options, [rule.key]: e.target.checked })}
                  className="mt-0.5 h-4 w-4 accent-primary"
                />
                <span className="text-xs">
                  <span className="block font-semibold text-foreground-strong">{rule.label}</span>
                  <span className="mt-0.5 block text-muted-foreground">{rule.detail}</span>
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Preview Before vs After Summary */}
        <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-6">
          <h3 className="text-sm font-semibold text-foreground-strong">
            Preview Before &amp; After Cleaning
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Exact impact of your selected cleaning rules on the 44 synthetic source rows:
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-border bg-background p-3">
              <span className="text-muted-foreground">Original Immutable Rows</span>
              <p className="mt-1 font-mono text-xl font-semibold text-foreground-strong">
                {preview.originalRows}
              </p>
            </div>
            <div className="rounded-lg border border-primary/25 bg-primary-soft/50 p-3">
              <span className="text-primary-hover">Validated Rows in Analysis</span>
              <p className="mt-1 font-mono text-xl font-semibold text-primary-hover">
                {preview.resultingRows}
              </p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-xs text-foreground">
            <li className="flex items-center justify-between border-b border-border/70 pb-1.5">
              <span>Cells whitespace-trimmed</span>
              <span className="font-mono font-semibold">{preview.whitespaceTrimmedCells}</span>
            </li>
            <li className="flex items-center justify-between border-b border-border/70 pb-1.5">
              <span>Formatted numbers normalized</span>
              <span className="font-mono font-semibold">{preview.formattedNumbersParsed}</span>
            </li>
            <li className="flex items-center justify-between border-b border-border/70 pb-1.5">
              <span>Exact duplicates excluded</span>
              <span className="font-mono font-semibold">{preview.duplicatesRemoved}</span>
            </li>
            <li className="flex items-center justify-between pb-1">
              <span>Incomplete / unparsed rows excluded</span>
              <span className="font-mono font-semibold">{preview.incompleteRowsExcluded}</span>
            </li>
          </ul>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-border bg-sage-soft/60 p-3 text-[11px] text-foreground">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive-deep" aria-hidden="true" />
            <span>
              Skipped source row numbers:{' '}
              <span className="font-mono font-medium">
                {preview.skippedRowNumbers.length > 0
                  ? preview.skippedRowNumbers.map((n) => `#${n}`).join(', ')
                  : 'None'}
              </span>
              . Original records remain untouched.
            </span>
          </div>
        </div>
      </div>

      {/* Column Mappings Table */}
      <div className="rounded-xl border border-border bg-surface p-5">
        <h3 className="text-sm font-semibold text-foreground-strong">
          Detected Schema &amp; Column Mappings
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="pb-2 pr-4 font-medium">Source Column</th>
                <th className="pb-2 pr-4 font-medium">Mapped Role</th>
                <th className="pb-2 pr-4 font-medium">Inferred Type</th>
                <th className="pb-2 pr-4 text-right font-medium">Missing</th>
                <th className="pb-2 pr-4 text-right font-medium">Unique</th>
                <th className="pb-2 font-medium">Sample Values</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {profile.columns.map((col) => (
                <tr key={col.columnName}>
                  <td className="py-2 pr-4 font-mono font-medium text-foreground-strong">
                    {col.columnName}
                  </td>
                  <td className="py-2 pr-4">
                    <span className="rounded bg-primary-soft px-2 py-0.5 font-mono text-[11px] text-primary-hover">
                      {col.mappedRole}
                    </span>
                  </td>
                  <td className="py-2 pr-4 text-muted-foreground">{col.inferredType}</td>
                  <td className="py-2 pr-4 text-right font-mono">
                    {col.missingCount > 0 ? (
                      <span className="font-semibold text-warning">{col.missingCount}</span>
                    ) : (
                      0
                    )}
                  </td>
                  <td className="py-2 pr-4 text-right font-mono">{col.uniqueCount}</td>
                  <td className="py-2 text-muted-foreground">{col.sampleValues.join(' · ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Before vs After Record Comparison */}
      <div className="rounded-xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-foreground-strong">
              Flagged Rows Inspection ({showCleanView ? 'After Cleaning' : 'Raw Source'})
            </h3>
            <p className="text-xs text-muted-foreground">
              Compare raw rows containing issues against the validated dataset.
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-border bg-background p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setShowCleanView(false)}
              className={`rounded-md px-3 py-1.5 font-medium cursor-pointer ${
                !showCleanView ? 'bg-primary text-white' : 'text-muted-foreground'
              }`}
            >
              Raw Source
            </button>
            <button
              type="button"
              onClick={() => setShowCleanView(true)}
              className={`rounded-md px-3 py-1.5 font-medium cursor-pointer ${
                showCleanView ? 'bg-primary text-white' : 'text-muted-foreground'
              }`}
            >
              Cleaned Result
            </button>
          </div>
        </div>

        <div className="mt-3 overflow-x-auto">
          {!showCleanView ? (
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">Row</th>
                  <th className="pb-2 pr-3 font-medium">Order ID</th>
                  <th className="pb-2 pr-3 font-medium">Date</th>
                  <th className="pb-2 pr-3 font-medium">Category</th>
                  <th className="pb-2 pr-3 font-medium">Qty</th>
                  <th className="pb-2 font-medium">Unit Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 font-mono">
                {sampleRawPreview.map((r) => (
                  <tr key={r.rowNumber}>
                    <td className="py-2 pr-3 text-muted-foreground">#{r.rowNumber}</td>
                    <td className="py-2 pr-3">{r.orderId}</td>
                    <td className="py-2 pr-3">
                      {r.orderDate || <span className="text-error">[missing]</span>}
                    </td>
                    <td className="py-2 pr-3">&quot;{r.category}&quot;</td>
                    <td className="py-2 pr-3">
                      {r.quantity === null ? (
                        <span className="text-error">[null]</span>
                      ) : (
                        `"${String(r.quantity)}"`
                      )}
                    </td>
                    <td className="py-2">&quot;{String(r.unitPrice)}&quot;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">Order ID</th>
                  <th className="pb-2 pr-3 font-medium">Date</th>
                  <th className="pb-2 pr-3 font-medium">Category</th>
                  <th className="pb-2 pr-3 font-medium">Qty</th>
                  <th className="pb-2 pr-3 font-medium">Unit Price</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 font-mono">
                {sampleCleanPreview.map((r) => (
                  <tr key={r.orderId}>
                    <td className="py-2 pr-3">{r.orderId}</td>
                    <td className="py-2 pr-3">{r.orderDate}</td>
                    <td className="py-2 pr-3">{r.category}</td>
                    <td className="py-2 pr-3">{r.quantity}</td>
                    <td className="py-2 pr-3">${r.unitPrice.toFixed(2)}</td>
                    <td className="py-2">
                      <span className="inline-flex items-center gap-1 font-sans text-success">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Valid
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
