'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Compass } from 'lucide-react';
import EmptyState from '@/components/ui/EmptyState';
import PlannerForm, { type PlannerValues } from './PlannerForm';
import GeneratingSkeleton from './GeneratingSkeleton';
import PlanResults from './PlanResults';
import { generateItinerary, type GeneratedPlan } from '@/lib/tripAI';

type Phase = 'idle' | 'generating' | 'ready';

export default function PlannerWorkspace() {
  const params = useSearchParams();
  const [phase, setPhase] = useState<Phase>('idle');
  const [plan, setPlan] = useState<PlannerValues | null>(null);
  const [generated, setGenerated] = useState<GeneratedPlan | null>(null);

  const initialDestination = params.get('destination') ?? '';
  const initialStart = params.get('start') ?? '';
  const initialEnd = params.get('end') ?? '';
  const initialBudget = Number(params.get('budget')) || 2400;

  const [startedFromQuery, setStartedFromQuery] = useState(false);
  useEffect(() => {
    setStartedFromQuery(Boolean(initialDestination));
  }, [initialDestination]);

  const handleGenerate = async (values: PlannerValues) => {
    setPlan(values);
    setGenerated(null);
    setPhase('generating');
    try {
      const result = await generateItinerary(values);
      setGenerated(result);
      setPhase('ready');
      toast.success(`Itinerary ready for ${values.destination}`);
    } catch (err) {
      setPhase('idle');
      toast.error(err instanceof Error ? err.message : 'Could not generate your itinerary. Please try again.');
    }
  };

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8 2xl:px-16">
      <div className="mb-8 flex flex-col gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">AI Trip Planner</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Build your itinerary</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {startedFromQuery
            ? `We prefilled the details you entered. Adjust anything, then generate your plan.`
            : 'Fill in the details below. The more you tell us about your pace and interests, the tighter the plan.'}
        </p>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <PlannerForm
            generating={phase === 'generating'}
            onGenerate={handleGenerate}
            defaults={{
              destination: initialDestination,
              startDate: initialStart,
              endDate: initialEnd,
              budget: initialBudget,
            }}
          />
        </div>

        <div className="xl:col-span-8">
          {phase === 'idle' ? (
            <EmptyState
              icon={<Compass className="h-6 w-6" />}
              title="No itinerary generated yet"
              description="Choose a destination, set dates and a budget, then generate a day-by-day plan with cost estimates and hotels."
            />
          ) : null}
          {phase === 'generating' ? <GeneratingSkeleton /> : null}
          {phase === 'ready' && plan && generated ? (
            <PlanResults
              key={`${plan.destination}-${plan.startDate}-${plan.endDate}-${generated.days.length}-${generated.hotels[0]?.name}`}
              plan={plan}
              generated={generated}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}