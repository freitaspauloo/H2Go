import type { Metadata } from 'next';
import { SellingOrMovingInPage } from '@/components/direction/pages';

export const metadata: Metadata = {
  title: 'Selling or Moving In — Realtors & Referrals | H2GO Mobile Wash',
  description:
    'Preparing a home to sell or moving into a new property? One call to H2GO refreshes house exteriors, windows, driveways, decks and interlock.',
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  return <SellingOrMovingInPage initialReferrer={ref ?? ''} />;
}
