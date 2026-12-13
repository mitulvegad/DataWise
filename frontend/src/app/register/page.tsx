import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles, UserPlus } from 'lucide-react';
import { DataWiseLogo } from '@/components/landing/navbar';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Create Workspace Account',
  description:
    'Create an isolated DataWise workspace account or explore the live interactive sample dataset immediately without registration.',
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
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
            <Badge variant="primary">Early Access</Badge>
          </div>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground-strong">
            Create Your DataWise Account
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Account registration and private organization workspaces are backed by the FastAPI +
            PostgreSQL API (<code className="font-mono text-xs">/api/auth/register</code>), which is
            decoupled from this public landing frontend.
          </p>

          <div className="mt-6 rounded-xl border border-border bg-background p-4">
            <div className="flex items-start gap-3">
              <UserPlus className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-muted-foreground">
                <p className="font-semibold text-foreground-strong">
                  Explore first or join early access
                </p>
                <p className="mt-1">
                  You can inspect the full DataWise analytics, cleaning, and forecasting workflow
                  immediately in the live demo with zero signup, or leave your email in the Early
                  Access section to request workspace onboarding.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#early-access"
              className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'flex-1')}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Join early access</span>
            </Link>
            <Link
              href="/#live-demo"
              className={cn(buttonVariants({ variant: 'secondary', size: 'md' }), 'flex-1')}
            >
              <span>Explore live demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            Already have workspace access?{' '}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
