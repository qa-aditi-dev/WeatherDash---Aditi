'use client';

import React from 'react';
import { Star, Check } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';
import type { Hotel } from '@/lib/tripData';

type Props = {
  hotels: Hotel[];
  selectedId: string;
  nights: number;
  onSelect: (id: string) => void;
};

export default function HotelRecommendations({ hotels, selectedId, nights, onSelect }: Props) {
  return (
    <section>
      <h3 className="text-xl font-extrabold tracking-tight text-foreground">Where to stay</h3>
      <p className="mt-0.5 text-sm text-muted-foreground">Three options matched to your style. Selecting one updates the lodging estimate.</p>

      <div className="mt-4 grid gap-5 md:grid-cols-3">
        {hotels.map((h) => {
          const selected = h.id === selectedId;
          return (
            <article
              key={h.id}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-200 ${
                selected ? 'border-primary shadow-lg ring-2 ring-primary/20' : 'border-border hover:-translate-y-1 hover:shadow-lg'
              }`}
            >
              <div className="relative h-40 bg-foreground">
                <AppImage src={h.image} alt={h.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-[11px] font-bold text-foreground">
                  {h.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-foreground">{h.name}</h4>
                    <p className="text-xs text-muted-foreground">{h.area}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-bold text-foreground">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="tabular">{h.rating.toFixed(1)}</span>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {h.perks.map((p) => (
                    <li key={`${h.id}-${p}`} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Check className="h-3.5 w-3.5 text-success" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-end justify-between pt-4">
                  <div>
                    <p className="tabular text-xl font-extrabold text-foreground">${h.nightly}</p>
                    <p className="text-[11px] text-muted-foreground">per night · ${(h.nightly * nights).toLocaleString('en-US')} total</p>
                  </div>
                  <span className="tabular text-[11px] text-muted-foreground">{h.reviews.toLocaleString('en-US')} reviews</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelect(h.id)}
                  className={`mt-4 w-full ${selected ? 'btn-primary' : 'btn-ghost'}`}
                >
                  {selected ? 'Selected' : 'Choose this hotel'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}