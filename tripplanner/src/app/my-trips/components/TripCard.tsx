'use client';

import React from 'react';
import { Pencil, Trash2, Users, CalendarDays, AlertTriangle, MapPin } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';
import { statusStyles, type Trip } from '@/lib/tripData';

type Props = {
  trip: Trip;
  removing: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

export default function TripCard({ trip, removing, onEdit, onDelete }: Props) {
  const over = trip.estimated > trip.budget && trip.status !== 'Completed';
  const diff = Math.abs(trip.budget - trip.estimated);
  const pct = Math.min(100, Math.round((trip.estimated / trip.budget) * 100));

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:shadow-lg ${
        removing ? 'max-h-0 scale-95 opacity-0' : 'max-h-[640px] opacity-100'
      } ${over ? 'border-destructive/40' : 'border-border'}`}
    >
      <div className="relative h-40 bg-foreground">
        <AppImage src={trip.image} alt={trip.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
        <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold ${statusStyles[trip.status]}`}>
          {trip.status}
        </span>
        {trip.daysToGo !== null ? (
          <span className="tabular absolute right-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-[11px] font-bold text-foreground">
            {trip.daysToGo} days to go
          </span>
        ) : null}
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="truncate text-lg font-extrabold text-background">{trip.destination}</h3>
          <p className="flex items-center gap-1 text-xs font-medium text-background/85">
            <MapPin className="h-3 w-3" />
            {trip.country}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            {trip.startDate} – {trip.endDate}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" />
            {trip.travelers} · {trip.nights} nights
          </span>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-muted-foreground">Estimate vs budget</span>
            <span className="tabular font-bold text-foreground">
              ${trip.estimated.toLocaleString('en-US')} / ${trip.budget.toLocaleString('en-US')}
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all duration-500 ${over ? 'bg-destructive' : 'bg-primary'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          {over ? (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-destructive">
              <AlertTriangle className="h-3.5 w-3.5" />
              ${diff.toLocaleString('en-US')} over budget
            </p>
          ) : (
            <p className="mt-2 text-xs font-medium text-success">${diff.toLocaleString('en-US')} under budget</p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-secondary px-2 py-1 text-[11px] font-semibold text-secondary-foreground">{trip.pace}</span>
          <span className="rounded-md bg-secondary px-2 py-1 text-[11px] font-semibold text-secondary-foreground">{trip.style}</span>
          {trip.interests.slice(0, 2).map((i) => (
            <span key={`${trip.id}-int-${i}`} className="rounded-md bg-muted px-2 py-1 text-[11px] font-semibold text-muted-foreground">
              {i}
            </span>
          ))}
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{trip.notes}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-muted-foreground">Readiness</span>
            <span className="tabular font-bold text-foreground">{trip.readiness}%</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${trip.readiness}%` }} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={onEdit} className="btn-ghost !py-2 !text-xs" aria-label={`Edit ${trip.destination} trip`}>
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-destructive/30 bg-card px-5 py-2 text-xs font-semibold text-destructive transition-all duration-150 hover:bg-destructive/10 active:scale-95"
              aria-label={`Delete ${trip.destination} trip`}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}