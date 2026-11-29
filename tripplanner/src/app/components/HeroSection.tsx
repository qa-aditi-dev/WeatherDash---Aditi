import React from 'react';
import AppImage from '@/components/ui/AppImage';
import { ShieldCheck, Wallet, CalendarCheck } from 'lucide-react';
import HeroQuickPlanForm from './HeroQuickPlanForm';
import Icon from '@/components/ui/AppIcon';


const proofPoints = [
{ id: 'proof-cost', icon: Wallet, label: 'Costs within 8% of actual spend' },
{ id: 'proof-days', icon: CalendarCheck, label: '5-day plans in under 30 seconds' },
{ id: 'proof-trust', icon: ShieldCheck, label: 'No booking fees, ever' }];


export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-foreground">
      <AppImage
        src="https://images.unsplash.com/photo-1612935727627-7ea4334ad54a"
        alt="Tropical beach with turquoise water and a wooden pier at golden hour"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70" />
      
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-foreground/30" />
      <div className="hero-glow absolute inset-0" />

      <div className="relative mx-auto grid max-w-screen-2xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24 2xl:px-16">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-background/30 bg-background/10 px-3.5 py-1.5 text-xs font-semibold text-background backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Now planning winter & spring 2027 departures
          </span>
          <h1 className="text-hero-xl mt-5 font-extrabold text-background">
            Plan the trip you can actually afford, one day at a time.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-background/85 sm:text-lg">
            Tell TripPlanner where you are headed, when, and how much you want to spend. Get a timed itinerary, a cost
            breakdown and three hotels that fit — before you book anything.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {proofPoints?.map((p) => {
              const Icon = p?.icon;
              return (
                <li key={p?.id} className="flex items-center gap-2 text-sm font-semibold text-background">
                  <Icon className="h-4 w-4 text-accent" />
                  {p?.label}
                </li>);

            })}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <HeroQuickPlanForm />
        </div>
      </div>
    </section>);

}