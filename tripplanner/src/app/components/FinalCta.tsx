import React from 'react';
import Link from 'next/link';
import { Sparkles, Briefcase } from 'lucide-react';

export default function FinalCta() {
  return (
    <section className="mx-auto max-w-screen-2xl px-4 pb-20 pt-4 sm:px-6 lg:px-8 2xl:px-16">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:px-12">
        <div className="hero-glow absolute inset-0 opacity-70" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">
            Your next trip is one budget number away
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
            Start with what you want to spend. We will show you what it buys, day by day.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/trip-planner" className="btn-accent !px-6 !py-3">
              <Sparkles className="h-4 w-4" />
              Plan a new trip
            </Link>
            <Link
              href="/my-trips"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary-foreground/10 active:scale-95"
            >
              <Briefcase className="h-4 w-4" />
              Open my trips
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}