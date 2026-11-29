import React from 'react';
import { SlidersHorizontal, Sparkles, BookmarkCheck } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const steps = [
  {
    id: 'step-1',
    icon: SlidersHorizontal,
    title: 'Tell us the basics',
    body: 'Destination, dates, budget, group size and pace. Add interests like food, hiking or nightlife to steer the plan.',
    meta: '10 inputs · ~1 minute',
  },
  {
    id: 'step-2',
    icon: Sparkles,
    title: 'Get a timed itinerary',
    body: 'Every day has four to five activities with start times, durations and prices, grouped so you are not zig-zagging across town.',
    meta: 'Costs itemized per activity',
  },
  {
    id: 'step-3',
    icon: BookmarkCheck,
    title: 'Save, tweak, and go',
    body: 'Keep the trip in your list, edit the budget or dates later, and watch your readiness score climb as you lock things in.',
    meta: 'Edit or delete anytime',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-secondary/60">
      <div className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 2xl:px-16">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">How it works</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          From a vague idea to a day-by-day plan in three steps
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps?.map((step, i) => {
            const Icon = step?.icon;
            return (
              <div
                key={step?.id}
                className="relative rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="tabular absolute right-5 top-4 text-5xl font-extrabold text-muted">{`0${i + 1}`}</span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-foreground">{step?.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step?.body}</p>
                <p className="mt-4 inline-block rounded-md bg-accent/15 px-2.5 py-1 text-xs font-bold text-accent-foreground">
                  {step?.meta}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}