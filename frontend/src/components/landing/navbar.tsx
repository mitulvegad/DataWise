'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { HEADER_NAV_GROUPS } from '@/config/navigation';
import { SITE_CONFIG } from '@/config/site';
import { buttonVariants } from '@/components/ui/button';
import { trackEvent } from '@/lib/telemetry';
import { cn } from '@/lib/utils';

export function DataWiseLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="#02066F" />
        <rect x="7" y="18" width="4" height="7" rx="1.5" fill="#FFFFFF" />
        <rect x="14" y="13" width="4" height="12" rx="1.5" fill="#FFFFFF" />
        <rect x="21" y="7" width="4" height="18" rx="1.5" fill="#E9EBFA" />
        <path d="M9 14.5L16 9.5L23 5.5" stroke="#E9EBFA" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
      <span className="text-lg font-semibold tracking-[-0.02em] text-foreground-strong">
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
    <header
      ref={navRef}
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-200',
        scrolled
          ? 'border-b border-border/80 bg-background/85 backdrop-blur-md'
          : 'border-b border-transparent bg-background/95',
      )}
    >
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <Link href="/#top" className="rounded-md py-1" aria-label="DataWise home">
          <DataWiseLogo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {HEADER_NAV_GROUPS.map((group) => {
            if (!group.items) {
              return (
                <Link
                  key={group.label}
                  href={group.href ?? '#'}
                  onClick={() => setOpenDropdown(null)}
                  className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-secondary/70 hover:text-foreground-strong xl:px-3.5"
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
                    'inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer xl:px-3.5',
                    isOpen
                      ? 'bg-primary-soft text-primary-hover'
                      : 'text-foreground hover:bg-surface-secondary/70 hover:text-foreground-strong',
                  )}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      'h-4 w-4 transition-transform duration-150',
                      isOpen && 'rotate-180',
                    )}
                  />
                </button>

                {isOpen ? (
                  <div
                    id={menuId}
                    role="menu"
                    className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-border bg-surface p-2 shadow-lg"
                  >
                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-primary-soft/60"
                      >
                        <span className="text-sm font-medium text-foreground-strong">
                          {item.label}
                        </span>
                        {item.description ? (
                          <span className="text-xs text-muted-foreground">{item.description}</span>
                        ) : null}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-2 lg:flex xl:gap-2.5">
          <Link
            href="/login"
            className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-secondary/70 xl:px-3"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className={cn(
              buttonVariants({ variant: 'secondary', size: 'md' }),
              'h-10 whitespace-nowrap px-3.5',
            )}
          >
            Create account
          </Link>
          <Link
            href={SITE_CONFIG.primaryCta.href.replace('#', '/#')}
            onClick={() => trackEvent('hero_cta_clicked', { location: 'navbar' })}
            className={cn(
              buttonVariants({ variant: 'primary', size: 'md' }),
              'h-10 whitespace-nowrap px-4',
            )}
          >
            {SITE_CONFIG.primaryCta.label}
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-foreground lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-surface px-4 pb-6 pt-4 shadow-md lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {HEADER_NAV_GROUPS.map((group) =>
              group.items ? (
                <div key={group.label} className="py-1.5">
                  <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.label}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-secondary/70"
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
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-secondary/70"
                >
                  {group.label}
                </Link>
              ),
            )}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className={cn(buttonVariants({ variant: 'secondary', size: 'md' }), 'w-full')}
            >
              Log in
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className={cn(buttonVariants({ variant: 'secondary', size: 'md' }), 'w-full')}
            >
              Create account
            </Link>
            <Link
              href={SITE_CONFIG.primaryCta.href.replace('#', '/#')}
              onClick={() => {
                setMobileOpen(false);
                trackEvent('hero_cta_clicked', { location: 'mobile_drawer' });
              }}
              className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'w-full')}
            >
              {SITE_CONFIG.primaryCta.label}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
