'use client';

import React from 'react';
import Link from 'next/link';
import { BookmarkPlus, BookmarkCheck, ArrowRight } from 'lucide-react';

type Props = {
  destination: string;
  saved: boolean;
  total: number;
  budget: number;
  onSave: () => void;
};

export default function SaveTripBar({ destination, saved, total, budget, onSave }: Props) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-primary">Your itinerary</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground">{destination}</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Estimated <span className="tabular font-bold text-foreground">${total.toLocaleString('en-US')}</span> against a{' '}
          <span className="tabular font-bold text-foreground">${budget.toLocaleString('en-US')}</span> budget
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {saved ? (
          <>
            <span className="inline-flex items-center gap-2 rounded-xl bg-success/10 px-4 py-2.5 text-sm font-semibold text-success">
              <BookmarkCheck className="h-4 w-4" />
              Saved
            </span>
            <Link href="/my-trips" className="btn-primary">
              View in My Trips
              <ArrowRight className="h-4 w-4" />
            </Link>
          </>
        ) : (
          <button type="button" onClick={onSave} className="btn-primary">
            <BookmarkPlus className="h-4 w-4" />
            Save this trip
          </button>
        )}
      </div>
    </div>
  );
}