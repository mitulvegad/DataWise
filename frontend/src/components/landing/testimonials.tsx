'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { submitEarlyAccessRequest } from '@/lib/api-client';
import { trackEvent } from '@/lib/telemetry';
import type { TestimonialItem } from '@/types/landing';

interface TestimonialsProps {
  items?: readonly TestimonialItem[];
}

export function Testimonials({ items = [] }: TestimonialsProps) {
  const [email, setEmail] = React.useState('');
  const [companyType, setCompanyType] = React.useState('Retail / E-commerce');
  const [consentAccepted, setConsentAccepted] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid work or personal email address.');
      return;
    }
    if (!consentAccepted) {
      setErrorMessage('Please acknowledge the data handling note before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEarlyAccessRequest({
        email: trimmedEmail,
        companyType,
        consentAccepted,
      });
      setStatusMessage(result.message);
      setEmail('');
      trackEvent('signup_completed', { mode: result.status, companyType });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to submit request right now.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length > 0) {
    return (
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Card key={`${item.name}-${item.company}`} className="flex flex-col justify-between p-6">
            <blockquote className="text-sm leading-relaxed text-foreground">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
            <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
              {item.photoSrc ? (
                <Image
                  src={item.photoSrc}
                  alt={`${item.name}, ${item.role} at ${item.company}`}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
              ) : null}
              <div className="text-xs">
                <p className="font-semibold text-foreground-strong">{item.name}</p>
                <p className="text-muted-foreground">
                  {item.role}, {item.company}
                </p>
                {item.verifiedOutcome ? (
                  <p className="mt-0.5 font-mono text-[11px] text-primary">
                    {item.verifiedOutcome}
                  </p>
                ) : null}
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div
      id="early-access"
      className="mt-12 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <Badge variant="primary">Early Access</Badge>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground-strong sm:text-3xl">
            Help us build better business intelligence.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore DataWise and share feedback that helps us improve analytics for everyday
            businesses. We publish zero fabricated customer quotes—instead, we invite real small
            business teams to help shape the MVP.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 lg:col-span-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="early-access-email"
                className="block text-xs font-medium text-foreground-strong"
              >
                Email address
              </label>
              <input
                id="early-access-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div>
              <label
                htmlFor="early-access-company-type"
                className="block text-xs font-medium text-foreground-strong"
              >
                Business type
              </label>
              <select
                id="early-access-company-type"
                name="companyType"
                value={companyType}
                onChange={(e) => setCompanyType(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground"
              >
                <option value="Retail / E-commerce">Retail / E-commerce</option>
                <option value="Wholesale / Distribution">Wholesale / Distribution</option>
                <option value="Operations / Analyst">Operations / Analyst</option>
                <option value="Other SMB">Other SMB</option>
              </select>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-primary"
            />
            <span>
              I understand this preview validates locally unless connected to a configured backend
              API. See{' '}
              <Link href="/privacy" className="font-medium text-primary underline">
                Privacy &amp; Data Handling
              </Link>
              .
            </span>
          </label>

          {errorMessage ? (
            <p role="alert" className="text-xs font-medium text-error">
              {errorMessage}
            </p>
          ) : null}

          {statusMessage ? (
            <div
              role="status"
              className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-success"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={submitting}
            onClick={() => trackEvent('early_access_clicked', { location: 'early_access_form' })}
            className="w-full sm:w-auto"
          >
            {submitting ? 'Validating...' : 'Join early access'}
          </Button>
        </form>
      </div>
    </div>
  );
}
