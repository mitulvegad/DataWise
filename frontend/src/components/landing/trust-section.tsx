import { ShieldCheck } from 'lucide-react';
import { TRUST_PILLARS } from '@/content/solutions';
import { Testimonials } from '@/components/landing/testimonials';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { SectionHeading } from '@/components/ui/section-heading';

export function TrustSection() {
  return (
    <section id="trust" aria-labelledby="trust-heading" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Trust & Transparency"
          title="Honest analytics built on"
          emphasis="verifiable rules."
          description="Clear data ownership, transparent preparation steps, and statistical caveats—without inflated compliance badges or black-box claims."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TRUST_PILLARS.map((pillar) => (
            <Card key={pillar.title} className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sage-soft text-olive-deep">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <Badge variant="olive">{pillar.implementationNote}</Badge>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground-strong">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Reusable Testimonial / Early Access Block */}
        <Testimonials items={[]} />
      </div>
    </section>
  );
}
