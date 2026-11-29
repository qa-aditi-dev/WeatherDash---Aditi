'use client';

import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';
import type { ItineraryDay } from '@/lib/tripData';
import type { GeneratedPlan } from '@/lib/tripAI';
import type { PlannerValues } from './PlannerForm';
import PlanSummaryStats from './PlanSummaryStats';
import CostCharts from './CostChartsLoader';
import ItineraryTimeline from './ItineraryTimeline';
import HotelRecommendations from './HotelRecommendations';
import SaveTripBar from './SaveTripBar';

function dayTotal(day: ItineraryDay) {
  return day.activities.reduce((sum, a) => sum + a.cost, 0);
}

export default function PlanResults({ plan, generated }: { plan: PlannerValues; generated: GeneratedPlan }) {
  const [days, setDays] = useState<ItineraryDay[]>(generated.days);
  const hotels = generated.hotels;
  const [selectedHotel, setSelectedHotel] = useState<string>(hotels[0].id);
  const [saved, setSaved] = useState(false);

  const nights = generated.nights;
  const hotel = hotels.find((h) => h.id === selectedHotel) ?? hotels[0];
  const lodging = hotel.nightly * nights;
  const activityTotal = days.reduce((s, d) => s + dayTotal(d), 0);

  const breakdown = useMemo(() => {
    const food = days.reduce(
      (s, d) => s + d.activities.filter((a) => a.category === 'Food').reduce((x, a) => x + a.cost, 0),
      0
    );
    const transit = days.reduce(
      (s, d) => s + d.activities.filter((a) => a.category === 'Transit').reduce((x, a) => x + a.cost, 0),
      0
    );
    const activities = activityTotal - food - transit;
    const flights = plan.includeFlights ? generated.flightCostPerPerson * plan.travelers : 0;
    const buffer = Math.round((lodging + food + activities + transit) * 0.08);
    return { lodging, food, activities, transit, flights, buffer };
  }, [days, activityTotal, lodging, plan.includeFlights, plan.travelers, generated.flightCostPerPerson]);

  const total = breakdown.lodging + breakdown.food + breakdown.activities + breakdown.transit + breakdown.flights + breakdown.buffer;
  const remaining = plan.budget - Math.round(total);

  const regenerateDay = (dayId: string) => {
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? {
              ...d,
              activities: [...d.activities].reverse().map((a, i) => ({ ...a, time: d.activities[i].time })),
            }
          : d
      )
    );
    toast.success('Day reshuffled with a different activity order');
  };

  const removeActivity = (dayId: string, activityId: string) => {
    setDays((prev) =>
      prev.map((d) => (d.id === dayId ? { ...d, activities: d.activities.filter((a) => a.id !== activityId) } : d))
    );
    toast.success('Activity removed — costs updated');
  };

  const handleSave = () => {
    // Backend integration: persist trip to the user's account.
    setSaved(true);
    toast.success(`${plan.destination} saved to My Trips`);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <SaveTripBar
        destination={plan.destination}
        saved={saved}
        total={Math.round(total)}
        budget={plan.budget}
        onSave={handleSave}
      />

      <PlanSummaryStats
        plan={plan}
        total={Math.round(total)}
        remaining={remaining}
        nights={nights}
        activityCount={days.reduce((s, d) => s + d.activities.length, 0)}
      />

      <CostCharts
        breakdown={breakdown}
        dailySpend={days.map((d) => ({ id: d.id, label: `Day ${d.day}`, value: dayTotal(d) }))}
      />

      <ItineraryTimeline days={days} onRegenerate={regenerateDay} onRemoveActivity={removeActivity} />

      <HotelRecommendations
        hotels={hotels}
        selectedId={selectedHotel}
        nights={nights}
        onSelect={(id) => {
          setSelectedHotel(id);
          const h = hotels.find((x) => x.id === id);
          if (h) toast.success(`${h.name} selected — lodging updated to $${(h.nightly * nights).toLocaleString('en-US')}`);
        }}
      />
    </div>
  );
}