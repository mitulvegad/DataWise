'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  Layers,
  Menu,
  Play,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import { HEADER_NAV_GROUPS } from '@/config/navigation';
import { SITE_CONFIG } from '@/config/site';
import { buttonVariants } from '@/components/ui/button';
import { trackEvent } from '@/lib/telemetry';
import { cn } from '@/lib/utils';

const DROPDOWN_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'Platform Showcase': Layers,
  'Interactive Demo': Play,
  'How It Works': Workflow,
  'Trust & Data Handling': ShieldCheck,
};

export function DataWiseLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 rounded-lg shadow-[0_4px_14px_-2px_rgba(2,6,111,0.42)]"
      >
        <rect width="32" height="32" rx="8" fill="#02066F" />
        <rect x="7" y="18" width="4" height="7" rx="1.5" fill="#FFFFFF" />
        <rect x="14" y="13" width="4" height="12" rx="1.5" fill="#FFFFFF" />
        <rect x="21" y="7" width="4" height="18" rx="1.5" fill="#E9EBFA" />
        <path d="M9 14.5L16 9.5L23 5.5" stroke="#E9EBFA" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
      <span className="text-[17px] font-semibold tracking-[-0.025em] text-foreground-strong">
        {SITE_CONFIG.name}
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navRef = React.useRef<HTMLElement>(null);
  const mobileButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        if (mobileOpen) {
          setMobileOpen(false);
          mobileButtonRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileOpen]);

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 lg:px-8">
      <div
        className={cn(
          'mx-auto flex h-[62px] max-w-[1240px] items-center justify-between rounded-2xl border px-3.5 transition-all duration-200 sm:px-5',
          scrolled
            ? 'border-primary/15 bg-surface/92 shadow-[0_12px_34px_-14px_rgba(2,6,111,0.2)] backdrop-blur-md'
            : 'border-border/85 bg-surface/82 shadow-[0_6px_24px_-12px_rgba(2,6,111,0.12)] backdrop-blur-md',
        )}
      >
        <Link
          href="/#top"
          className="rounded-xl px-1 py-1 transition-opacity hover:opacity-90"
          aria-label="DataWise home"
        >
          <DataWiseLogo />
        </Link>

        {/* Center Segmented Navigation Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full border border-border/75 bg-background/80 p-1 lg:flex"
        >
          {HEADER_NAV_GROUPS.map((group) => {
            if (!group.items) {
              return (
                <Link
                  key={group.label}
                  href={group.href ?? '#'}
                  onClick={() => setOpenDropdown(null)}
                  className="whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium text-foreground transition-all hover:bg-surface hover:text-primary hover:shadow-xs xl:px-3.5 xl:text-sm"
                >
                  {group.label}
                </Link>
              );
            }

            const isOpen = openDropdown === group.label;
            const menuId = `nav-menu-${group.label.toLowerCase()}`;

            return (
              <div key={group.label} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                  className={cn(
                    'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-all cursor-pointer xl:px-3.5 xl:text-sm',
                    isOpen
                      ? 'bg-primary-soft text-primary-hover shadow-xs'
                      : 'text-foreground hover:bg-surface hover:text-primary hover:shadow-xs',
                  )}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      'h-3.5 w-3.5 transition-transform duration-150',
                      isOpen && 'rotate-180',
                    )}
                  />
                </button>

                {isOpen ? (
                  <div
                    id={menuId}
                    role="menu"
                    className="absolute left-0 top-full mt-3 w-80 rounded-2xl border border-border/90 bg-surface/95 p-2 shadow-[0_22px_48px_-16px_rgba(2,6,111,0.22)] backdrop-blur-lg"
                  >
                    {group.items.map((item) => {
                      const ItemIcon = DROPDOWN_ICONS[item.label] ?? Layers;
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-primary-soft/65"
                        >
                          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            <ItemIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="flex flex-col gap-0.5">
                            <span className="text-sm font-medium text-foreground-strong group-hover:text-primary">
                              {item.label}
                            </span>
                            {item.description ? (
                              <span className="text-xs leading-snug text-muted-foreground">
                                {item.description}
                              </span>
                            ) : null}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Right Action Cluster */}
        <div className="hidden items-center gap-1.5 lg:flex xl:gap-2">
          <Link
            href="/login"
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-background hover:text-primary xl:text-sm"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className={cn(
              buttonVariants({ variant: 'secondary', size: 'sm' }),
              'h-9 rounded-full border-border/90 bg-background/70 px-3.5 text-[13px] hover:border-primary/30 hover:bg-primary-soft/50 hover:text-primary xl:px-4 xl:text-sm',
            )}
          >
            Create account
          </Link>
          <Link
            href={SITE_CONFIG.primaryCta.href.replace('#', '/#')}
            onClick={() => trackEvent('hero_cta_clicked', { location: 'navbar' })}
            className={cn(
              buttonVariants({ variant: 'primary', size: 'sm' }),
              'h-9 rounded-full px-4 text-[13px] shadow-[0_6px_18px_-4px_rgba(2,6,111,0.45)] hover:shadow-[0_8px_22px_-4px_rgba(2,6,111,0.55)] xl:px-4.5 xl:text-sm',
            )}
          >
            <span>{SITE_CONFIG.primaryCta.label}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile / tablet menu toggle */}
        <button
          ref={mobileButtonRef}
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/80 text-foreground transition-colors hover:border-primary/30 hover:text-primary lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Floating Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="mx-auto mt-2 max-w-[1240px] rounded-2xl border border-border/90 bg-surface/95 p-4 shadow-[0_20px_44px_-16px_rgba(2,6,111,0.2)] backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {HEADER_NAV_GROUPS.map((group) =>
              group.items ? (
                <div key={group.label} className="py-1.5">
                  <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.label}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-xl px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary-soft/60 hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={group.label}
                  href={group.href ?? '#'}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary-soft/60 hover:text-primary"
                >
                  {group.label}
                </Link>
              ),
            )}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'md' }),
                  'w-full rounded-xl',
                )}
              >
                Log in
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'md' }),
                  'w-full rounded-xl',
                )}
              >
                Create account
              </Link>
            </div>
            <Link
              href={SITE_CONFIG.primaryCta.href.replace('#', '/#')}
              onClick={() => {
                setMobileOpen(false);
                trackEvent('hero_cta_clicked', { location: 'mobile_drawer' });
              }}
              className={cn(
                buttonVariants({ variant: 'primary', size: 'md' }),
                'w-full rounded-xl shadow-[0_6px_18px_-4px_rgba(2,6,111,0.4)]',
              )}
            >
              <span>{SITE_CONFIG.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
