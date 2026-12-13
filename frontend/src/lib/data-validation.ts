import type {
  CleaningOptions,
  CleaningPreview,
  CleanOrderRow,
  ColumnProfile,
  ColumnRole,
  DataQualityProfile,
  RawOrderRow,
} from '@/types/analytics';

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isMissingValue(value: unknown): boolean {
  return value === null || value === undefined || String(value).trim() === '';
}

function parseNumericValue(
  value: number | string | null | undefined,
  allowFormattedStrings: boolean,
): { num: number | null; wasFormattedString: boolean } {
  if (typeof value === 'number') {
    return { num: Number.isFinite(value) ? value : null, wasFormattedString: false };
  }
  if (value === null || value === undefined) {
    return { num: null, wasFormattedString: false };
  }
  const raw = String(value);
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { num: null, wasFormattedString: false };
  }
  if (!allowFormattedStrings) {
    const strictNum = Number(raw);
    return {
      num: raw === trimmed && Number.isFinite(strictNum) ? strictNum : null,
      wasFormattedString: false,
    };
  }
  const stripped = trimmed.replace(/[$,\s]/g, '');
  const parsed = Number(stripped);
  if (!Number.isFinite(parsed)) {
    return { num: null, wasFormattedString: false };
  }
  const hadFormatting = raw !== stripped || /[$]/.test(raw);
  return { num: parsed, wasFormattedString: hadFormatting };
}

function buildDuplicateSignature(row: RawOrderRow, trimStrings: boolean): string {
  const norm = (val: unknown) => {
    const str = val === null || val === undefined ? '' : String(val);
    return trimStrings ? str.trim() : str;
  };
  return [
    norm(row.orderId),
    norm(row.orderDate),
    norm(row.product),
    norm(row.category),
    norm(row.quantity),
    norm(row.unitPrice),
    norm(row.customer),
    norm(row.region),
  ].join('|');
}

const COLUMN_DESCRIPTORS: {
  key: keyof RawOrderRow;
  columnName: string;
  mappedRole: ColumnRole;
  expectedType: 'string' | 'number' | 'date';
}[] = [
  { key: 'orderId', columnName: 'order_id', mappedRole: 'order_id', expectedType: 'string' },
  { key: 'orderDate', columnName: 'order_date', mappedRole: 'date', expectedType: 'date' },
  { key: 'product', columnName: 'product', mappedRole: 'product', expectedType: 'string' },
  { key: 'category', columnName: 'category', mappedRole: 'category', expectedType: 'string' },
  { key: 'quantity', columnName: 'quantity', mappedRole: 'quantity', expectedType: 'number' },
  { key: 'unitPrice', columnName: 'unit_price', mappedRole: 'unit_price', expectedType: 'number' },
  { key: 'customer', columnName: 'customer', mappedRole: 'customer', expectedType: 'string' },
  { key: 'region', columnName: 'region', mappedRole: 'region', expectedType: 'string' },
];

export function profileRawDataset(rows: readonly RawOrderRow[]): DataQualityProfile {
  let missingCells = 0;
  let missingRowsCount = 0;
  let invalidFormatCount = 0;
  let whitespaceIssueCount = 0;

  const seenSignatures = new Set<string>();
  let duplicateRowsCount = 0;

  for (const row of rows) {
    let rowHasMissing = false;
    const sig = buildDuplicateSignature(row, false);
    if (seenSignatures.has(sig)) {
      duplicateRowsCount += 1;
    } else {
      seenSignatures.add(sig);
    }

    for (const desc of COLUMN_DESCRIPTORS) {
      const val = row[desc.key];
      if (isMissingValue(val)) {
        missingCells += 1;
        rowHasMissing = true;
        continue;
      }
      if (typeof val === 'string') {
        if (val !== val.trim()) {
          whitespaceIssueCount += 1;
        }
        if (desc.expectedType === 'number') {
          const strict = parseNumericValue(val, false);
          if (strict.num === null) {
            invalidFormatCount += 1;
          }
        } else if (desc.expectedType === 'date' && !ISO_DATE_RE.test(val.trim())) {
          invalidFormatCount += 1;
        }
      }
    }

    if (rowHasMissing) {
      missingRowsCount += 1;
    }
  }

  const columns: ColumnProfile[] = COLUMN_DESCRIPTORS.map((desc) => {
    const missingCount = rows.filter((row) => isMissingValue(row[desc.key])).length;
    const nonEmptyStrings = rows
      .map((row) => row[desc.key])
      .filter((val) => !isMissingValue(val))
      .map((val) => String(val).trim());

    const uniqueCount = new Set(nonEmptyStrings).size;
    let inferredType: ColumnProfile['inferredType'] = desc.expectedType;

    if (desc.expectedType === 'number') {
      const hasStringFormatted = rows.some((row) => {
        const val = row[desc.key];
        return typeof val === 'string' && val.trim() !== '';
      });
      if (hasStringFormatted) {
        inferredType = 'mixed';
      }
    }

    return {
      columnName: desc.columnName,
      mappedRole: desc.mappedRole,
      inferredType,
      missingCount,
      uniqueCount,
      sampleValues: nonEmptyStrings.slice(0, 3),
    };
  });

  return {
    rowCount: rows.length,
    columnCount: COLUMN_DESCRIPTORS.length,
    missingCells,
    missingRowsCount,
    duplicateRowsCount,
    invalidFormatCount,
    whitespaceIssueCount,
    columns,
  };
}

export function applyCleaning(
  rows: readonly RawOrderRow[],
  options: CleaningOptions,
): { cleanRows: CleanOrderRow[]; preview: CleaningPreview } {
  let whitespaceTrimmedCells = 0;
  let formattedNumbersParsed = 0;
  let duplicatesRemoved = 0;
  let incompleteRowsExcluded = 0;
  const skippedRowNumbers: number[] = [];

  const seenSignatures = new Set<string>();
  const cleanRows: CleanOrderRow[] = [];

  for (const row of rows) {
    const sig = buildDuplicateSignature(row, options.trimWhitespace);
    if (options.removeExactDuplicates && seenSignatures.has(sig)) {
      duplicatesRemoved += 1;
      skippedRowNumbers.push(row.rowNumber);
      continue;
    }
    seenSignatures.add(sig);

    const trimField = (val: string): string => {
      if (!options.trimWhitespace) {
        return val;
      }
      const trimmed = val.trim();
      if (trimmed !== val) {
        whitespaceTrimmedCells += 1;
      }
      return trimmed;
    };

    const orderId = trimField(row.orderId);
    const orderDate = trimField(row.orderDate);
    const product = trimField(row.product);
    const category = trimField(row.category);
    const customer = trimField(row.customer);
    const region = trimField(row.region);

    const qtyParsed = parseNumericValue(row.quantity, options.parseFormattedNumbers);
    const priceParsed = parseNumericValue(row.unitPrice, options.parseFormattedNumbers);

    if (qtyParsed.wasFormattedString) {
      formattedNumbersParsed += 1;
    }
    if (priceParsed.wasFormattedString) {
      formattedNumbersParsed += 1;
    }

    const hasValidDate = ISO_DATE_RE.test(orderDate);
    const hasValidQty = qtyParsed.num !== null && qtyParsed.num > 0;
    const hasValidPrice = priceParsed.num !== null && priceParsed.num >= 0;

    if (!hasValidDate || !hasValidQty || !hasValidPrice || !orderId || !product || !category) {
      if (options.excludeIncompleteRows) {
        incompleteRowsExcluded += 1;
        skippedRowNumbers.push(row.rowNumber);
        continue;
      }
      // Without exclusion, invalid numeric values are skipped from revenue aggregation to avoid silent zeroing
      incompleteRowsExcluded += 1;
      skippedRowNumbers.push(row.rowNumber);
      continue;
    }

    const quantity = qtyParsed.num as number;
    const unitPrice = priceParsed.num as number;
    const revenue = Math.round(quantity * unitPrice * 100) / 100;

    cleanRows.push({
      orderId,
      orderDate,
      monthKey: orderDate.slice(0, 7),
      product,
      category,
      quantity,
      unitPrice,
      revenue,
      customer,
      region,
    });
  }

  return {
    cleanRows,
    preview: {
      originalRows: rows.length,
      resultingRows: cleanRows.length,
      whitespaceTrimmedCells,
      formattedNumbersParsed,
      duplicatesRemoved,
      incompleteRowsExcluded,
      skippedRowNumbers,
    },
  };
}
