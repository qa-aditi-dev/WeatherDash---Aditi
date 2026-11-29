import React from 'react';
import AppLayout from '@/components/AppLayout';
import Toaster from '@/components/ui/Toaster';
import TripsWorkspace from './components/TripsWorkspace';

export default function MyTripsPage() {
  return (
    <AppLayout>
      <TripsWorkspace />
      <Toaster />
    </AppLayout>
  );
}