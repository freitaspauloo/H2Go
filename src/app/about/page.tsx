import type { Metadata } from 'next';
import { AboutOverviewPage } from '@/components/direction/pages';

export const metadata: Metadata = {
  title: 'About H2GO Mobile Wash | One Call Does It All',
  description:
    'Learn about H2GO Mobile Wash — our 10 GPM hot-water and steam mobile systems, eco-friendly products, retained core team, H2GO Academy and 24/7/365 response.',
};

export default function Page() {
  return <AboutOverviewPage />;
}
