'use client';

import React from 'react';
import { Trash2, TriangleAlert } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import type { Trip } from '@/lib/tripData';

type Props = {
  trip: Trip | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeleteTripModal({ trip, onCancel, onConfirm }: Props) {
  return (
    <Modal
      open={Boolean(trip)}
      onClose={onCancel}
      title="Delete this trip?"
      description="This removes the itinerary, cost estimate and notes. This cannot be undone."
      maxWidth="max-w-md"
    >
      {trip ? (
        <div>
          <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <div className="text-sm">
              <p className="font-bold text-foreground">
                {trip.destination}, {trip.country}
              </p>
              <p className="mt-0.5 text-muted-foreground">
                {trip.startDate} – {trip.endDate} · ${trip.budget.toLocaleString('en-US')} budget · {trip.status}
              </p>
              {trip.status === 'Booked' ? (
                <p className="mt-2 font-semibold text-destructive">
                  This trip is marked Booked. Deleting it here will not cancel reservations you made elsewhere.
                </p>
              ) : null}
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button type="button" onClick={onCancel} className="btn-ghost">
              Keep trip
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-destructive px-5 py-2.5 text-sm font-semibold text-destructive-foreground transition-all duration-150 hover:bg-destructive/90 active:scale-95"
            >
              <Trash2 className="h-4 w-4" />
              Delete trip
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}