import type { Metadata } from 'next';
import { EmergencyPage } from '@/components/direction/pages';

export const metadata: Metadata = {
  title: 'Emergency Cleanup — 24/7/365 Response | H2GO Mobile Wash',
  description:
    'Reach H2GO Mobile Wash 24/7/365 for urgent commercial spill, flood, yard and exterior cleanup across Southern Ontario.',
};

export default function Page() {
  return <EmergencyPage />;
}
