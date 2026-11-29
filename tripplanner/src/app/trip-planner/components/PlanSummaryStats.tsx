import React from 'react';
import { AlertTriangle, CheckCircle2, Wallet, CalendarDays, Gauge, MapPinned } from 'lucide-react';
import type { PlannerValues } from './PlannerForm';

type Props = {
  plan: PlannerValues;
  total: number;
  remaining: number;
  nights: number;
  activityCount: number;
};

export default function PlanSummaryStats({ plan, total, remaining, nights, activityCount }: Props) {
  const over = remaining < 0;
  const pctUsed = Math.min(100, Math.round((total / plan.budget) * 100));
  const perDay = Math.round(total / (nights + 1));
  const perPersonPerDay = Math.round(perDay / Math.max(1, plan.travelers));

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div
        className={`rounded-2xl border p-5 sm:col-span-2 ${
          over ? 'border-destructive/40 bg-destructive/10' : 'border-success/30 bg-success/10'
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
            {over ? 'Over budget by' : 'Budget remaining'}
          </p>
          {over ? (
            <AlertTriangle className="h-5 w-5 text-destructive" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-success" />
          )}
        </div>
        <p className={`tabular mt-2 text-4xl font-extrabold ${over ? 'text-destructive' : 'text-success'}`}>
          ${Math.abs(remaining).toLocaleString('en-US')}
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-card">
          <div
            className={`h-full rounded-full transition-all duration-500 ${over ? 'bg-destructive' : 'bg-success'}`}
            style={{ width: `${pctUsed}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          <span className="tabular font-bold text-foreground">{pctUsed}%</span> of{' '}
          <span className="tabular font-bold text-foreground">${plan.budget.toLocaleString('en-US')}</span> used
          {over ? ' — consider a lower style tier or fewer paid activities.' : ' — healthy buffer for surprises.'}
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Total estimate</p>
          <Wallet className="h-4 w-4 text-primary" />
        </div>
        <p className="tabular mt-2 text-3xl font-extrabold text-foreground">${total.toLocaleString('en-US')}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          ${perPersonPerDay.toLocaleString('en-US')} per person per day
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Trip shape</p>
          <CalendarDays className="h-4 w-4 text-primary" />
        </div>
        <p className="tabular mt-2 text-3xl font-extrabold text-foreground">{nights} nights</p>
        <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Gauge className="h-3.5 w-3.5" />
            {plan.pace} pace
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPinned className="h-3.5 w-3.5" />
            {activityCount} activities
          </span>
        </div>
      </div>
    </div>
  );
}