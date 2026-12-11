import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DetailPage, ServicePage } from '@/components/direction/site';
import { CommercialServiceDetailPage } from '@/components/direction/pages';
import { findSubvertical, findVertical, verticals } from '@/lib/service-catalog';
import { commercialServices, findCommercialService } from '@/lib/commercial-services';

type Params = Promise<{ vertical: string; offering: string }>;

export function generateStaticParams() {
  const catalogParams = verticals.flatMap(v =>
    v.subverticals.length
      ? v.subverticals.map(s => ({ vertical: v.slug, offering: s.slug }))
      : v.offerings.map(o => ({ vertical: v.slug, offering: o.slug }))
  );
  const commercialServiceParams = commercialServices.map(s => ({
    vertical: 'commercial',
    offering: s.slug,
  }));
  return [...catalogParams, ...commercialServiceParams];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = await params;
  const v = findVertical(p.vertical);
  if (p.vertical === 'commercial') {
    const comSvc = findCommercialService(p.offering);
    if (comSvc) {
      return {
        title: `${comSvc.title} | H2GO Mobile Wash`,
        description: comSvc.description,
      };
    }
  }
  const slug = p.offering === 'retail-restaurants-automotive' ? 'retail-restaurants' : p.offering;
  const sub = v && findSubvertical(v, slug);
  const type = v?.offerings.find(o => o.slug === p.offering);
  const page = sub ?? type;
  return {
    title: page ? `${page.title} | H2GO Mobile Wash` : 'Service not found',
    description: page?.description,
  };
}

export default async function Page({ params }: { params: Params }) {
  const p = await params;
  const v = findVertical(p.vertical);
  if (!v) notFound();

  if (v.subverticals.length) {
    const comSvc = findCommercialService(p.offering);
    if (comSvc) {
      return <CommercialServiceDetailPage service={comSvc} />;
    }
    const slug = p.offering === 'retail-restaurants-automotive' ? 'retail-restaurants' : p.offering;
    const sub = findSubvertical(v, slug);
    if (!sub) notFound();
    return <ServicePage vertical={v} sub={sub} />;
  }

  const offering = v.offerings.find(o => o.slug === p.offering);
  if (!offering) notFound();
  return <DetailPage vertical={v} offering={offering} />;
}
