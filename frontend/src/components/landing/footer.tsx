import Link from 'next/link';
import { FOOTER_COLUMNS } from '@/config/navigation';
import { SITE_CONFIG } from '@/config/site';
import { DataWiseLogo } from '@/components/landing/navbar';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/#top" aria-label="DataWise home">
              <DataWiseLogo />
            </Link>
            <p className="mt-3 text-sm font-medium text-foreground-strong">{SITE_CONFIG.tagline}</p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
              AI-Powered Business Intelligence and Predictive Analytics Software built for everyday
              spreadsheets.
            </p>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground-strong">
                  {col.heading}
                </h2>
                <ul className="mt-3.5 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Developed by: Mitul Vegad &amp; Meet Chavada</p>
        </div>
      </div>
    </footer>
  );
}
