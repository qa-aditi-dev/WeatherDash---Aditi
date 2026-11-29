'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

type Breakdown = {
  lodging: number;
  food: number;
  activities: number;
  transit: number;
  flights: number;
  buffer: number;
};

const COLORS = ['var(--primary)', 'var(--accent)', 'var(--warning)', 'var(--success)', 'var(--muted-foreground)', 'var(--border)'];

type TooltipProps = {
  active?: boolean;
  payload?: { name: string; value: number }[];
};

function ChartTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  return (
    <div className="rounded-xl border border-border bg-card px-3 py-2 text-xs shadow-lg">
      <p className="font-bold text-foreground">{item.name}</p>
      <p className="tabular text-muted-foreground">${item.value.toLocaleString('en-US')}</p>
    </div>
  );
}

export default function CostDonutChart({ breakdown }: { breakdown: Breakdown }) {
  const rows = [
    { id: 'cost-lodging', name: 'Lodging', value: breakdown.lodging },
    { id: 'cost-food', name: 'Food & drink', value: breakdown.food },
    { id: 'cost-activities', name: 'Activities', value: breakdown.activities },
    { id: 'cost-transit', name: 'Local transit', value: breakdown.transit },
    { id: 'cost-flights', name: 'Flights', value: breakdown.flights },
    { id: 'cost-buffer', name: 'Buffer', value: breakdown.buffer },
  ].filter((r) => r.value > 0);

  const total = rows.reduce((s, r) => s + r.value, 0);

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-foreground">Where the money goes</h3>
        <span className="text-xs text-muted-foreground">Per trip, 2 travelers base</span>
      </div>
      <div className="mt-2 grid items-center gap-4 sm:grid-cols-2">
        <div className="relative h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={rows} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={3} stroke="none">
                {rows.map((r, i) => (
                  <Cell key={r.id} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Total</span>
            <span className="tabular text-xl font-extrabold text-foreground">${total.toLocaleString('en-US')}</span>
          </div>
        </div>
        <ul className="space-y-2.5">
          {rows.map((r, i) => (
            <li key={`legend-${r.id}`} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                {r.name}
              </span>
              <span className="tabular font-semibold text-foreground">${r.value.toLocaleString('en-US')}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}