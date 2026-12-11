import type { Metadata } from 'next';
import { ContactPage } from '@/components/direction/pages';

export const metadata: Metadata = {
  title: 'Contact & Areas We Serve | H2GO Mobile Wash',
  description:
    'Contact H2GO Mobile Wash with 24/7/365 response, view our Southern Ontario Residential and Commercial service coverage, or request additional work as an existing customer.',
};

export default function Page() {
  return <ContactPage />;
}
