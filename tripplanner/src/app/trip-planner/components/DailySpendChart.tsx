'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

type Point = { id: string; label: string; value: number };

type TooltipProps = {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
};

function ChartTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-border bg-card px-3 py-2 text-xs shadow-lg">
      <p className="font-bold text-foreground">{label}</p>
      <p className="tabular text-muted-foreground">${payload[0].value.toLocaleString('en-US')} activities & food</p>
    </div>
  );
}

export default function DailySpendChart({ data }: { data: Point[] }) {
  const avg = data.length ? Math.round(data.reduce((s, d) => s + d.value, 0) / data.length) : 0;
  const peak = data.reduce((max, d) => (d.value > max.value ? d : max), data[0] ?? { id: 'none', label: '-', value: 0 });

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-foreground">Daily spend vs average</h3>
        <span className="tabular rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-secondary-foreground">
          Avg ${avg.toLocaleString('en-US')}
        </span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {peak.label} is your heaviest day at <span className="tabular font-bold text-foreground">${peak.value}</span>.
      </p>
      <div className="mt-3 h-60">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: 'var(--muted)' }} />
            <ReferenceLine y={avg} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {data.map((d) => (
                <Cell key={d.id} fill={d.value > avg * 1.25 ? 'var(--accent)' : 'var(--primary)'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}