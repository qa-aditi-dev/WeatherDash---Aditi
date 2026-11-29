'use client';

import React from 'react';
import dynamic from 'next/dynamic';

type Breakdown = {
  lodging: number;
  food: number;
  activities: number;
  transit: number;
  flights: number;
  buffer: number;
};

type Props = {
  breakdown: Breakdown;
  dailySpend: { id: string; label: string; value: number }[];
};

const CostDonutChart = dynamic(() => import('./CostDonutChart'), {
  ssr: false,
  loading: () => <div className="h-80 animate-pulse rounded-2xl border border-border bg-card" />,
});

const DailySpendChart = dynamic(() => import('./DailySpendChart'), {
  ssr: false,
  loading: () => <div className="h-80 animate-pulse rounded-2xl border border-border bg-card" />,
});

export default function CostCharts({ breakdown, dailySpend }: Props) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <CostDonutChart breakdown={breakdown} />
      <DailySpendChart data={dailySpend} />
    </div>
  );
}