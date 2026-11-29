'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sparkles, Briefcase } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';

const links = [
  { href: '/', label: 'Explore' },
  { href: '/trip-planner', label: 'Plan a Trip' },
  { href: '/my-trips', label: 'My Trips' },
];

export default function Topbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8 2xl:px-16">
        <Link href="/" className="flex items-center gap-2.5">
          <AppLogo size={36} />
          <span className="text-lg font-extrabold tracking-tight text-foreground">TripPlanner</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links?.map((link) => {
            const active = pathname === link?.href;
            return (
              <Link
                key={`nav-${link?.href}`}
                href={link?.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-150 ${
                  active
                    ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {link?.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/my-trips" className="btn-ghost !px-3.5 !py-2">
            <Briefcase className="h-4 w-4" />
            7 saved
          </Link>
          <Link href="/trip-planner" className="btn-accent !py-2">
            <Sparkles className="h-4 w-4" />
            Plan with AI
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-foreground transition-all duration-150 hover:bg-muted active:scale-95 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-border bg-background transition-all duration-300 md:hidden ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-4 py-3">
          {links?.map((link) => {
            const active = pathname === link?.href;
            return (
              <Link
                key={`mobile-${link?.href}`}
                href={link?.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                  active ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted'
                }`}
              >
                {link?.label}
              </Link>
            );
          })}
          <Link href="/trip-planner" onClick={() => setOpen(false)} className="btn-accent mt-2">
            <Sparkles className="h-4 w-4" />
            Plan with AI
          </Link>
        </div>
      </div>
    </header>
  );
}