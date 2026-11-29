import React from 'react';
import AppLayout from '@/components/AppLayout';
import Toaster from '@/components/ui/Toaster';
import HeroSection from './components/HeroSection';
import DestinationsExplorer from './components/DestinationsExplorer';
import HowItWorks from './components/HowItWorks';
import SampleItineraryPreview from './components/SampleItineraryPreview';
import TestimonialsSection from './components/TestimonialsSection';
import FinalCta from './components/FinalCta';

export default function LandingPage() {
  return (
    <AppLayout>
      <HeroSection />
      <DestinationsExplorer />
      <HowItWorks />
      <SampleItineraryPreview />
      <TestimonialsSection />
      <FinalCta />
      <Toaster />
    </AppLayout>
  );
}