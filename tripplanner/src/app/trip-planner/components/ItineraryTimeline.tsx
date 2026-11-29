'use client';

import React from 'react';
import { RefreshCw, Clock, Utensils, Landmark, Trees, Train, X } from 'lucide-react';
import type { ItineraryDay } from '@/lib/tripData';
import Icon from '@/components/ui/AppIcon';


const categoryIcon = {
  Food: Utensils,
  Culture: Landmark,
  Outdoors: Trees,
  Transit: Train,
  Leisure: Clock,
} as const;

type Props = {
  days: ItineraryDay[];
  onRegenerate: (dayId: string) => void;
  onRemoveActivity: (dayId: string, activityId: string) => void;
};

export default function ItineraryTimeline({ days, onRegenerate, onRemoveActivity }: Props) {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <h3 className="text-xl font-extrabold tracking-tight text-foreground">Day-by-day itinerary</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Remove activities you do not want or reshuffle a day.</p>
        </div>
      </div>

      <div className="mt-4 space-y-5">
        {days.map((day) => {
          const total = day.activities.reduce((s, a) => s + a.cost, 0);
          return (
            <article key={day.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <span className="tabular flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-base font-extrabold text-primary-foreground">
                    {day.day}
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-foreground">{day.theme}</h4>
                    <p className="text-xs text-muted-foreground">
                      {day.date} · {day.activities.length} activities
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="tabular text-sm font-bold text-foreground">${total.toLocaleString('en-US')}</span>
                  <button
                    type="button"
                    onClick={() => onRegenerate(day.id)}
                    className="btn-ghost !px-3 !py-1.5 !text-xs"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Reshuffle
                  </button>
                </div>
              </header>

              {day.activities.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  Every activity was removed from this day. Reshuffle to bring suggestions back.
                </p>
              ) : (
                <ol className="mt-4 space-y-3">
                  {day.activities.map((a) => {
                    const Icon = categoryIcon[a.category];
                    return (
                      <li key={a.id} className="group flex items-start gap-4 rounded-xl border border-border bg-background p-4 transition-all duration-150 hover:border-primary/40">
                        <div className="flex w-14 shrink-0 flex-col items-center gap-1.5">
                          <span className="tabular text-sm font-bold text-foreground">{a.time}</span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                            <Icon className="h-4 w-4" />
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <h5 className="truncate text-sm font-bold text-foreground">{a.title}</h5>
                            <span className="tabular shrink-0 text-sm font-bold text-foreground">
                              {a.cost === 0 ? 'Free' : `$${a.cost}`}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">{a.note}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                              {a.category}
                            </span>
                            <span className="text-[11px] font-medium text-muted-foreground">{a.duration}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${a.title}`}
                          title="Remove this activity from the plan"
                          onClick={() => onRemoveActivity(day.id, a.id)}
                          className="rounded-lg p-1.5 text-muted-foreground opacity-0 transition-all duration-150 hover:bg-destructive/10 hover:text-destructive focus:opacity-100 active:scale-95 group-hover:opacity-100"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}