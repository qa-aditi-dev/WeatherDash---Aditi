import React from 'react';
import { Sparkles } from 'lucide-react';

export default function GeneratingSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-live="polite">
      <div className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/10 px-5 py-4">
        <Sparkles className="h-5 w-5 animate-pulse text-primary" />
        <div>
          <p className="text-sm font-bold text-foreground">Building your itinerary</p>
          <p className="text-xs text-muted-foreground">Matching activities to your pace, balancing costs against your budget…</p>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {['sk-a', 'sk-b', 'sk-c']?.map((id) => (
          <div key={id} className="animate-pulse rounded-2xl border border-border bg-card p-5">
            <div className="h-3 w-20 rounded bg-muted" />
            <div className="mt-3 h-8 w-28 rounded bg-muted" />
            <div className="mt-3 h-3 w-full rounded bg-muted" />
          </div>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="h-72 animate-pulse rounded-2xl border border-border bg-card" />
        <div className="h-72 animate-pulse rounded-2xl border border-border bg-card" />
      </div>
      {['sk-day-1', 'sk-day-2', 'sk-day-3']?.map((id) => (
        <div key={id} className="animate-pulse rounded-2xl border border-border bg-card p-5">
          <div className="h-4 w-40 rounded bg-muted" />
          <div className="mt-4 space-y-3">
            <div className="h-12 rounded-xl bg-muted" />
            <div className="h-12 rounded-xl bg-muted" />
            <div className="h-12 rounded-xl bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}