import { USE_CASES } from '@/content/solutions';
import { Card } from '@/components/ui/card';
import { SectionHeading } from '@/components/ui/section-heading';

export function BusinessSolutions() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="border-y border-border/70 bg-surface-secondary/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Use Cases"
          title="Built for"
          emphasis="real business needs."
          description="Practical clarity for everyday operational spreadsheets—whether you manage retail SKUs, wholesale orders, or weekly management reviews."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.id} className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary-hover">
                      {item.audience}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold leading-snug text-foreground-strong">
                    {item.headline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.outcome}
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-border bg-background/70 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.metricsLabel}
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-3">
                    {item.sampleMetrics.map((metric) => (
                      <div key={metric.label}>
                        <span className="block text-[11px] text-muted-foreground">
                          {metric.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-xs font-semibold text-foreground-strong">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
