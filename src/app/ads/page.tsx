import type { Metadata } from 'next';
import { AdsCustomersPage } from '@/components/direction/site';

export const metadata: Metadata = {
  title: 'A.D.S. Customers | H2GO Mobile Wash',
  description: 'A.D.S. is now part of H2GO — same professional crew you know and trust, backed by H2GO’s fleet, equipment and expanded services.',
};

export default function Page() {
  return <AdsCustomersPage />;
}
