import type { Metadata } from 'next';
import { OurWorkPage } from '@/components/direction/pages';

export const metadata: Metadata = {
  title: 'Our Work & Case Studies | H2GO Mobile Wash',
  description:
    'Explore H2GO Mobile Wash case studies and project results across Southern Ontario, including Hamilton Golf & Country Club, residential transformations and commercial fleets.',
};

export default function Page() {
  return <OurWorkPage />;
}
