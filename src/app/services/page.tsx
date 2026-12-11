import type { Metadata } from 'next';
import { AllServicesDirectoryPage } from '@/components/direction/pages';

export const metadata: Metadata = {
  title: 'All Services A–Z | H2GO Mobile Wash',
  description:
    'Browse all H2GO Mobile Wash residential, shared and commercial services A to Z, filtered for homes or businesses.',
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ division?: string }>;
}) {
  const { division } = await searchParams;
  const initialDivision =
    division === 'residential' || division === 'commercial' ? division : 'all';
  return <AllServicesDirectoryPage initialDivision={initialDivision} />;
}
