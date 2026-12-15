import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '@/content/faq';
import { Accordion } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { cn } from '@/lib/utils';

const HOMEPAGE_FAQ_LIMIT = 6;

export function FaqSection() {
  const accordionEntries = FAQ_ITEMS.slice(0, HOMEPAGE_FAQ_LIMIT).map((item) => ({
    id: item.id,
    trigger: item.question,
    badge: (
      <Badge
        variant={
          item.statusTag === 'Implemented in demo'
            ? 'primary'
            : item.statusTag === 'MVP architecture'
              ? 'olive'
              : 'neutral'
        }
      >
        {item.statusTag}
      </Badge>
    ),
    content: item.answer,
  }));

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border/70 bg-surface-secondary/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions,"
          emphasis="clear answers."
          description="Each answer distinguishes what is running in the live browser demonstration today from our documented backend MVP architecture."
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion items={accordionEntries} />

          <div className="mt-6 flex justify-center">
            <Link href="/faq" className={cn(buttonVariants({ variant: 'secondary', size: 'md' }))}>
              <span>View all {FAQ_ITEMS.length} FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
