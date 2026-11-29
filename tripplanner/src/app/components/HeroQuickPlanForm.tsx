'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Loader2, Sparkles, MapPin, CalendarDays, Wallet } from 'lucide-react';
import { destinationOptions } from '@/lib/tripData';

type QuickPlanValues = {
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
};

export default function HeroQuickPlanForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<QuickPlanValues>({
    defaultValues: { destination: '', startDate: '', endDate: '', budget: 2500 },
  });

  const onSubmit = (values: QuickPlanValues) => {
    setSubmitting(true);
    // Backend integration: send quick-plan values to the itinerary generation endpoint.
    const params = new URLSearchParams({
      destination: values.destination,
      start: values.startDate,
      end: values.endDate,
      budget: String(values.budget),
    });
    router.push(`/trip-planner?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Start your plan</h2>
        <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-bold text-accent-foreground">
          Free · 30 seconds
        </span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Four details are all we need for a first draft.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="hero-destination" className="field-label">
            Where to?
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <select
              id="hero-destination"
              className="field-input !pl-10"
              {...register('destination', { required: 'Choose a destination to plan around' })}
            >
              <option value="">Select a destination</option>
              {destinationOptions.map((d) => (
                <option key={`hero-dest-${d}`} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          {errors.destination ? <p className="field-error">{errors.destination.message}</p> : null}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="hero-start" className="field-label">
              Departure
            </label>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="hero-start"
                type="date"
                className="field-input !pl-10"
                {...register('startDate', { required: 'Pick a start date' })}
              />
            </div>
            {errors.startDate ? <p className="field-error">{errors.startDate.message}</p> : null}
          </div>
          <div>
            <label htmlFor="hero-end" className="field-label">
              Return
            </label>
            <input
              id="hero-end"
              type="date"
              className="field-input"
              {...register('endDate', {
                required: 'Pick a return date',
                validate: (v) => {
                  const start = getValues('startDate');
                  return !start || !v || v >= start || 'Return must be after departure';
                },
              })}
            />
            {errors.endDate ? <p className="field-error">{errors.endDate.message}</p> : null}
          </div>
        </div>

        <div>
          <label htmlFor="hero-budget" className="field-label">
            Total budget (USD)
          </label>
          <div className="relative">
            <Wallet className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="hero-budget"
              type="number"
              className="field-input !pl-10 tabular"
              {...register('budget', {
                required: 'Enter a budget',
                valueAsNumber: true,
                min: { value: 300, message: 'Budgets start at $300' },
                max: { value: 50000, message: 'Budgets are capped at $50,000' },
              })}
            />
          </div>
          {errors.budget ? <p className="field-error">{errors.budget.message}</p> : null}
        </div>
      </div>

      <button type="submit" disabled={submitting} className="btn-accent mt-6 w-full !py-3">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Opening planner…
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Generate my itinerary
          </>
        )}
      </button>
    </form>
  );
}