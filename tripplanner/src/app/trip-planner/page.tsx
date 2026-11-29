import React, { Suspense } from 'react';
import AppLayout from '@/components/AppLayout';
import Toaster from '@/components/ui/Toaster';
import PlannerWorkspace from './components/PlannerWorkspace';

export default function TripPlannerPage() {
  return (
    <AppLayout>
      <Suspense fallback={<div className="mx-auto h-96 max-w-screen-2xl animate-pulse rounded-2xl bg-muted" />}>
        <PlannerWorkspace />
      </Suspense>
      <Toaster />
    </AppLayout>
  );
}