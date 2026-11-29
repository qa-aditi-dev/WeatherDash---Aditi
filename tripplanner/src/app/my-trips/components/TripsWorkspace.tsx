'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Plus, Search, Luggage, SearchX } from 'lucide-react';
import { initialTrips, type Trip, type TripStatus } from '@/lib/tripData';
import EmptyState from '@/components/ui/EmptyState';
import TripStats from './TripStats';
import TripCard from './TripCard';
import EditTripModal from './EditTripModal';
import DeleteTripModal from './DeleteTripModal';

const tabs: ('All' | TripStatus)[] = ['All', 'Draft', 'Planned', 'Booked', 'Completed'];
type SortKey = 'soonest' | 'budget' | 'readiness';

export default function TripsWorkspace() {
  const [trips, setTrips] = useState<Trip[]>(initialTrips);
  const [tab, setTab] = useState<(typeof tabs)[number]>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('soonest');
  const [editing, setEditing] = useState<Trip | null>(null);
  const [deleting, setDeleting] = useState<Trip | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const base: Record<string, number> = { All: trips.length, Draft: 0, Planned: 0, Booked: 0, Completed: 0 };
    trips.forEach((t) => {
      base[t.status] += 1;
    });
    return base;
  }, [trips]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = trips.filter((t) => {
      const matchTab = tab === 'All' || t.status === tab;
      const matchQuery = !q || `${t.destination} ${t.country}`.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });
    return [...filtered].sort((a, b) => {
      if (sort === 'budget') return b.budget - a.budget;
      if (sort === 'readiness') return b.readiness - a.readiness;
      const ad = a.daysToGo === null ? Number.MAX_SAFE_INTEGER : a.daysToGo;
      const bd = b.daysToGo === null ? Number.MAX_SAFE_INTEGER : b.daysToGo;
      return ad - bd;
    });
  }, [trips, tab, query, sort]);

  const handleSaveEdit = (updated: Trip) => {
    // Backend integration: PATCH the trip record.
    setTrips((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setEditing(null);
    toast.success(`${updated.destination} trip updated`);
  };

  const handleConfirmDelete = () => {
    if (!deleting) return;
    const target = deleting;
    setDeleting(null);
    setRemovingId(target.id);
    // Backend integration: DELETE the trip record.
    window.setTimeout(() => {
      setTrips((prev) => prev.filter((t) => t.id !== target.id));
      setRemovingId(null);
      toast.success(`${target.destination} trip deleted`);
    }, 280);
  };

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8 2xl:px-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Your library</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">My trips</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Updated Oct 28, 2026 · track budgets, readiness and departures in one place.
          </p>
        </div>
        <Link href="/trip-planner" className="btn-accent">
          <Plus className="h-4 w-4" />
          Plan a new trip
        </Link>
      </div>

      <div className="mt-6">
        <TripStats trips={trips} />
      </div>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Trip status">
          {tabs.map((t) => (
            <button
              key={`tab-${t}`}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-150 active:scale-95 ${
                tab === t
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:bg-muted'
              }`}
            >
              {t}
              <span
                className={`tabular rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                  tab === t ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}
              >
                {counts[t]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search trips"
              placeholder="Search destination or country"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="field-input !pl-10"
            />
          </div>
          <select
            aria-label="Sort trips"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="field-input sm:w-48"
          >
            <option value="soonest">Soonest departure</option>
            <option value="budget">Highest budget</option>
            <option value="readiness">Most ready</option>
          </select>
        </div>
      </div>

      <div className="mt-6">
        {trips.length === 0 ? (
          <EmptyState
            icon={<Luggage className="h-6 w-6" />}
            title="No trips saved yet"
            description="Generate an itinerary in the planner and save it here to track budget, dates and readiness."
            action={
              <Link href="/trip-planner" className="btn-primary">
                <Plus className="h-4 w-4" />
                Plan your first trip
              </Link>
            }
          />
        ) : visible.length === 0 ? (
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="No trips match these filters"
            description="Try a different status tab or clear the search to see all of your saved trips."
            action={
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setTab('All');
                  setQuery('');
                }}
              >
                Clear filters
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((t) => (
              <TripCard
                key={t.id}
                trip={t}
                removing={removingId === t.id}
                onEdit={() => setEditing(t)}
                onDelete={() => setDeleting(t)}
              />
            ))}
          </div>
        )}
      </div>

      <EditTripModal trip={editing} onClose={() => setEditing(null)} onSave={handleSaveEdit} />
      <DeleteTripModal trip={deleting} onCancel={() => setDeleting(null)} onConfirm={handleConfirmDelete} />
    </div>
  );
}