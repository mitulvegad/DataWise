'use client';

import * as React from 'react';
import { Search } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '@/content/faq';
import { Accordion } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { FaqCategory } from '@/types/landing';

export function FaqDirectory() {
  const [selectedCategory, setSelectedCategory] = React.useState<'All' | FaqCategory>('All');
  const [query, setQuery] = React.useState('');

  const filteredItems = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedCategory, query]);

  const groupedSections = React.useMemo(() => {
    const categoriesToRender = selectedCategory === 'All' ? FAQ_CATEGORIES : [selectedCategory];
    return categoriesToRender
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Search + Category Filter Bar */}
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search CSV, forecasting, security..."
              className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-3.5 text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div
            role="group"
            aria-label="Filter FAQ by topic"
            className="flex flex-wrap items-center gap-2"
          >
            {(['All', ...FAQ_CATEGORIES] as const).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm',
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'border border-border bg-background text-foreground hover:bg-surface-secondary/70',
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Categorized Accordions */}
      {groupedSections.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-base font-semibold text-foreground-strong">
            No matching questions found
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing your search keyword or selecting &ldquo;All&rdquo; topics.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedSections.map((group) => (
            <section key={group.category} aria-labelledby={`faq-cat-${group.category}`}>
              <div className="mb-3 flex items-center justify-between">
                <h2
                  id={`faq-cat-${group.category}`}
                  className="text-xl font-semibold tracking-tight text-foreground-strong"
                >
                  {group.category}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  {group.items.length} {group.items.length === 1 ? 'question' : 'questions'}
                </span>
              </div>

              <Accordion
                items={group.items.map((item) => ({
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
                }))}
              />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
