import React from 'react';
import type { Metadata } from 'next';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { SERVICES } from '@/data/services';

export const metadata: Metadata = {
  title: 'Marine Cargo Hold Cleaning & Preparation | Crest & Caliper Spares',
  description: 'High-pressure hydro-blasting, chemical washing, descaling, and MARPOL Annex V compliant cargo hold preparation for grain-clean and IMSBC inspections.'
};

export default function CargoHoldCleaningServicePage() {
  const service = SERVICES['cargo-hold-cleaning'];
  return <ServicePageTemplate service={service} />;
}
