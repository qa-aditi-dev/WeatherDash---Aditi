import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const columns = [
  {
    id: 'col-product',
    title: 'Product',
    items: [
      { id: 'f-explore', label: 'Explore destinations', href: '/' },
      { id: 'f-plan', label: 'Plan a trip', href: '/trip-planner' },
      { id: 'f-trips', label: 'My trips', href: '/my-trips' },
    ],
  },
  {
    id: 'col-company',
    title: 'Company',
    items: [
      { id: 'f-about', label: 'About TripPlanner', href: '/' },
      { id: 'f-pricing', label: 'How estimates work', href: '/' },
      { id: 'f-press', label: 'Press kit', href: '/' },
    ],
  },
  {
    id: 'col-support',
    title: 'Support',
    items: [
      { id: 'f-help', label: 'Help center', href: '/' },
      { id: 'f-privacy', label: 'Privacy policy', href: '/' },
      { id: 'f-terms', label: 'Terms of service', href: '/' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8 2xl:px-16">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            <AppLogo size={36} />
            <span className="text-lg font-extrabold tracking-tight text-foreground">TripPlanner</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Itineraries built around your budget, pace and curiosity — with costs you can trust before you book.
          </p>
        </div>
        {columns?.map((col) => (
          <div key={col?.id}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{col?.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col?.items?.map((item) => (
                <li key={item?.id}>
                  <Link
                    href={item?.href}
                    className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {item?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-screen-2xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 2xl:px-16">
          <span>© 2026 TripPlanner Labs. Prices shown in USD and updated daily.</span>
          <span>Made for travelers who plan like it matters.</span>
        </div>
      </div>
    </footer>
  );
}