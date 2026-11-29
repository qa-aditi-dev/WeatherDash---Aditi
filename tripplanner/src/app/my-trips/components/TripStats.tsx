import React from 'react';
import { PlaneTakeoff, AlertTriangle, Wallet, Gauge, CalendarClock } from 'lucide-react';
import type { Trip } from '@/lib/tripData';

export default function TripStats({ trips }: { trips: Trip[] }) {
  const upcoming = trips.filter((t) => t.daysToGo !== null).sort((a, b) => (a.daysToGo ?? 0) - (b.daysToGo ?? 0));
  const next = upcoming[0];
  const overBudget = trips.filter((t) => t.estimated > t.budget && t.status !== 'Completed');
  const overAmount = overBudget.reduce((s, t) => s + (t.estimated - t.budget), 0);
  const plannedBudget = trips.filter((t) => t.status !== 'Completed').reduce((s, t) => s + t.budget, 0);
  const active = trips.filter((t) => t.status !== 'Completed');
  const avgReadiness = active.length ? Math.round(active.reduce((s, t) => s + t.readiness, 0) / active.length) : 0;
  const booked = trips.filter((t) => t.status === 'Booked').length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border border-primary/30 bg-primary/10 p-5 sm:col-span-2">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Next departure</p>
          <PlaneTakeoff className="h-5 w-5 text-primary" />
        </div>
        {next ? (
          <>
            <p className="tabular mt-2 text-4xl font-extrabold text-foreground">
              {next.daysToGo} <span className="text-lg font-bold text-muted-foreground">days to go</span>
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {next.destination}, {next.country}
            </p>
            <p className="text-xs text-muted-foreground">
              {next.startDate} – {next.endDate} · {next.travelers} travelers
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">No upcoming departures.</p>
        )}
      </div>

      <div className={`rounded-2xl border p-5 ${overBudget.length > 0 ? 'border-destructive/40 bg-destructive/10' : 'border-border bg-card'}`}>
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Over budget</p>
          <AlertTriangle className={`h-4 w-4 ${overBudget.length > 0 ? 'text-destructive' : 'text-muted-foreground'}`} />
        </div>
        <p className={`tabular mt-2 text-3xl font-extrabold ${overBudget.length > 0 ? 'text-destructive' : 'text-foreground'}`}>
          {overBudget.length} {overBudget.length === 1 ? 'trip' : 'trips'}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {overBudget.length > 0
            ? `$${overAmount.toLocaleString('en-US')} above planned budget`
            : 'All active trips are within budget'}
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Active budget</p>
          <Wallet className="h-4 w-4 text-primary" />
        </div>
        <p className="tabular mt-2 text-3xl font-extrabold text-foreground">${plannedBudget.toLocaleString('en-US')}</p>
        <p className="mt-1 text-xs text-muted-foreground">Across {active.length} upcoming trips</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 sm:col-span-2">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Average readiness</p>
          <Gauge className="h-4 w-4 text-primary" />
        </div>
        <div className="mt-2 flex items-end justify-between gap-4">
          <p className="tabular text-3xl font-extrabold text-foreground">{avgReadiness}%</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarClock className="h-3.5 w-3.5" />
            {booked} booked · {active.length - booked} still planning
          </p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${avgReadiness}%` }} />
        </div>
      </div>
    </div>
  );
}