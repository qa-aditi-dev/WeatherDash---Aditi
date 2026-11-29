'use client';

import React, { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import { destinations } from '@/lib/tripData';
import EmptyState from '@/components/ui/EmptyState';
import DestinationCard from './DestinationCard';

const filters = ['All', 'Beach', 'City', 'Mountain', 'Culture'] as const;
type Filter = (typeof filters)[number];

export default function DestinationsExplorer() {
  const [active, setActive] = useState<Filter>('All');

  const visible = useMemo(
    () => (active === 'All' ? destinations : destinations.filter((d) => d.category === active)),
    [active]
  );

  return (
    <section id="destinations" className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 2xl:px-16">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Popular right now</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Destinations travelers are planning
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Starting prices are per person for 5 nights, including mid-range lodging and daily activities.
          </p>
        </div>
        <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Destination categories">
          {filters.map((f) => (
            <button
              key={`filter-${f}`}
              type="button"
              role="tab"
              aria-selected={active === f}
              onClick={() => setActive(f)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-150 active:scale-95 ${
                active === f
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:bg-muted'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="No destinations in this category yet"
            description="We add new places every month. Try another category to keep exploring."
          />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      )}
    </section>
  );
}