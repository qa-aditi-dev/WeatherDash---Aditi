import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/tailwind.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'TripPlanner — AI Itineraries Built Around Your Budget',
  description:
    'TripPlanner turns your destination, dates and budget into a day-by-day itinerary with cost estimates and hotel picks.',
  icons: {
    icon: [{ url: '/assets/images/trip_planner_2-1793177091195.jpeg', type: 'image/jpeg' }],
    shortcut: [{ url: '/assets/images/trip_planner_2-1793177091195.jpeg', type: 'image/jpeg' }],
    apple: [{ url: '/assets/images/trip_planner_2-1793177091195.jpeg', type: 'image/jpeg' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>{children}

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Ftripplanne6112back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.21" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.3" /></body>
    </html>
  );
}