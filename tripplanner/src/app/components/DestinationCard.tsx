'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Star, Sun, ArrowUpRight } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';
import type { Destination } from '@/lib/tripData';

export default function DestinationCard({ destination }: { destination: Destination }) {
  const [saved, setSaved] = useState(false);
  const params = new URLSearchParams({ destination: `${destination.name}, ${destination.country}` });

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden bg-foreground">
        <AppImage
          src={destination.image}
          alt={destination.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 text-[11px] font-bold text-foreground">
          <Sun className="h-3 w-3 text-accent" />
          {destination.bestSeason}
        </span>
        <button
          type="button"
          aria-label={saved ? `Remove ${destination.name} from wishlist` : `Save ${destination.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-card/95 transition-all duration-150 hover:scale-105 active:scale-95"
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-accent text-accent' : 'text-foreground'}`} />
        </button>
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="text-xl font-extrabold text-background">{destination.name}</h3>
          <p className="text-sm font-medium text-background/85">{destination.country}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm leading-relaxed text-muted-foreground">{destination.blurb}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {destination.tags.map((t) => (
            <span
              key={`${destination.id}-tag-${t}`}
              className="rounded-md bg-secondary px-2 py-1 text-[11px] font-semibold text-secondary-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between pt-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">From</p>
            <p className="tabular text-xl font-extrabold text-foreground">
              ${destination.priceFrom.toLocaleString('en-US')}
              <span className="text-xs font-semibold text-muted-foreground"> / person</span>
            </p>
          </div>
          <div className="flex items-center gap-1 text-sm font-bold text-foreground">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="tabular">{destination.rating.toFixed(1)}</span>
            <span className="tabular text-xs font-medium text-muted-foreground">({destination.reviews.toLocaleString('en-US')})</span>
          </div>
        </div>
        <Link
          href={`/trip-planner?${params.toString()}`}
          className="btn-ghost mt-4 w-full !py-2.5 group-hover:border-primary group-hover:text-primary"
        >
          Plan this trip
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}