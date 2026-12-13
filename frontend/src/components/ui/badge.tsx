import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight',
  {
    variants: {
      variant: {
        neutral: 'border border-border bg-surface-secondary/70 text-foreground',
        primary: 'bg-primary-soft text-primary-hover border border-primary/15',
        olive: 'bg-sage-soft text-olive-deep border border-olive/35',
        success: 'bg-emerald-50 text-success border border-emerald-200',
        warning: 'bg-amber-50 text-warning border border-amber-200',
        danger: 'bg-red-50 text-error border border-red-200',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
