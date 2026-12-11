import type { Metadata } from 'next';
import { CarePage } from '@/components/direction/site';

export const metadata: Metadata = {
  title: 'H2GO Care Club | H2GO Mobile Wash',
  description: 'H2GO Care Club — Home Care Club for residential properties and Commercial Care for businesses, sites and fleets.',
};

export default function Page() {
  return <CarePage />;
}
