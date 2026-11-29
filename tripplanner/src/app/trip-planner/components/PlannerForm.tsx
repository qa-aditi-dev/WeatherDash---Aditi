'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Loader2, Sparkles, MapPin } from 'lucide-react';
import { destinationOptions, interestOptions } from '@/lib/tripData';
import Toggle from '@/components/ui/Toggle';

export type PlannerValues = {
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  travelers: number;
  pace: 'Relaxed' | 'Balanced' | 'Packed';
  style: 'Budget' | 'Mid-range' | 'Comfort' | 'Luxury';
  interests: string[];
  departureCity: string;
  includeFlights: boolean;
  dietary: string;
  notes: string;
};

type Props = {
  generating: boolean;
  onGenerate: (values: PlannerValues) => void;
  defaults: { destination: string; startDate: string; endDate: string; budget: number };
};

const paceOptions: PlannerValues['pace'][] = ['Relaxed', 'Balanced', 'Packed'];
const styleOptions: PlannerValues['style'][] = ['Budget', 'Mid-range', 'Comfort', 'Luxury'];

export default function PlannerForm({ generating, onGenerate, defaults }: Props) {
  const {
    register,
    handleSubmit,
    control,
    getValues,
    watch,
    formState: { errors },
  } = useForm<PlannerValues>({
    defaultValues: {
      destination: defaults.destination,
      startDate: defaults.startDate,
      endDate: defaults.endDate,
      budget: defaults.budget,
      travelers: 2,
      pace: 'Balanced',
      style: 'Mid-range',
      interests: ['Food', 'Culture'],
      departureCity: 'Austin, TX',
      includeFlights: false,
      dietary: '',
      notes: '',
    },
  });

  const budget = watch('budget');
  const travelers = watch('travelers');
  const perPerson = travelers > 0 && budget > 0 ? Math.round(budget / travelers) : 0;

  return (
    <form
      onSubmit={handleSubmit(onGenerate)}
      noValidate
      className="rounded-2xl border border-border bg-card p-5 shadow-sm xl:sticky xl:top-24"
    >
      <h2 className="text-lg font-bold text-foreground">Trip details</h2>
      <p className="mt-0.5 text-xs text-muted-foreground">Fields marked with * are required.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="pl-destination" className="field-label">
            Destination *
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <select
              id="pl-destination"
              className="field-input !pl-10"
              {...register('destination', { required: 'Select where you want to go' })}
            >
              <option value="">Select a destination</option>
              {destinationOptions.map((d) => (
                <option key={`pl-dest-${d}`} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          {errors.destination ? <p className="field-error">{errors.destination.message}</p> : null}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="pl-start" className="field-label">
              Departure *
            </label>
            <input id="pl-start" type="date" className="field-input" {...register('startDate', { required: 'Pick a start date' })} />
            {errors.startDate ? <p className="field-error">{errors.startDate.message}</p> : null}
          </div>
          <div>
            <label htmlFor="pl-end" className="field-label">
              Return *
            </label>
            <input
              id="pl-end"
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

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="pl-budget" className="field-label">
              Total budget (USD) *
            </label>
            <input
              id="pl-budget"
              type="number"
              className="field-input tabular"
              {...register('budget', {
                valueAsNumber: true,
                required: 'Enter a budget',
                min: { value: 300, message: 'Minimum is $300' },
                max: { value: 50000, message: 'Maximum is $50,000' },
              })}
            />
            {errors.budget ? <p className="field-error">{errors.budget.message}</p> : null}
          </div>
          <div>
            <label htmlFor="pl-travelers" className="field-label">
              Travelers *
            </label>
            <input
              id="pl-travelers"
              type="number"
              className="field-input tabular"
              {...register('travelers', {
                valueAsNumber: true,
                required: 'Enter traveler count',
                min: { value: 1, message: 'At least 1 traveler' },
                max: { value: 12, message: 'Up to 12 travelers' },
              })}
            />
            {errors.travelers ? <p className="field-error">{errors.travelers.message}</p> : null}
          </div>
        </div>
        <p className="-mt-2 text-xs text-muted-foreground">
          That works out to about <span className="tabular font-bold text-foreground">${perPerson.toLocaleString('en-US')}</span> per person.
        </p>

        <div>
          <label htmlFor="pl-departure" className="field-label">
            Departing from
          </label>
          <input
            id="pl-departure"
            type="text"
            className="field-input"
            placeholder="e.g. Austin, TX"
            {...register('departureCity', { maxLength: { value: 60, message: 'Keep it under 60 characters' } })}
          />
          {errors.departureCity ? <p className="field-error">{errors.departureCity.message}</p> : null}
        </div>

        <fieldset>
          <legend className="field-label">Pace</legend>
          <Controller
            control={control}
            name="pace"
            render={({ field }) => (
              <div className="grid grid-cols-3 gap-2">
                {paceOptions.map((p) => (
                  <button
                    key={`pace-${p}`}
                    type="button"
                    aria-pressed={field.value === p}
                    onClick={() => field.onChange(p)}
                    className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-all duration-150 active:scale-95 ${
                      field.value === p
                        ? 'border-primary bg-primary/10 text-primary' :'border-border bg-card text-foreground hover:bg-muted'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          />
        </fieldset>

        <fieldset>
          <legend className="field-label">Travel style</legend>
          <Controller
            control={control}
            name="style"
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-2">
                {styleOptions.map((s) => (
                  <button
                    key={`style-${s}`}
                    type="button"
                    aria-pressed={field.value === s}
                    onClick={() => field.onChange(s)}
                    className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-all duration-150 active:scale-95 ${
                      field.value === s
                        ? 'border-primary bg-primary/10 text-primary' :'border-border bg-card text-foreground hover:bg-muted'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          />
        </fieldset>

        <fieldset>
          <legend className="field-label">Interests * (pick at least one)</legend>
          <Controller
            control={control}
            name="interests"
            rules={{ validate: (v) => v.length > 0 || 'Choose at least one interest' }}
            render={({ field }) => (
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((i) => {
                  const selected = field.value.includes(i);
                  return (
                    <button
                      key={`interest-${i}`}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        field.onChange(selected ? field.value.filter((x) => x !== i) : [...field.value, i])
                      }
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 active:scale-95 ${
                        selected
                          ? 'border-accent bg-accent/15 text-accent-foreground'
                          : 'border-border bg-card text-foreground hover:bg-muted'
                      }`}
                    >
                      {i}
                    </button>
                  );
                })}
              </div>
            )}
          />
          {errors.interests ? <p className="field-error">{errors.interests.message as string}</p> : null}
        </fieldset>

        <div>
          <label htmlFor="pl-dietary" className="field-label">
            Dietary needs
          </label>
          <input
            id="pl-dietary"
            type="text"
            className="field-input"
            placeholder="e.g. vegetarian, no shellfish"
            {...register('dietary')}
          />
        </div>

        <Controller
          control={control}
          name="includeFlights"
          render={({ field }) => (
            <Toggle
              checked={field.value}
              onChange={field.onChange}
              label="Include flights in estimate"
              description="Adds an average round-trip fare from your city"
            />
          )}
        />

        <div>
          <label htmlFor="pl-notes" className="field-label">
            Anything else?
          </label>
          <textarea
            id="pl-notes"
            rows={3}
            className="field-input resize-none"
            placeholder="Celebrating an anniversary, avoid long walks, early flight home…"
            {...register('notes', { maxLength: { value: 280, message: 'Keep notes under 280 characters' } })}
          />
          {errors.notes ? <p className="field-error">{errors.notes.message}</p> : null}
        </div>
      </div>

      <button type="submit" disabled={generating} className="btn-accent mt-6 w-full !py-3">
        {generating ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating itinerary…
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Generate itinerary
          </>
        )}
      </button>
    </form>
  );
}