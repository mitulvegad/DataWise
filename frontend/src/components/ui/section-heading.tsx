import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  emphasis?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  emphasis,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center'
          ? 'mx-auto max-w-3xl text-center items-center'
          : 'max-w-2xl text-left items-start',
        className,
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-[clamp(1.85rem,3.5vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-foreground-strong">
        {title}{' '}
        {emphasis ? (
          <span className="font-serif font-normal italic text-primary">{emphasis}</span>
        ) : null}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
