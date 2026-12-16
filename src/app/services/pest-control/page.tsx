import React from 'react';
import type { Metadata } from 'next';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { SERVICES } from '@/data/services';

export const metadata: Metadata = {
  title: 'Maritime Pest Control & Ship Sanitation Service | Crest & Caliper Spares',
  description: 'IMO and WHO certified shipboard fumigation, galley and accommodation disinfestation, rodent control, and Ship Sanitation Certificate support worldwide.'
};

export default function PestControlServicePage() {
  const service = SERVICES['pest-control'];
  return <ServicePageTemplate service={service} />;
}
