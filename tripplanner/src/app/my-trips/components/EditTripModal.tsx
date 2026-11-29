'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import type { Trip, TripStatus } from '@/lib/tripData';

type Props = {
  trip: Trip | null;
  onClose: () => void;
  onSave: (trip: Trip) => void;
};

type EditValues = {
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  nights: number;
  travelers: number;
  budget: number;
  estimated: number;
  status: TripStatus;
  pace: Trip['pace'];
  style: string;
  interests: string;
  notes: string;
};

const statuses: TripStatus[] = ['Draft', 'Planned', 'Booked', 'Completed'];
const paces: Trip['pace'][] = ['Relaxed', 'Balanced', 'Packed'];

export default function EditTripModal({ trip, onClose, onSave }: Props) {
  const [saving, setSaving] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<EditValues>();

  useEffect(() => {
    if (trip) {
      reset({
        destination: trip.destination,
        country: trip.country,
        startDate: trip.startDate,
        endDate: trip.endDate,
        nights: trip.nights,
        travelers: trip.travelers,
        budget: trip.budget,
        estimated: trip.estimated,
        status: trip.status,
        pace: trip.pace,
        style: trip.style,
        interests: trip.interests.join(', '),
        notes: trip.notes,
      });
      setSaving(false);
    }
  }, [trip, reset]);

  const submit = (values: EditValues) => {
    if (!trip) return;
    setSaving(true);
    window.setTimeout(() => {
      onSave({
        ...trip,
        destination: values.destination,
        country: values.country,
        startDate: values.startDate,
        endDate: values.endDate,
        nights: values.nights,
        travelers: values.travelers,
        budget: values.budget,
        estimated: values.estimated,
        status: values.status,
        pace: values.pace,
        style: values.style,
        interests: values.interests
          .split(',')
          .map((i) => i.trim())
          .filter(Boolean),
        notes: values.notes,
        daysToGo: values.status === 'Completed' ? null : trip.daysToGo ?? 120,
        readiness: values.status === 'Completed' ? 100 : trip.readiness,
      });
      setSaving(false);
    }, 600);
  };

  return (
    <Modal
      open={Boolean(trip)}
      onClose={onClose}
      title={trip ? `Edit ${trip.destination} trip` : 'Edit trip'}
      description="Update dates, budget and preferences. Changes apply immediately to your trip card."
    >
      <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ed-destination" className="field-label">
              Destination *
            </label>
            <input
              id="ed-destination"
              className="field-input"
              {...register('destination', { required: 'Destination is required', maxLength: { value: 50, message: 'Keep it under 50 characters' } })}
            />
            {errors.destination ? <p className="field-error">{errors.destination.message}</p> : null}
          </div>
          <div>
            <label htmlFor="ed-country" className="field-label">
              Country *
            </label>
            <input id="ed-country" className="field-input" {...register('country', { required: 'Country is required' })} />
            {errors.country ? <p className="field-error">{errors.country.message}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ed-start" className="field-label">
              Departure *
            </label>
            <input id="ed-start" className="field-input" placeholder="Nov 14, 2026" {...register('startDate', { required: 'Departure date is required' })} />
            {errors.startDate ? <p className="field-error">{errors.startDate.message}</p> : null}
          </div>
          <div>
            <label htmlFor="ed-end" className="field-label">
              Return *
            </label>
            <input id="ed-end" className="field-input" placeholder="Nov 20, 2026" {...register('endDate', { required: 'Return date is required' })} />
            {errors.endDate ? <p className="field-error">{errors.endDate.message}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="ed-nights" className="field-label">
              Nights *
            </label>
            <input
              id="ed-nights"
              type="number"
              className="field-input tabular"
              {...register('nights', { valueAsNumber: true, required: 'Required', min: { value: 1, message: 'Min 1 night' }, max: { value: 60, message: 'Max 60 nights' } })}
            />
            {errors.nights ? <p className="field-error">{errors.nights.message}</p> : null}
          </div>
          <div>
            <label htmlFor="ed-travelers" className="field-label">
              Travelers *
            </label>
            <input
              id="ed-travelers"
              type="number"
              className="field-input tabular"
              {...register('travelers', { valueAsNumber: true, required: 'Required', min: { value: 1, message: 'Min 1' }, max: { value: 12, message: 'Max 12' } })}
            />
            {errors.travelers ? <p className="field-error">{errors.travelers.message}</p> : null}
          </div>
          <div>
            <label htmlFor="ed-status" className="field-label">
              Status
            </label>
            <select id="ed-status" className="field-input" {...register('status')}>
              {statuses.map((s) => (
                <option key={`ed-status-${s}`} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ed-budget" className="field-label">
              Budget (USD) *
            </label>
            <input
              id="ed-budget"
              type="number"
              className="field-input tabular"
              {...register('budget', { valueAsNumber: true, required: 'Budget is required', min: { value: 300, message: 'Minimum is $300' } })}
            />
            {errors.budget ? <p className="field-error">{errors.budget.message}</p> : null}
          </div>
          <div>
            <label htmlFor="ed-estimated" className="field-label">
              Current estimate (USD)
            </label>
            <input
              id="ed-estimated"
              type="number"
              className="field-input tabular"
              {...register('estimated', { valueAsNumber: true, min: { value: 0, message: 'Cannot be negative' } })}
            />
            {errors.estimated ? <p className="field-error">{errors.estimated.message}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ed-pace" className="field-label">
              Pace
            </label>
            <select id="ed-pace" className="field-input" {...register('pace')}>
              {paces.map((p) => (
                <option key={`ed-pace-${p}`} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ed-style" className="field-label">
              Travel style
            </label>
            <input id="ed-style" className="field-input" {...register('style')} />
          </div>
        </div>

        <div>
          <label htmlFor="ed-interests" className="field-label">
            Interests
          </label>
          <input id="ed-interests" className="field-input" placeholder="Food, Temples, Photography" {...register('interests')} />
          <p className="mt-1.5 text-xs text-muted-foreground">Separate interests with commas.</p>
        </div>

        <div>
          <label htmlFor="ed-notes" className="field-label">
            Notes
          </label>
          <textarea
            id="ed-notes"
            rows={3}
            className="field-input resize-none"
            {...register('notes', { maxLength: { value: 280, message: 'Keep notes under 280 characters' } })}
          />
          {errors.notes ? <p className="field-error">{errors.notes.message}</p> : null}
        </div>

        <div className="sticky bottom-0 -mx-6 -mb-5 flex items-center justify-between gap-3 border-t border-border bg-card px-6 py-4">
          <span className="text-xs font-medium text-muted-foreground">{isDirty ? 'You have unsaved changes' : 'No changes yet'}</span>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-ghost" disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn-primary min-w-[132px]" disabled={saving || !isDirty}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving…
                </>
              ) : (
                'Save changes'
              )}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}