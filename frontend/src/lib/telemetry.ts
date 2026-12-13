export type AnalyticsEventName =
  | 'hero_cta_clicked'
  | 'demo_started'
  | 'demo_tab_changed'
  | 'demo_filter_changed'
  | 'demo_completed'
  | 'early_access_clicked'
  | 'signup_completed'
  | 'first_analysis_completed'
  | 'report_exported';

export interface AnalyticsEventRecord {
  name: AnalyticsEventName;
  timestamp: string;
  metadata?: Record<string, string | number | boolean>;
}

type TelemetryListener = (event: AnalyticsEventRecord) => void;

const listeners = new Set<TelemetryListener>();

export function subscribeTelemetry(listener: TelemetryListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Privacy-conscious client event emitter for genuine user interactions.
 * Does not transmit spreadsheet contents or use third-party tracking scripts.
 */
export function trackEvent(
  name: AnalyticsEventName,
  metadata?: Record<string, string | number | boolean>,
): void {
  const record: AnalyticsEventRecord = {
    name,
    timestamp: new Date().toISOString(),
    metadata,
  };

  for (const listener of listeners) {
    listener(record);
  }
}
