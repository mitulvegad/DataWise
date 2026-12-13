import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Lock, Sparkles } from 'lucide-react';
import { DataWiseLogo } from '@/components/landing/navbar';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Workspace Sign-In',
  description:
    'Workspace authentication overview for DataWise. Explore the interactive sample dataset without creating an account.',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-lg">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to DataWise</span>
        </Link>

        <div className="mt-8 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <DataWiseLogo />
            <Badge variant="olive">Early Access Preview</Badge>
          </div>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground-strong">
            Private Workspace Authentication
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            DataWise&apos;s workspace login and organization-scoped dataset isolation are powered by
            the FastAPI + PostgreSQL backend service, which is decoupled from this public landing
            application.
          </p>

          <div className="mt-6 rounded-xl border border-border bg-background p-4">
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-muted-foreground">
                <p className="font-semibold text-foreground-strong">No fake login wall</p>
                <p className="mt-1">
                  Instead of presenting a non-functional credential form, you can explore the full
                  interactive sample dataset immediately or request early access for workspace
                  onboarding.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#live-demo"
              className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'flex-1')}
            >
              <span>Explore live demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#early-access"
              className={cn(buttonVariants({ variant: 'secondary', size: 'md' }), 'flex-1')}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Join early access</span>
            </Link>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            New to DataWise?{' '}
            <Link href="/register" className="font-medium text-primary hover:underline">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
