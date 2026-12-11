'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  Copy,
  Home,
  MapPin,
  Phone,
  Printer,
  ShieldAlert,
  Sparkles,
  Waves,
} from 'lucide-react';
import { h2go } from '@/lib/content';
import { commercialCta, residentialCta, verticals } from '@/lib/service-catalog';
import { commercialServices, type CommercialServicePageData } from '@/lib/commercial-services';
import { AdsBanner, DirectionShell, StoryCarousel } from './site';
import { AssessButton, QuoteFlow, type AssessmentContext } from './quote-flow';

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* Dedicated Commercial Service Page (P24–P28, P30–P34)                        */
/* -------------------------------------------------------------------------- */
export function CommercialServiceDetailPage({ service }: { service: CommercialServicePageData }) {
  const pageContext: AssessmentContext = {
    vertical: 'commercial',
    initialAreas: [service.title],
    areas: [service.title, ...service.highlights, 'Commercial Care'],
    locationTitle: commercialCta,
    source: `Commercial service — ${service.title}`,
  };

  return (
    <DirectionShell assessmentContext={pageContext}>
      <main id="main-content">
        {service.adsMatch && <AdsBanner />}

        <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/services/commercial">Commercial</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.title}</span>
        </nav>

        <section className="d-wrap detail-hero">
          <div>
            <Eyebrow>{service.eyebrow}</Eyebrow>
            <h1>{service.title}</h1>
            <p>{service.description}</p>
            <ul className="detail-points">
              {service.highlights.map(item => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="detail-cta-row">
              <AssessButton className="d-button" context={pageContext}>
                {commercialCta} <ArrowUpRight size={18} />
              </AssessButton>
              {service.finishingOnly && (
                <AssessButton
                  className="inline-link"
                  context={{
                    ...pageContext,
                    source: `Commercial finishing-only — ${service.title}`,
                  }}
                >
                  Already clean? Book finishing or protection only <ArrowRight size={16} />
                </AssessButton>
              )}
            </div>
            {service.sections.length > 1 && (
              <div className="on-this-page" aria-label="On this page">
                <span>On this page:</span>
                {service.sections.map(sec => (
                  <a key={sec.id} href={`#${sec.id}`}>
                    {sec.heading}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="detail-photo">
            <Image src={service.image} alt={service.title} fill sizes="(min-width:800px) 50vw,100vw" priority />
          </div>
        </section>

        <section className="d-wrap d-section page-sections-band">
          <div className="page-sections-grid">
            {service.sections.map(sec => (
              <article key={sec.id} id={sec.id} className="page-section-card">
                <h2>{sec.heading}</h2>
                <p>{sec.summary}</p>
                <ul>
                  {sec.points.map(pt => (
                    <li key={pt}>
                      <Check size={15} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="d-wrap d-section served-band">
          <div className="section-heading">
            <div>
              <Eyebrow>Who uses this service</Eyebrow>
              <h2>
                Built for <span className="highlight-text">commercial sites.</span>
              </h2>
            </div>
            <p>Explore how {service.title.toLowerCase()} fits into your property or operation.</p>
          </div>
          <div className="pill-link-grid">
            {service.servedGroups.map(group => (
              <Link key={group.href} href={group.href} className="pill-link-card">
                <span>{group.label}</span>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </section>

        <section className="d-wrap d-section detail-content">
          <div>
            <Eyebrow>Why H2GO</Eyebrow>
            <h2>
              One call. <span className="highlight-text">Wash to finish.</span>
            </h2>
            <p>
              High-flow 10 GPM hot water and steam, eco-friendly biodegradable detergents matched to the surface, and a
              retained core team assessed on every scope. We schedule around tenants, shifts and operating hours.
            </p>
            <div className="faq-list">
              <details>
                <summary>How is a commercial site assessment planned?</summary>
                <p>
                  Share your location, surfaces and operating windows. We review access, water supply, runoff
                  considerations and scope before confirming pricing for your approval.
                </p>
              </details>
              <details>
                <summary>Can this be part of a recurring Commercial Care plan?</summary>
                <p>
                  Yes. Commercial Care combines agreed recurring visits with shift-end progress reports and documented
                  service history per location (Maintenance Facts).
                </p>
              </details>
              <details>
                <summary>Do you work outside business hours?</summary>
                <p>
                  Yes — overnight, early-morning and weekend shifts are scheduled as needed, and you can reach H2GO with
                  24/7/365 response for urgent needs.
                </p>
              </details>
            </div>
          </div>
          <QuoteFlow
            key={service.slug}
            vertical="commercial"
            areas={[service.title, ...service.highlights, 'Commercial Care']}
            initialAreas={[service.title]}
            locationTitle={commercialCta}
            source={pageContext.source}
          />
        </section>

        <section className="d-wrap care-banner">
          <div>
            <Eyebrow>H2GO Care Club · Commercial Care</Eyebrow>
            <p>
              Ongoing exterior maintenance tailored to each location, with shift-end progress reports and documented
              service history.
            </p>
          </div>
          <Link className="d-button" href="/care#commercial-care">
            Explore Commercial Care <ArrowUpRight size={18} />
          </Link>
        </section>

        {service.relatedServices.length > 0 && (
          <section className="d-wrap related-section">
            <Eyebrow>Related services</Eyebrow>
            <h2>
              Coordinate more <span className="highlight-text">in one visit.</span>
            </h2>
            <div>
              {service.relatedServices.map(rel => (
                <Link key={rel.href} href={rel.href}>
                  {rel.label}
                  <ArrowUpRight size={20} />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </DirectionShell>
  );
}

/* -------------------------------------------------------------------------- */
/* P5 — Our Work (/our-work)                                                  */
/* -------------------------------------------------------------------------- */
export function OurWorkPage() {
  return (
    <DirectionShell assessmentContext={{ source: 'Our Work page' }}>
      <main id="main-content">
        <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Our Work</span>
        </nav>

        <section className="d-wrap d-section page-intro">
          <Eyebrow>Our Work</Eyebrow>
          <h1>
            Real properties. <span className="highlight-text">Documented results.</span>
          </h1>
          <p className="page-lead">
            From residential patios and ten-acre homes to golf clubs, hospitals and commercial fleets across Southern
            Ontario — see how H2GO plans and delivers wash-to-finish work.
          </p>
        </section>

        {/* Featured Case Study: Hamilton Golf & Country Club (Brief §2.6 model) */}
        <section className="d-wrap d-section case-study-section" id="hamilton-golf">
          <div className="case-study-card">
            <div className="case-study-media">
              <Image
                src="/h2go/patio.jpg"
                alt="Hamilton Golf & Country Club patio and walkway restoration"
                fill
                sizes="(min-width:900px) 48vw, 100vw"
              />
            </div>
            <div className="case-study-body">
              <Eyebrow>Featured Case Study · Hospitality &amp; Recreation</Eyebrow>
              <h2>Hamilton Golf &amp; Country Club</h2>
              <p className="case-study-lead">
                Multi-year seasonal patio care, rear-patio interlock restoration and winter shrink wrapping for one of
                Ontario’s premier golf &amp; country clubs.
              </p>

              <div className="case-study-grid">
                <div>
                  <h3>Customer need</h3>
                  <p>
                    Keep high-visibility clubhouse patios, walkways and outdoor member seating clean, safe and ready for
                    each golf season — while protecting seasonal furniture through winter.
                  </p>
                </div>
                <div>
                  <h3>Work completed</h3>
                  <ul>
                    <li>
                      <Check size={15} />
                      <span>Spring patio &amp; walkway cleaning (2024, 2025)</span>
                    </li>
                    <li>
                      <Check size={15} />
                      <span>
                        May 2026 rear-patio restoration: deep wash, lifted brick re-lay, firepit steps, polymeric sand
                        and non-slip sealer
                      </span>
                    </li>
                    <li>
                      <Check size={15} />
                      <span>Seasonal shrink wrapping for outdoor furniture &amp; structures (2023, 2024, 2026)</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="case-study-note">
                <strong>Results &amp; next phase:</strong> Restored interlock stability and slip-resistant finish ready
                for peak member traffic. Ongoing Commercial Care is currently being planned with the club team.
              </div>

              <div className="case-study-links">
                <span>Related services:</span>
                <Link href="/services/residential/interlock-restoration-repair">Interlock Restoration &amp; Repair</Link>
                <Link href="/services/residential/shrink-wrapping">Shrink Wrapping</Link>
                <Link href="/services/commercial/hospitality-recreation">Hospitality &amp; Recreation</Link>
              </div>

              <div className="case-study-cta">
                <AssessButton
                  className="d-button"
                  context={{
                    vertical: 'commercial',
                    family: 'hospitality-recreation',
                    initialAreas: [],
                    locationTitle: commercialCta,
                    source: 'Case study — Hamilton Golf & Country Club',
                  }}
                >
                  {commercialCta} <ArrowUpRight size={18} />
                </AssessButton>
              </div>
            </div>
          </div>
        </section>

        <StoryCarousel first={0} />

        <section className="d-wrap d-section gallery-section">
          <div className="section-heading">
            <div>
              <Eyebrow>Across Southern Ontario</Eyebrow>
              <h2>
                Homes, sites &amp; <span className="highlight-text">fleets.</span>
              </h2>
            </div>
            <p>Every project is assessed for surface type, access, water supply and finish requirements.</p>
          </div>
          <div className="work-gallery">
            {[
              { title: 'Residential house & driveway refresh', tag: 'Residential', img: '/h2go/house-wash.jpg', href: '/services/residential/house-washing' },
              { title: 'Interlock sanding, repairs & sealing', tag: 'Wash to finish', img: '/h2go/interlock.jpg', href: '/services/residential/interlock-restoration-repair' },
              { title: 'Underground parking garage deep wash', tag: 'Commercial', img: '/h2go/parking-garage.jpg', href: '/services/commercial/parking-garages' },
              { title: 'Deck & fence restoration', tag: 'Residential', img: '/h2go/deck-after.jpg', href: '/services/residential/deck-patio-power-washing' },
              { title: 'Campus & institutional exteriors', tag: 'Institutional', img: '/h2go/mcmaster.jpg', href: '/services/commercial/municipal-institutional' },
              { title: 'Mobile fleet washing on site', tag: 'Fleet', img: '/h2go/fleet.jpg', href: '/services/commercial/fleet-washing' },
            ].map(item => (
              <Link key={item.title} href={item.href} className="work-tile">
                <Image src={item.img} alt={item.title} fill sizes="(min-width:800px) 33vw, 100vw" />
                <div className="market-shade" />
                <div className="work-tile-copy">
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </DirectionShell>
  );
}

/* -------------------------------------------------------------------------- */
/* P6 — About (/about)                                                        */
/* -------------------------------------------------------------------------- */
export function AboutOverviewPage() {
  return (
    <DirectionShell assessmentContext={{ source: 'About page' }}>
      <main id="main-content">
        <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">About</span>
        </nav>

        <section className="d-wrap detail-hero">
          <div>
            <Eyebrow>About H2GO Mobile Wash</Eyebrow>
            <h1>
              One call <span className="highlight-text">does it all.</span>
            </h1>
            <p>
              Based in Grimsby and serving homeowners and commercial buyers across Southern Ontario, H2GO coordinates
              exterior washing, restoration, sanding, sealing, staining, coatings and ongoing care through one familiar
              team.
            </p>
            <div className="detail-cta-row">
              <AssessButton className="d-button" context={{ source: 'About page — Free assessment' }}>
                Request a FREE Assessment <ArrowUpRight size={18} />
              </AssessButton>
              <Link className="inline-link" href="/contact#areas-we-serve">
                See Areas We Serve <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="detail-photo">
            <Image src="/h2go/crew-1.jpg" alt="H2GO Mobile Wash crew at work" fill sizes="(min-width:800px) 50vw,100vw" priority />
          </div>
        </section>

        <section className="d-wrap d-section page-sections-band">
          <div className="page-sections-grid">
            <article className="page-section-card" id="method">
              <Waves size={24} className="card-icon" />
              <h2>Method &amp; Equipment</h2>
              <p>
                H2GO’s proprietary mobile wash system pairs 10 GPM hot water and steam with eco-friendly, biodegradable
                cleaning products matched to each surface.
              </p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>10 GPM hot water &amp; steam — effective cleaning without unnecessary surface pressure</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Eco-friendly, biodegradable products with pre- and post-wash landscaping rinses</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Most services delivered by H2GO crews, with selected specialist finishes coordinated through trusted partners</span>
                </li>
              </ul>
            </article>

            <article className="page-section-card" id="people">
              <Sparkles size={24} className="card-icon" />
              <h2>Our People &amp; H2GO Academy</h2>
              <p>
                Consistent results come from trained people who know how every surface behaves before the trigger is
                pulled.
              </p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>Retained core team committed to consistent delivery standards across homes and commercial sites</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Technicians develop skills through the H2GO Academy (actively being built alongside our field operations)</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Practical assessment and scope-specific authorization before a technician takes on a given scope</span>
                </li>
              </ul>
            </article>

            <article className="page-section-card" id="response">
              <Clock size={24} className="card-icon" />
              <h2>24/7/365 Response</h2>
              <p>
                Whether you’re planning spring home care, coordinating a commercial site shutdown or facing an urgent
                spill, H2GO is reachable around the clock.
              </p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>Call {h2go.phone} any time — we receive your request, assess the situation and plan attendance</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Free site or home assessment to confirm scope, cadence and pricing before work begins</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>No automatic enrolment in ongoing plans — customers choose one-time or Care Club</span>
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section className="d-wrap d-section">
          <div className="section-heading">
            <div>
              <Eyebrow>More about H2GO</Eyebrow>
              <h2>
                Explore our <span className="highlight-text">company pages.</span>
              </h2>
            </div>
          </div>
          <div className="pill-link-grid">
            {[
              { label: 'Who We Are', href: '/about/who-we-are' },
              { label: 'Our Team', href: '/about/our-team' },
              { label: 'Reviews', href: '/about/reviews' },
              { label: 'FAQs', href: '/about/faqs' },
              { label: 'Careers', href: '/about/careers' },
              { label: 'Our Work & Case Studies', href: '/our-work' },
              { label: 'A.D.S. Customers', href: '/ads' },
              { label: 'Contact & Areas We Serve', href: '/contact' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="pill-link-card">
                <span>{item.label}</span>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </DirectionShell>
  );
}

/* -------------------------------------------------------------------------- */
/* P7 — Contact & Areas We Serve (/contact)                                   */
/* -------------------------------------------------------------------------- */
export function ContactPage() {
  return (
    <DirectionShell assessmentContext={{ source: 'Contact page' }}>
      <main id="main-content">
        <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Contact</span>
        </nav>

        <section className="d-wrap d-section">
          <div className="contact-panel">
            <div>
              <Eyebrow>Contact H2GO</Eyebrow>
              <h1>
                Let’s plan your <span className="highlight-text">next visit.</span>
              </h1>
              <p>
                Reach H2GO any time — 24/7/365 response — or start your free home or commercial site assessment here.
              </p>

              <div className="contact-meta-list">
                <a href={h2go.phoneHref} className="contact-phone">
                  <Phone size={20} />
                  {h2go.phone}
                </a>
                <a href={`mailto:${h2go.email}`} className="contact-email">
                  {h2go.email}
                </a>
                <p className="contact-address">
                  <MapPin size={16} />
                  {h2go.address}
                </p>
              </div>

              <div className="existing-customer-box" id="existing-customer">
                <Eyebrow>Existing customers</Eyebrow>
                <h3>Existing customer? Request more work.</h3>
                <p>
                  Already worked with H2GO or part of Home Care Club / Commercial Care? Tell us what else your property
                  needs and we’ll add it to your plan or schedule a visit.
                </p>
                <AssessButton
                  className="d-button"
                  context={{ source: 'Contact page — Existing customer request' }}
                >
                  Request additional work <ArrowUpRight size={18} />
                </AssessButton>
              </div>
            </div>

            <QuoteFlow id="contact-page-quote" source="Contact page form" />
          </div>
        </section>

        {/* Areas We Serve (Nov 26 confirmed coverage rules) */}
        <section className="d-wrap d-section areas-section" id="areas-we-serve">
          <div className="section-heading">
            <div>
              <Eyebrow>Areas We Serve</Eyebrow>
              <h2>
                Where H2GO <span className="highlight-text">operates.</span>
              </h2>
            </div>
            <p>
              Coverage depends on the service and division. Address autocomplete helps identify your location — our team
              confirms coverage and scheduling during assessment.
            </p>
          </div>

          <div className="coverage-grid">
            <article className="coverage-card">
              <span className="coverage-tag">
                <Home size={15} /> Residential Core
              </span>
              <h3>Niagara, Hamilton, Halton &amp; Brant</h3>
              <p>Regular residential service and Home Care Club core area:</p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>
                    <strong>Niagara:</strong> Grimsby, Lincoln / Beamsville, St. Catharines, Niagara-on-the-Lake,
                    Niagara Falls, Thorold, Pelham / Fonthill, Welland, Fort Erie
                  </span>
                </li>
                <li>
                  <Check size={15} />
                  <span>
                    <strong>Hamilton:</strong> Hamilton, Ancaster, Dundas, Stoney Creek, Waterdown
                  </span>
                </li>
                <li>
                  <Check size={15} />
                  <span>
                    <strong>Halton &amp; Brant:</strong> Burlington, Oakville, Brantford &amp; Brant County
                  </span>
                </li>
              </ul>
            </article>

            <article className="coverage-card">
              <span className="coverage-tag">
                <MapPin size={15} /> Residential Travel Review
              </span>
              <h3>Extended Residential Cities</h3>
              <p>
                Homeowners in <strong>Cambridge, Kitchener, Waterloo, Mississauga and Toronto</strong> can contact us
                now:
              </p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>These cities sit outside our standard Residential core area.</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>
                    Every request is reviewed individually — suitable projects may be accepted after the spring rush
                    when there are openings to travel.
                  </span>
                </li>
                <li>
                  <Check size={15} />
                  <span>No travel availability or exact date is promised until your project is reviewed.</span>
                </li>
              </ul>
            </article>

            <article className="coverage-card">
              <span className="coverage-tag">
                <Building2 size={15} /> Commercial &amp; Fleet
              </span>
              <h3>Wider Southern Ontario Commercial</h3>
              <p>Commercial coverage extends further for buildings, facilities, plazas and multi-site portfolios:</p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>
                    <strong>Commercial Core:</strong> Niagara, Hamilton, Burlington, Oakville, Brantford, plus{' '}
                    <strong>Toronto, Mississauga and Waterloo Region (Kitchener, Waterloo, Cambridge)</strong>.
                  </span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Farther commercial projects across Southern Ontario are assessed case by case.</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>
                    <strong>Fleet Washing:</strong> Operates within a tighter routine local footprint — share your yard
                    location and we’ll confirm fit.
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </section>
      </main>
    </DirectionShell>
  );
}

/* -------------------------------------------------------------------------- */
/* P8 — Emergency (/emergency)                                                */
/* -------------------------------------------------------------------------- */
export function EmergencyPage() {
  return (
    <DirectionShell
      assessmentContext={{
        vertical: 'commercial',
        locationTitle: 'Tell us about the urgent cleanup',
        source: 'Emergency page — 24/7/365 response',
      }}
    >
      <main id="main-content">
        <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Emergency</span>
        </nav>

        <section className="d-wrap d-section emergency-hero">
          <div className="emergency-banner-card">
            <Eyebrow>24/7/365 Response · Urgent Cleanup</Eyebrow>
            <h1>
              Urgent cleanup? <span className="highlight-text">Reach H2GO any time.</span>
            </h1>
            <p>
              Customers can reach H2GO 24 hours a day, 365 days a year. We receive your request, assess the situation
              and plan the response. Calling first is the fastest way to connect with our team for time-sensitive
              commercial or residential incidents.
            </p>
            <div className="emergency-actions">
              <a className="d-button emergency-call-btn" href={h2go.phoneHref}>
                <Phone size={18} /> Call {h2go.phone} now
              </a>
              <AssessButton
                className="d-button is-secondary"
                context={{
                  vertical: 'commercial',
                  locationTitle: 'Log an urgent cleanup request',
                  source: 'Emergency page — Online request',
                }}
              >
                Submit incident details online <ArrowUpRight size={18} />
              </AssessButton>
            </div>
            <p className="emergency-disclaimer">
              <ShieldAlert size={15} /> 24/7/365 response means you can reach H2GO at any time; attendance and timing
              are planned once the situation, safety requirements and access are assessed (no guaranteed attendance
              time).
            </p>
          </div>
        </section>

        <section className="d-wrap d-section page-sections-band">
          <div className="page-sections-grid">
            <article className="page-section-card" id="businesses">
              <Eyebrow>Primary · Commercial &amp; Fleet</Eyebrow>
              <h2>Commercial Emergency Cleaning</h2>
              <p>
                Rapidly assessed exterior and facility wash response for property managers, logistics yards, industrial
                sites, hospitals and municipalities.
              </p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>Surface spills, oil and grease incidents, and yard or loading-dock cleanups</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Flood and water-event exterior/garage cleanup</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Urgent graffiti removal or event-driven liquid-air equipment deicing</span>
                </li>
              </ul>
            </article>

            <article className="page-section-card" id="homes">
              <Eyebrow>Residential · Assessed Scope</Eyebrow>
              <h2>Home Emergency Cleanup</h2>
              <p>
                Assessed exterior wash support for homeowners dealing with weather events, storm residue or post-fire
                exterior soot.
              </p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>Flood, storm and exterior mud/silt washdown</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Post-fire exterior soot and smoke-residue washing</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Note: exterior washing scope (does not include debris haul-away or structural restoration)</span>
                </li>
              </ul>
            </article>

            <article className="page-section-card" id="what-we-bring">
              <Eyebrow>Capabilities</Eyebrow>
              <h2>What We Bring</h2>
              <p>Self-contained mobile wash trucks equipped to start work even when site utilities are limited.</p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>10 GPM hot-water and steam mobile wash systems</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>On-board water supply for remote yards or disrupted sites</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Contaminant and runoff management planned within assessed job scope</span>
                </li>
              </ul>
            </article>
          </div>
        </section>
      </main>
    </DirectionShell>
  );
}

/* -------------------------------------------------------------------------- */
/* P44 — All Services A–Z Directory (/services)                               */
/* -------------------------------------------------------------------------- */
type DirectoryDivision = 'all' | 'residential' | 'commercial';

type DirectoryEntry = {
  title: string;
  description: string;
  href: string;
  division: 'residential' | 'commercial' | 'shared';
  category: string;
};

const SHARED_RES_SLUGS = new Set([
  'solar-panel-cleaning',
  'concrete-cleaning-sealing',
  'interlock-restoration-repair',
  'asphalt-sealing-repairs',
  'deck-patio-power-washing',
  'shrink-wrapping',
  'boats-rvs-docks',
  'stain-removal-treatments',
]);

function buildDirectoryEntries(): DirectoryEntry[] {
  const res = verticals.find(v => v.slug === 'residential');
  const resEntries: DirectoryEntry[] = (res?.offerings ?? [])
    .filter(o => o.slug !== 'driveways' && o.slug !== 'fence-power-washing')
    .map(o => ({
      title: o.title,
      description: o.description,
      href: `/services/residential/${o.slug}`,
      division: SHARED_RES_SLUGS.has(o.slug) ? 'shared' : 'residential',
      category: SHARED_RES_SLUGS.has(o.slug) ? 'Homes & Businesses' : 'Residential',
    }));

  const comEntries: DirectoryEntry[] = [
    {
      title: 'Parking Garage & Lot Cleaning',
      description: 'Deep & maintenance cleaning, sweeping, power flushing, catch basins, drains and separators.',
      href: '/services/commercial/parking-garages',
      division: 'commercial',
      category: 'Commercial Service',
    },
    ...commercialServices.map(s => ({
      title: s.title,
      description: s.description,
      href: `/services/commercial/${s.slug}`,
      division: 'commercial' as const,
      category: 'Commercial Service',
    })),
  ];

  return [...resEntries, ...comEntries].sort((a, b) => a.title.localeCompare(b.title));
}

export function AllServicesDirectoryPage({ initialDivision = 'all' }: { initialDivision?: DirectoryDivision }) {
  const [filter, setFilter] = useState<DirectoryDivision>(initialDivision);
  const allEntries = buildDirectoryEntries();
  const visible = allEntries.filter(entry => {
    if (filter === 'all') return true;
    if (filter === 'residential') return entry.division === 'residential' || entry.division === 'shared';
    return entry.division === 'commercial' || entry.division === 'shared';
  });

  const comGroups = verticals.find(v => v.slug === 'commercial')?.subverticals ?? [];

  return (
    <DirectionShell assessmentContext={{ source: 'All Services A–Z Directory' }}>
      <main id="main-content">
        <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">All Services (A–Z)</span>
        </nav>

        <section className="d-wrap d-section page-intro">
          <Eyebrow>Service Directory</Eyebrow>
          <h1>
            All H2GO Services <span className="highlight-text">A to Z.</span>
          </h1>
          <p className="page-lead">
            Browse every residential, shared and commercial wash-to-finish service in one place, or filter by Homes or
            Businesses.
          </p>

          <div className="directory-filters" role="tablist" aria-label="Filter services by division">
            {(
              [
                { id: 'all', label: `All Services (${allEntries.length})` },
                { id: 'residential', label: 'Homes (Residential)' },
                { id: 'commercial', label: 'Businesses (Commercial)' },
              ] as const
            ).map(tab => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={filter === tab.id ? 'mega-tab is-selected' : 'mega-tab'}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="directory-grid">
            {visible.map(item => (
              <Link key={`${item.href}-${item.title}`} href={item.href} className="directory-card">
                <span className="directory-badge">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="directory-go">
                  View service <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="d-wrap d-section">
          <div className="section-heading">
            <div>
              <Eyebrow>Commercial · By Business Type</Eyebrow>
              <h2>
                Browse by <span className="highlight-text">property type.</span>
              </h2>
            </div>
            <p>Ten commercial business groups plus Specialty for unusual or one-off jobs.</p>
          </div>
          <div className="pill-link-grid">
            {comGroups.map(group => (
              <Link key={group.slug} href={`/services/commercial/${group.slug}`} className="pill-link-card">
                <span>{group.title}</span>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </section>

        <section className="d-wrap d-section">
          <div className="section-heading">
            <div>
              <Eyebrow>Programs &amp; Landings</Eyebrow>
              <h2>
                More ways <span className="highlight-text">to work with H2GO.</span>
              </h2>
            </div>
          </div>
          <div className="pill-link-grid">
            <Link href="/care" className="pill-link-card">
              <span>H2GO Care Club (Home &amp; Commercial)</span>
              <ArrowUpRight size={18} />
            </Link>
            <Link href="/selling-or-moving-in" className="pill-link-card">
              <span>Selling or Moving In (Realtors &amp; Referrals)</span>
              <ArrowUpRight size={18} />
            </Link>
            <Link href="/emergency" className="pill-link-card">
              <span>Emergency 24/7/365 Response</span>
              <ArrowUpRight size={18} />
            </Link>
            <Link href="/ads" className="pill-link-card">
              <span>A.D.S. Customers</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </DirectionShell>
  );
}

/* -------------------------------------------------------------------------- */
/* P23 — Selling or Moving In (/selling-or-moving-in)                         */
/* -------------------------------------------------------------------------- */
export function SellingOrMovingInPage({ initialReferrer = '' }: { initialReferrer?: string }) {
  const [referrer, setReferrer] = useState(initialReferrer);
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/selling-or-moving-in${referrer.trim() ? `?ref=${encodeURIComponent(referrer.trim())}` : ''}`
      : '/selling-or-moving-in';

  function copyLink() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopyState('copied');
    setTimeout(() => setCopyState('idle'), 2500);
  }

  return (
    <DirectionShell
      assessmentContext={{
        vertical: 'residential',
        locationTitle: residentialCta,
        source: referrer.trim()
          ? `Selling or Moving In — Referred by: ${referrer.trim()}`
          : 'Selling or Moving In page',
      }}
    >
      <main id="main-content">
        <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/services/residential">Residential</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Selling or Moving In</span>
        </nav>

        <section className="d-wrap detail-hero">
          <div>
            <Eyebrow>Residential · Selling, Moving In &amp; Realtors</Eyebrow>
            <h1>
              First impressions that <span className="highlight-text">stand out.</span>
            </h1>
            <p>
              Preparing a home for listing photos and open houses, or starting fresh after possession day — H2GO
              coordinates exterior washing, windows, driveways, decks and interlock in one call.
            </p>
            <div className="detail-cta-row">
              <AssessButton
                className="d-button"
                context={{
                  vertical: 'residential',
                  initialAreas: ['House washing', 'Window cleaning & films'],
                  locationTitle: residentialCta,
                  source: referrer.trim()
                    ? `Selling or Moving In — Referred by: ${referrer.trim()}`
                    : 'Selling or Moving In hero',
                }}
              >
                {residentialCta} <ArrowUpRight size={18} />
              </AssessButton>
              <a className="inline-link" href="#realtors">
                For Realtors &amp; Referrals <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="detail-photo">
            <Image src="/h2go/house.jpg" alt="Freshly washed residential home exterior" fill sizes="(min-width:800px) 50vw,100vw" priority />
          </div>
        </section>

        <section className="d-wrap d-section page-sections-band">
          <div className="page-sections-grid">
            <article className="page-section-card" id="selling">
              <Eyebrow>For Sellers</Eyebrow>
              <h2>Preparing to Sell</h2>
              <p>Lift curb appeal before photography, staging and showings without managing multiple contractors.</p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>House washing (siding, brick, stucco &amp; trim) and exterior/interior windows</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Driveway, walkway, interlock and front-entry washing &amp; restoration</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Deck, patio and fence refresh — share your target listing date when you enquire</span>
                </li>
              </ul>
            </article>

            <article className="page-section-card" id="moving-in">
              <Eyebrow>For Buyers</Eyebrow>
              <h2>Moving In</h2>
              <p>Start life in your new home with clean siding, windows, gutters and outdoor living areas.</p>
              <ul>
                <li>
                  <Check size={15} />
                  <span>Full exterior wash, gutters cleared and windows sparkling before or right after move-in</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Concrete, interlock or asphalt sealing to protect your new investment</span>
                </li>
                <li>
                  <Check size={15} />
                  <span>Ask about Home Care Club for easy year-round exterior upkeep</span>
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* For Realtors & Content Creators (Brief §5) */}
        <section className="d-wrap d-section" id="realtors">
          <div className="realtor-panel">
            <div>
              <Eyebrow>For Realtors &amp; Referrals</Eyebrow>
              <h2>
                Easy to share with <span className="highlight-text">every client.</span>
              </h2>
              <p>
                Realtors and local creators can share a direct link or have clients enter your name below. Standard
                booking, scope approval and referral tracking run directly through H2GO — no separate portal required.
              </p>

              <div className="realtor-tools">
                <label className="realtor-input-label">
                  Referred by (Realtor or Creator name)
                  <input
                    type="text"
                    value={referrer}
                    onChange={e => setReferrer(e.target.value)}
                    placeholder="e.g. Jane Smith, Royal LePage"
                  />
                </label>
                <div className="realtor-btn-row">
                  <button type="button" className="d-button" onClick={copyLink}>
                    <Copy size={16} /> {copyState === 'copied' ? 'Referral link copied!' : 'Copy shareable link'}
                  </button>
                  <button type="button" className="d-button is-secondary" onClick={() => window.print()}>
                    <Printer size={16} /> Print 1-page summary
                  </button>
                </div>
              </div>
            </div>

            <QuoteFlow
              id="selling-quote"
              vertical="residential"
              initialAreas={['House washing', 'Window cleaning & films']}
              locationTitle={residentialCta}
              source={
                referrer.trim()
                  ? `Selling or Moving In — Referred by: ${referrer.trim()}`
                  : 'Selling or Moving In form'
              }
            />
          </div>
        </section>
      </main>
    </DirectionShell>
  );
}
