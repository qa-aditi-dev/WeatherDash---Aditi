import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Utensils, Landmark, Trees, Train } from 'lucide-react';
import { sampleItinerary } from '@/lib/tripData';
import Icon from '@/components/ui/AppIcon';


const categoryIcon = {
  Food: Utensils,
  Culture: Landmark,
  Outdoors: Trees,
  Transit: Train,
  Leisure: Clock,
} as const;

const breakdown = [
  { id: 'bd-lodging', label: 'Lodging (6 nights)', value: 888 },
  { id: 'bd-food', label: 'Food & drink', value: 610 },
  { id: 'bd-activities', label: 'Activities', value: 392 },
  { id: 'bd-transit', label: 'Local transport', value: 112 },
  { id: 'bd-buffer', label: 'Buffer (10%)', value: 185 },
];

export default function SampleItineraryPreview() {
  const day = sampleItinerary[0];
  const total = breakdown.reduce((sum, b) => sum + b.value, 0);

  return (
    <section className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 2xl:px-16">
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Sample output</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            See what a plan looks like before you make one
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Here is Day 1 of a 6-night Lisbon trip for two with a $2,400 budget. Every activity carries a start time,
            duration, price and a practical note.
          </p>

          <div className="mt-6 rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground">Estimated cost</h3>
              <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-bold text-success">$213 under budget</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {breakdown.map((b) => (
                <li key={b.id} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{b.label}</span>
                  <span className="tabular font-semibold text-foreground">${b.value.toLocaleString('en-US')}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="text-sm font-bold text-foreground">Total</span>
              <span className="tabular text-xl font-extrabold text-foreground">${total.toLocaleString('en-US')}</span>
            </div>
          </div>

          <Link href="/trip-planner" className="btn-primary mt-6">
            Build my own
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Day {day.day} · {day.date}
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-foreground">{day.theme}</h3>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">Balanced pace</span>
          </div>
          <ol className="mt-5 space-y-4">
            {day.activities.map((a) => {
              const Icon = categoryIcon[a.category];
              return (
                <li key={a.id} className="flex gap-4">
                  <div className="flex w-14 shrink-0 flex-col items-center">
                    <span className="tabular text-sm font-bold text-foreground">{a.time}</span>
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex-1 rounded-xl border border-border bg-background p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-sm font-bold text-foreground">{a.title}</h4>
                      <span className="tabular shrink-0 text-sm font-bold text-foreground">
                        {a.cost === 0 ? 'Free' : `$${a.cost}`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {a.duration} · {a.note}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}