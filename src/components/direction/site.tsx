'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Check, Menu, X, Play, Plus, Phone, Leaf, Clock, Waves, Home, Building2, User, Receipt } from 'lucide-react';
import { h2go } from '@/lib/content';
import { commercialCta, residentialCta, verticals, serviceHref, type Vertical, type Offering, type SubVertical } from '@/lib/service-catalog';
import {
  commercialByBusinessItems,
  commercialByServiceGroups,
  commercialSharedRoutes,
  residentialMenuAlso,
  residentialMenuGroups,
} from '@/lib/navigation';
import { VideoBackground } from '@/components/video-background';
import { AssessmentProvider, AssessButton, HeroPrompt, LocationAutocomplete, QuoteFlow, useAssessmentRequest, type AssessmentContext } from './quote-flow';
import './site.css';
import './polish.css';

const aboutLinks = [
  { href: '/about', label: 'About H2GO' },
  { href: '/about/who-we-are', label: 'Who We Are' },
  { href: '/about/our-team', label: 'Our Team' },
  { href: '/about/reviews', label: 'Reviews' },
  { href: '/about/faqs', label: 'FAQs' },
  { href: '/about/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact & Areas We Serve' },
];

// Per Brief §7: Login and Pay sit as small header/footer links only once each customer journey is demonstrated and accepted.
const SHOW_CUSTOMER_PORTAL_UTILITIES = false;
const utilityLinks = [
  { href: '#login', label: 'Customer login', icon: User },
  { href: '#pay', label: 'Pay an invoice', icon: Receipt },
];

type OpenPanel = 'residential' | 'commercial' | 'about' | null;
type CommercialTab = 'service' | 'business';

/** One header for every page. `overlay` lets it sit clear over the homepage film until the hero scrolls away. */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [panel, setPanel] = useState<OpenPanel>(null);
  const [commercialTab, setCommercialTab] = useState<CommercialTab>('service');
  const [mobileCommercialTab, setMobileCommercialTab] = useState<CommercialTab>('service');
  const [past, setPast] = useState(false);
  const openAssessment = useAssessmentRequest();
  const path = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const serviceTabRef = useRef<HTMLButtonElement>(null);
  const businessTabRef = useRef<HTMLButtonElement>(null);

  const closeAll = () => {
    setMobileOpen(false);
    setPanel(null);
  };

  const isResidential =
    path === '/services/residential' ||
    path.startsWith('/services/residential/') ||
    path === '/selling-or-moving-in';
  const isCommercial =
    path === '/services/commercial' ||
    path.startsWith('/services/commercial/') ||
    path === '/emergency';
  const isCare = path === '/care';
  const isOurWork = path === '/our-work';
  const isAbout = path === '/about' || path.startsWith('/about/') || path === '/contact';

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => {
      const hero = document.getElementById('home-hero');
      setPast(hero ? hero.getBoundingClientRect().bottom < 74 : window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overlay]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanel(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  function togglePanel(next: OpenPanel) {
    setPanel(current => {
      const opening = current !== next;
      if (opening && next === 'commercial') setCommercialTab('service');
      return opening ? next : null;
    });
  }

  function handleCommercialTabKey(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const next: CommercialTab =
        event.key === 'Home'
          ? 'service'
          : event.key === 'End'
            ? 'business'
            : commercialTab === 'service'
              ? 'business'
              : 'service';
      setCommercialTab(next);
      (next === 'service' ? serviceTabRef : businessTabRef).current?.focus();
    }
  }

  const clear = overlay && !past && !mobileOpen && panel === null;

  return <header ref={headerRef} className={['d-header', overlay ? 'is-overlay' : '', clear ? 'is-clear' : ''].filter(Boolean).join(' ')}>
    <div className="d-wrap nav-row">
      <Link href="/" className="d-logo" aria-label="H2GO home" onClick={closeAll}>
        <Image src={clear ? '/h2go/logo-light.png' : '/h2go/logo.png'} alt="H2GO Mobile Wash" width={124} height={44} priority />
      </Link>

      <nav aria-label="Main navigation" className="d-nav">
        <button
          type="button"
          className="nav-trigger"
          aria-expanded={panel === 'residential'}
          aria-controls="mega-residential"
          aria-current={isResidential ? 'page' : undefined}
          onClick={() => togglePanel('residential')}
        >
          Residential <ChevronDown size={14} aria-hidden="true" className={panel === 'residential' ? 'is-flipped' : ''} />
        </button>

        <button
          type="button"
          className="nav-trigger"
          aria-expanded={panel === 'commercial'}
          aria-controls="mega-commercial"
          aria-current={isCommercial ? 'page' : undefined}
          onClick={() => togglePanel('commercial')}
        >
          Commercial <ChevronDown size={14} aria-hidden="true" className={panel === 'commercial' ? 'is-flipped' : ''} />
        </button>

        <Link href="/care" aria-current={isCare ? 'page' : undefined} onClick={closeAll}>Care Club</Link>
        <Link href="/our-work" aria-current={isOurWork ? 'page' : undefined} onClick={closeAll}>Our Work</Link>

        <div className="nav-menu">
          <button
            type="button"
            className="nav-trigger"
            aria-expanded={panel === 'about'}
            aria-controls="mega-about"
            aria-current={isAbout ? 'page' : undefined}
            onClick={() => togglePanel('about')}
          >
            About <ChevronDown size={14} aria-hidden="true" className={panel === 'about' ? 'is-flipped' : ''} />
          </button>
          {panel === 'about' && (
            <div id="mega-about" className="nav-drop is-open">
              {aboutLinks.map(item => (
                <Link key={item.href} href={item.href} aria-current={path === item.href ? 'page' : undefined} onClick={closeAll}>
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      <a className="nav-phone" href={h2go.phoneHref} aria-label={`Call H2GO at ${h2go.phone}`}>
        <Phone size={15} aria-hidden="true" />
        <span>{h2go.phone}</span>
      </a>

      {SHOW_CUSTOMER_PORTAL_UTILITIES && (
        <div className="nav-tools">
          {utilityLinks.map(item => {
            const Icon = item.icon;
            return <a key={item.href} className="nav-tool" href={item.href} aria-label={item.label} title={item.label}><Icon size={18} aria-hidden="true" /></a>;
          })}
        </div>
      )}

      <button type="button" className="d-button nav-cta" onClick={() => { setPanel(null); openAssessment(); }}>
        Request a FREE Assessment
      </button>

      <button
        type="button"
        className="menu-button"
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation"
        aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => { setPanel(null); setMobileOpen(!mobileOpen); }}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </div>

    {panel === 'residential' && (
      <div id="mega-residential" className="mega-panel" role="region" aria-label="Residential services menu">
        <div className="d-wrap">
          <div className="mega-head">
            <div>
              <span className="mega-kicker">Residential</span>
              <Link href="/services/residential" className="mega-overview-link" onClick={closeAll}>
                Residential overview <ArrowRight size={15} />
              </Link>
            </div>
            <button type="button" className="mega-close" aria-label="Close Residential menu" onClick={() => setPanel(null)}><X size={18} /></button>
          </div>
          <div className="mega-columns cols-4">
            {residentialMenuGroups.map(group => (
              <div key={group.heading} className="mega-col">
                <p className="mega-col-title">{group.heading}</p>
                {group.description && <p className="mega-col-desc">{group.description}</p>}
                <ul>
                  {group.items.map(item => (
                    <li key={item.label}>
                      <Link href={item.href} className="mega-link" aria-current={path === item.href ? 'page' : undefined} onClick={closeAll}>
                        <strong>{item.label}</strong>
                        {item.description && <span>{item.description}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mega-foot">
            <div className="mega-also">
              {residentialMenuAlso.map(item => (
                <Link key={item.label} href={item.href} onClick={closeAll}>
                  <strong>{item.label}</strong>
                  {item.description && <span>{item.description}</span>}
                </Link>
              ))}
              <button
                type="button"
                className="mega-custom-btn"
                onClick={() => {
                  setPanel(null);
                  openAssessment({ vertical: 'residential', initialAreas: ['Not sure / Other'], locationTitle: residentialCta, source: 'Residential menu — Something else' });
                }}
              >
                Something else? Tell us <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    {panel === 'commercial' && (
      <div id="mega-commercial" className="mega-panel" role="region" aria-label="Commercial services menu">
        <div className="d-wrap">
          <div className="mega-head">
            <div className="mega-tabs" role="tablist" aria-label="Browse Commercial services">
              <button
                ref={serviceTabRef}
                type="button"
                role="tab"
                id="tab-commercial-service"
                aria-selected={commercialTab === 'service'}
                aria-controls="panel-commercial-service"
                tabIndex={commercialTab === 'service' ? 0 : -1}
                className={commercialTab === 'service' ? 'mega-tab is-selected' : 'mega-tab'}
                onClick={() => setCommercialTab('service')}
                onKeyDown={handleCommercialTabKey}
              >
                By Service
              </button>
              <button
                ref={businessTabRef}
                type="button"
                role="tab"
                id="tab-commercial-business"
                aria-selected={commercialTab === 'business'}
                aria-controls="panel-commercial-business"
                tabIndex={commercialTab === 'business' ? 0 : -1}
                className={commercialTab === 'business' ? 'mega-tab is-selected' : 'mega-tab'}
                onClick={() => setCommercialTab('business')}
                onKeyDown={handleCommercialTabKey}
              >
                By Business Type
              </button>
            </div>
            <div className="mega-head-right">
              <Link href="/services/commercial" className="mega-overview-link" onClick={closeAll}>
                Commercial overview <ArrowRight size={15} />
              </Link>
              <button type="button" className="mega-close" aria-label="Close Commercial menu" onClick={() => setPanel(null)}><X size={18} /></button>
            </div>
          </div>

          {commercialTab === 'service' ? (
            <div id="panel-commercial-service" role="tabpanel" aria-labelledby="tab-commercial-service">
              <div className="mega-columns cols-5">
                {commercialByServiceGroups.map(group => (
                  <div key={group.heading} className="mega-col">
                    <p className="mega-col-title">{group.heading}</p>
                    <ul>
                      {group.items.map(item => (
                        <li key={item.label}>
                          <Link href={item.href} className="mega-link" aria-current={path === item.href ? 'page' : undefined} onClick={closeAll}>
                            <strong>{item.label}</strong>
                            {item.description && <span>{item.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mega-foot mega-foot-split">
                <div className="mega-shared">
                  <span className="mega-kicker">Across every property</span>
                  {commercialSharedRoutes.map(item => (
                    <Link key={item.label} href={item.href} onClick={closeAll}>{item.label}</Link>
                  ))}
                </div>
                <div className="mega-emergency">
                  <Clock size={16} aria-hidden="true" />
                  <Link href="/emergency" onClick={closeAll}><strong>24/7/365 Emergency response</strong></Link>
                  <a href={h2go.phoneHref}><Phone size={14} aria-hidden="true" />{h2go.phone}</a>
                </div>
              </div>
            </div>
          ) : (
            <div id="panel-commercial-business" role="tabpanel" aria-labelledby="tab-commercial-business">
              <div className="mega-business-grid">
                {commercialByBusinessItems.map(item => (
                  <Link key={item.label} href={item.href} className="mega-link mega-business-item" aria-current={path === item.href ? 'page' : undefined} onClick={closeAll}>
                    <strong>{item.label}</strong>
                    {item.description && <span>{item.description}</span>}
                  </Link>
                ))}
              </div>
              <div className="mega-foot mega-foot-split">
                <Link href="/services/commercial/specialty" className="mega-specialty-link" onClick={closeAll}>
                  Don’t see your business or service, or have an unusual job? Tell us. <ArrowRight size={15} />
                </Link>
                <div className="mega-emergency">
                  <Clock size={16} aria-hidden="true" />
                  <Link href="/emergency" onClick={closeAll}><strong>24/7/365 Emergency:</strong></Link>
                  <a href={h2go.phoneHref}><Phone size={14} aria-hidden="true" />{h2go.phone}</a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    )}

    {mobileOpen && (
      <nav id="mobile-navigation" className="d-mobile" aria-label="Mobile navigation">
        <a className="d-mobile-phone" href={h2go.phoneHref}>
          <span><Phone size={16} aria-hidden="true" /> {h2go.phone}</span>
          <small>24/7/365 response</small>
        </a>

        <Link onClick={closeAll} href="/services/residential" aria-current={isResidential ? 'page' : undefined}>
          Residential <ArrowUpRight size={18} />
        </Link>

        <div className="d-mobile-group">
          <div className="d-mobile-group-head">
            <Link onClick={closeAll} href="/services/commercial" aria-current={isCommercial ? 'page' : undefined}>Commercial</Link>
            <div className="mega-tabs is-compact" role="tablist" aria-label="Commercial menu view">
              <button
                type="button"
                role="tab"
                aria-selected={mobileCommercialTab === 'service'}
                className={mobileCommercialTab === 'service' ? 'mega-tab is-selected' : 'mega-tab'}
                onClick={() => setMobileCommercialTab('service')}
              >
                By Service
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileCommercialTab === 'business'}
                className={mobileCommercialTab === 'business' ? 'mega-tab is-selected' : 'mega-tab'}
                onClick={() => setMobileCommercialTab('business')}
              >
                By Business
              </button>
            </div>
          </div>
          {mobileCommercialTab === 'service' ? (
            <div className="d-mobile-sublinks">
              {commercialByServiceGroups.map(g => (
                <Link key={g.heading} onClick={closeAll} href={g.items[0].href}>{g.heading} <ArrowRight size={15} /></Link>
              ))}
            </div>
          ) : (
            <div className="d-mobile-sublinks">
              {commercialByBusinessItems.slice(0, 6).map(item => (
                <Link key={item.label} onClick={closeAll} href={item.href}>{item.label} <ArrowRight size={15} /></Link>
              ))}
              <Link onClick={closeAll} href="/services/commercial/specialty">Specialty / Unusual job <ArrowRight size={15} /></Link>
            </div>
          )}
        </div>

        <Link onClick={closeAll} href="/care" aria-current={isCare ? 'page' : undefined}>Care Club <ArrowUpRight size={18} /></Link>
        <Link onClick={closeAll} href="/our-work" aria-current={isOurWork ? 'page' : undefined}>Our Work <ArrowUpRight size={18} /></Link>
        <Link onClick={closeAll} href="/services" aria-current={path === '/services' ? 'page' : undefined}>All Services (A–Z) <ArrowUpRight size={18} /></Link>
        <Link onClick={closeAll} href="/emergency" aria-current={path === '/emergency' ? 'page' : undefined}>Emergency (24/7/365) <ArrowUpRight size={18} /></Link>

        <p className="d-mobile-label">About</p>
        {aboutLinks.map(item => (
          <Link onClick={closeAll} key={item.href} href={item.href} aria-current={path === item.href ? 'page' : undefined}>
            {item.label} <ArrowUpRight size={18} />
          </Link>
        ))}

        <button type="button" className="d-mobile-assess" onClick={() => { closeAll(); openAssessment(); }}>
          Request a FREE Assessment <ArrowUpRight size={18} />
        </button>

        {SHOW_CUSTOMER_PORTAL_UTILITIES && (
          <div className="d-mobile-tools">
            {utilityLinks.map(item => {
              const Icon = item.icon;
              return <a key={item.href} href={item.href} onClick={closeAll}><Icon size={17} aria-hidden="true" />{item.label}</a>;
            })}
          </div>
        )}
      </nav>
    )}
  </header>;
}

export function SiteFooter() {
  return <footer className="d-footer"><div className="d-wrap">
    <div className="footer-grid">
      <div className="footer-brand">
        <Link href="/" className="footer-wordmark" aria-label="H2GO home"><Image src="/h2go/logo.png" alt="H2GO Mobile Wash" width={155} height={54} loading="eager" /></Link>
        <p>One call does it all.</p>
      </div>
      <nav aria-label="Services">
        <p className="footer-title">Services</p>
        <Link href="/services/residential">Residential</Link>
        <Link href="/services/commercial">Commercial</Link>
        <Link href="/care">Care Club</Link>
        <Link href="/services">All Services (A–Z)</Link>
        <Link href="/services/residential/driveway-patio-cleaning">Driveway &amp; Patio Washing</Link>
      </nav>
      <nav aria-label="About">
        <p className="footer-title">Company</p>
        <Link href="/about">About H2GO</Link>
        <Link href="/our-work">Our Work</Link>
        <Link href="/about/reviews">Reviews</Link>
        <Link href="/about/our-team">Our Team</Link>
        <Link href="/about/faqs">FAQs</Link>
        <Link href="/about/careers">Careers</Link>
      </nav>
      <nav aria-label="Customers">
        <p className="footer-title">Customers</p>
        {SHOW_CUSTOMER_PORTAL_UTILITIES && <>
          <a id="login" href="#login">Customer login</a>
          <a id="pay" href="#pay">Pay an invoice</a>
        </>}
        <Link href="/contact#existing-customer">Existing customer? Request more work</Link>
        <Link href="/selling-or-moving-in">For realtors &amp; referrals</Link>
        <Link href="/emergency">Emergency (24/7/365)</Link>
        <Link href="/ads">A.D.S. Customers</Link>
        <AssessButton className="footer-assess">Request a FREE Assessment</AssessButton>
      </nav>
      <div>
        <p className="footer-title">Contact</p>
        <Link href="/contact">Contact H2GO</Link>
        <Link href="/contact#areas-we-serve">Areas We Serve</Link>
        <a href={h2go.phoneHref}>{h2go.phone}</a>
        <a href={`mailto:${h2go.email}`}>{h2go.email}</a>
        <span>{h2go.address.split(', ')[0]}<br />{h2go.address.split(', ').slice(1).join(', ')}</span>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} H2GO Mobile Wash</span>
      <span>Serving Niagara, Hamilton, Burlington, Oakville, Brantford &amp; Commercial sites into Toronto and Waterloo Region</span>
    </div>
  </div></footer>;
}

export function DirectionShell({
  children,
  overlayHeader = false,
  assessmentContext,
}: {
  children: React.ReactNode;
  overlayHeader?: boolean;
  assessmentContext?: AssessmentContext;
}) {
  return (
    <div className="direction">
      <AssessmentProvider defaultContext={assessmentContext}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader overlay={overlayHeader} />
        {children}
        <SiteFooter />
      </AssessmentProvider>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow"><span />{children}</p>; }

const ADS_BANNER_KEY = 'h2go-ads-banner-dismissed';
const adsBannerListeners = new Set<() => void>();

function subscribeAdsBanner(listener: () => void) {
  adsBannerListeners.add(listener);
  return () => {
    adsBannerListeners.delete(listener);
  };
}

function getAdsBannerDismissed() {
  try {
    return window.sessionStorage.getItem(ADS_BANNER_KEY) === '1';
  } catch {
    return false;
  }
}

/** Slim, dismissible inline banner (NOT a popup) for matching H2GO service pages. */
export function AdsBanner() {
  const dismissed = useSyncExternalStore(subscribeAdsBanner, getAdsBannerDismissed, () => false);

  if (dismissed) return null;

  function dismiss() {
    try {
      window.sessionStorage.setItem(ADS_BANNER_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    adsBannerListeners.forEach(listener => listener());
  }

  return (
    <div className="ads-banner" role="region" aria-label="A.D.S. customer notice">
      <div className="d-wrap ads-banner-inner">
        <p>
          <strong>A.D.S. is now part of H2GO.</strong> Same professional crew you know and trust, backed by H2GO’s fleet, equipment and expanded services.{' '}
          <Link href="/ads">Learn more for A.D.S. customers <ArrowRight size={14} /></Link>
        </p>
        <button type="button" className="ads-banner-close" aria-label="Dismiss A.D.S. notice" onClick={dismiss}>
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

export function ServiceCards() {
  return <section className="d-wrap d-section" id="services">
    <div className="section-heading audience-heading"><div><Eyebrow>Our services</Eyebrow><h2>Residential or <span className="highlight-text">commercial.</span></h2><p>Choose the side that fits your property. Each one leads to its services and a free assessment.</p></div></div>
    <div className="market-grid audience-grid">{verticals.map((v) => <Link href={serviceHref(v)} className="market-card" key={v.slug}><Image src={v.image} alt={`${v.title} power washing`} fill sizes="(min-width: 800px) 50vw, 100vw" /><div className="market-shade" /><div className="market-content"><h3>{v.title}</h3><p>{v.label}. {v.description}</p><span className="circle-arrow"><ArrowUpRight size={22} /></span></div></Link>)}</div>
  </section>;
}

const stories = [
  { label: 'Mike Holmes', tag: 'Residential · A ten-acre transformation', title: 'A big property. A bigger difference.', text: 'With limited well water on site, H2GO brought the water and equipment to refresh Mike’s patios and outdoor spaces.', image: '/h2go/mike-holmes-talking.png', video: 'https://www.youtube.com/embed/DVD1lJkS-b0', source: 'https://h2gomobilewash.com/mike-holmes/', link: 'See the property transformation' },
  { label: 'Hamilton Health Sciences', tag: 'Commercial · Hamilton', title: 'Care for the places that care for us.', text: 'See H2GO’s work at General Hospital in Hamilton, with the team and equipment on site.', image: '/h2go/hospital-project.jpg', video: 'https://player.vimeo.com/video/237971079', source: 'https://vimeo.com/237971079', link: 'Watch the hospital project' },
  { label: 'Fleet washing', tag: 'Commercial · Mobile wash technology', title: 'Your fleet is your first impression.', text: 'Watch the mobile wash system at work and explore a regular cleaning plan for your vehicles.', image: '/h2go/fleet.jpg', video: 'https://www.youtube.com/embed/5u_iE_hFCF4', source: 'https://h2gomobilewash.com/commercial/', link: 'Explore commercial care' },
];

/** Proof carousel. `first` picks the story that matches the page it sits on. */
export function StoryCarousel({ first = 0 }: { first?: number }) {
  const [active, setActive] = useState(first);
  const [playing, setPlaying] = useState(false);
  const story = stories[active];
  function select(index: number) { setActive((index + stories.length) % stories.length); setPlaying(false); }
  return <section className="stories-section" id="stories"><div className="d-wrap">
    <div className="section-heading"><div><Eyebrow>Real work. Real people.</Eyebrow><h2>Trusted across <span className="highlight-text">Southern Ontario.</span></h2></div><p>By homeowners, property managers<br />and the people who keep business moving.</p></div>
    <div className="story-panel" id="story-panel">
      <div className="story-media">{playing ? <iframe title={`${story.label} project video`} src={`${story.video}${story.video.includes('?') ? '&' : '?'}autoplay=1`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /> : <><Image src={story.image} alt={story.label === 'Hamilton Health Sciences' ? 'H2GO crew at General Hospital, Hamilton' : story.label} fill sizes="(min-width:800px) 50vw, 100vw" /><button className="play-button" aria-label={`Play ${story.label} video`} onClick={() => setPlaying(true)}><Play size={24} fill="currentColor" /></button><span className="media-caption">Watch the work <ArrowUpRight size={14} /></span></>}</div>
      <div className="story-copy" aria-live="polite"><span className="eyebrow">{story.tag}</span><h3>{story.title}</h3><p>{story.text}</p><a href={story.source} target="_blank" rel="noreferrer" className="inline-link">{story.link} <ArrowUpRight size={17} /></a><div className="story-controls"><span>0{active + 1} <i>/ 0{stories.length}</i></span><div><button aria-label="Previous story" onClick={() => select(active - 1)}><ChevronLeft size={20} /></button><button aria-label="Next story" onClick={() => select(active + 1)}><ChevronRight size={20} /></button></div></div></div>
    </div>
  </div></section>;
}

export function AboutSection() {
  return <section className="d-wrap d-section about-section" id="about">
    <div className="about-image"><Image src="/h2go/crew-1.jpg" alt="H2GO technician cleaning exterior masonry" fill sizes="(min-width:800px) 45vw,100vw" /></div>
    <div>
      <Eyebrow>The H2GO difference</Eyebrow>
      <h2>Serious power.<br /><span className="highlight-text">Thoughtful care.</span></h2>
      <p className="section-description">A proprietary mobile wash system, hot water and steam. A team that cares about the details. From washing through restoration, sealing and finishing, one call does it all.</p>
      <div className="benefit-grid">
        {[
          { icon: Clock, title: '24/7/365 response', text: 'Reach H2GO any time — we receive your request, assess the need and plan the response.' },
          { icon: Leaf, title: 'Eco-friendly products', text: 'Eco-friendly, biodegradable cleaning products matched to the surface, with careful landscaping protection before and after every wash.' },
          { icon: Waves, title: 'Hot water & steam', text: 'A method matched to the surface and the job, from routine washing to restoration and finishing.' },
        ].map(b => <div key={b.title}><b.icon size={22} /><h3>{b.title}</h3><p>{b.text}</p></div>)}
      </div>
    </div>
  </section>;
}

const homeCareBenefits = [
  'Annual no-pressure in-person check-in to review your property.',
  'Priority seasonal scheduling planned early (subject to conditions and existing commitments).',
  'Proactive reminders and coordinated exterior services — agreed to your property’s needs, not all performed every year.',
  'One familiar contact backed by the H2GO team, with a familiar technician where practical.',
  'No membership fee — you approve your care plan each year and pay after each completed visit.',
];

export function HomeCare() {
  return <section className="d-wrap homecare-section" id="homecare">
    <div className="homecare-panel">
      <div>
        <Eyebrow>H2GO Care Club · Residential</Eyebrow>
        <h2>More weekends.<br /><span className="highlight-text">Less maintenance.</span></h2>
        <p>Home Care Club is ongoing concierge care for your home. We agree the services your property needs, when they’re due and how you’ll pay, then coordinate the visits and reminders — with no membership fee.</p>
        <ul>{homeCareBenefits.map(text => <li key={text}><Check size={17} /><span>{text}</span></li>)}</ul>
        <AssessButton
          className="d-button"
          context={{ vertical: 'residential', initialAreas: ['Home Care Club'], locationTitle: residentialCta, source: 'Home Care Club section' }}
        >
          Ask about Home Care Club <ArrowUpRight size={18} />
        </AssessButton>
      </div>
      <div className="homecare-photo"><Image src="/h2go/house.jpg" alt="H2GO residential wash van outside a home" fill sizes="(min-width:800px) 50vw,100vw" /></div>
    </div>
  </section>;
}

/** Slim program banner: Home Care Club for residential pages, Commercial Care for commercial ones. */
function ProgramBanner({ vertical, id, href }: { vertical: Vertical; sub?: SubVertical; id?: string; href?: string }) {
  const home = vertical.slug === 'residential';
  const name = home ? 'H2GO Care Club · Home Care Club' : 'H2GO Care Club · Commercial Care';
  const text = home
    ? 'Concierge exterior care with an annual no-pressure check-in, priority seasonal scheduling planned early, proactive reminders and no membership fee.'
    : 'Ongoing exterior maintenance tailored to each location, with shift-end progress reports and documented service history.';
  const label = href
    ? <>{home ? 'Explore Home Care Club' : 'Explore Commercial Care'} <ArrowUpRight size={18} /></>
    : <>{home ? 'Ask about Home Care Club' : 'Ask about Commercial Care'} <ArrowUpRight size={18} /></>;
  return <section className="d-wrap care-banner" id={id}>
    <div><Eyebrow>{name}</Eyebrow><p>{text}</p></div>
    {href
      ? <Link className="d-button" href={href}>{label}</Link>
      : <AssessButton
          className="d-button"
          context={{
            vertical: home ? 'residential' : 'commercial',
            initialAreas: [home ? 'Home Care Club' : 'Commercial Care'],
            locationTitle: home ? residentialCta : commercialCta,
            source: home ? 'Home Care Club banner' : 'Commercial Care banner',
          }}
        >{label}</AssessButton>}
  </section>;
}
export function OngoingCare() { return <ProgramBanner vertical={verticals[1]} id="ongoing-care" href="/care#commercial-care" />; }

export function CarePage() {
  return <DirectionShell assessmentContext={{ source: 'H2GO Care Club page' }}><main id="main-content">
    <section className="d-wrap d-section care-intro">
      <Eyebrow>H2GO Care Club</Eyebrow>
      <h1>One Care Club. Residential and commercial care.</h1>
      <p>Whether you look after a home or manage commercial sites, H2GO Care Club pairs an agreed maintenance plan with proactive scheduling and consistent crews. Working name “H2GO Care Club”; customers can always stay one-time and nobody is enrolled automatically.</p>
    </section>
    <section className="d-wrap care-clubs">
      <article id="residential-care">
        <Eyebrow>Residential</Eyebrow>
        <h2>Home Care Club</h2>
        <p>Concierge exterior care built around your home. We agree the services your property needs and when they’re due, then coordinate the visits and reminders — with no membership fee.</p>
        <ul>{homeCareBenefits.map(text => <li key={text}><Check size={17} /><span>{text}</span></li>)}</ul>
        <AssessButton
          className="d-button"
          context={{ vertical: 'residential', initialAreas: ['Home Care Club'], locationTitle: residentialCta, source: 'Care Club — Home Care Club' }}
        >
          Ask about Home Care Club <ArrowUpRight size={18} />
        </AssessButton>
      </article>
      <article id="commercial-care">
        <Eyebrow>Commercial</Eyebrow>
        <h2>Commercial Care</h2>
        <p>Ongoing exterior care tailored to your buildings, parking facilities, fleets or multi-site portfolio — planned around your operating hours and approved by you.</p>
        <ul>
          {[
            'Tailored recurring schedule built around each location and operating window.',
            'Shift-end progress reports so your team knows what was completed.',
            'Documented service history per location (Maintenance Facts).',
            'Coordinate washing, restoration and finishing through one contact.',
          ].map(text => <li key={text}><Check size={17} /><span>{text}</span></li>)}
        </ul>
        <AssessButton
          className="d-button"
          context={{ vertical: 'commercial', initialAreas: ['Commercial Care'], locationTitle: commercialCta, source: 'Care Club — Commercial Care' }}
        >
          Ask about Commercial Care <ArrowUpRight size={18} />
        </AssessButton>
      </article>
    </section>
  </main></DirectionShell>;
}

export function AdsCustomersPage() {
  const adsServices = [
    { label: 'Interlock Restoration & Repair', desc: 'Cleaning, polymeric sanding, repairs and sealing', href: '/services/residential/interlock-restoration-repair' },
    { label: 'Asphalt Sealing & Repairs', desc: 'Premium asphalt sealing and small surface repairs', href: '/services/residential/asphalt-sealing-repairs' },
    { label: 'Concrete Cleaning & Sealing', desc: 'Standard, exposed aggregate and stamped concrete', href: '/services/residential/concrete-cleaning-sealing' },
    { label: 'Driveway & Patio Cleaning', desc: 'Washing-only care for driveways, patios, walkways and pool decks', href: '/services/residential/driveway-patio-cleaning' },
    { label: 'Parking Garages & Lots', desc: 'Commercial sweeping, power flushing, sealing and line painting', href: '/services/commercial/parking-garages' },
    { label: 'House Washing & Exterior Care', desc: 'Full residential washing, windows, roofs, gutters and decks', href: '/services/residential' },
  ];

  return <DirectionShell assessmentContext={{ source: 'A.D.S. Customers page' }}><main id="main-content">
    <section className="d-wrap d-section ads-welcome-section">
      <div className="ads-welcome">
        <Eyebrow>Welcome A.D.S. customers</Eyebrow>
        <h1>A.D.S. is now part of <span className="highlight-text">H2GO.</span></h1>
        <p className="ads-lead">You still work with the same professional crew you know and trust — now backed by H2GO’s mobile wash fleet, hot-water and steam equipment, and expanded wash-to-finish services for homes and businesses.</p>
        <div className="ads-pillars">
          <div>
            <h3>Same trusted crew</h3>
            <p>Familiar people and workmanship on driveways, interlock, concrete and asphalt.</p>
          </div>
          <div>
            <h3>New fleet &amp; equipment</h3>
            <p>High-flow hot water, steam and commercial-grade finishing gear built for every surface.</p>
          </div>
          <div>
            <h3>Expanded offerings</h3>
            <p>One call now covers washing, restoration, sealing, staining, windows, gutters and ongoing care.</p>
          </div>
        </div>
        <div className="ads-actions">
          <AssessButton
            className="d-button"
            context={{ vertical: 'residential', locationTitle: residentialCta, source: 'A.D.S. Customers page — Home assessment' }}
          >
            {residentialCta} <ArrowUpRight size={18} />
          </AssessButton>
          <AssessButton
            className="d-button is-secondary"
            context={{ vertical: 'commercial', locationTitle: commercialCta, source: 'A.D.S. Customers page — Commercial assessment' }}
          >
            {commercialCta} <ArrowUpRight size={18} />
          </AssessButton>
        </div>
      </div>

      <div className="ads-services-block">
        <Eyebrow>Matching H2GO services</Eyebrow>
        <h2>Find the service you’re looking for.</h2>
        <div className="ads-service-links">
          {adsServices.map(item => (
            <Link key={item.href} href={item.href}>
              <span><strong>{item.label}</strong><small>{item.desc}</small></span>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  </main></DirectionShell>;
}

const aboutPages: Record<string, { title: string; lead: string; bullets: string[] }> = {
  reviews: {
    title: 'Customer Reviews',
    lead: 'Homeowners, property managers, golf clubs and fleet operators across Southern Ontario rely on H2GO for wash-to-finish exterior care.',
    bullets: [
      'Real, un-gated customer feedback across Residential and Commercial projects.',
      'Documented work and photo records so you always know what was completed.',
      'See our featured project work on the Our Work page.',
    ],
  },
  'who-we-are': {
    title: 'Who We Are',
    lead: 'H2GO Mobile Wash was built around a straightforward promise: one call does it all — from hot-water washing through restoration, sanding, sealing, staining and ongoing care.',
    bullets: [
      'Based in Grimsby, serving Residential core communities across Niagara, Hamilton, Burlington, Oakville and Brantford.',
      'Commercial mobile crews serving Southern Ontario into Toronto and Waterloo Region.',
      'Proprietary 10 GPM hot-water and steam wash systems paired with eco-friendly biodegradable products.',
    ],
  },
  'our-team': {
    title: 'Our Team & H2GO Academy',
    lead: 'Consistent exterior results come from people who care about the details and know how every surface responds before the wash starts.',
    bullets: [
      'A retained core team committed to dependable scheduling and workmanship.',
      'Ongoing technician development through the H2GO Academy (actively being built alongside our field operations).',
      'Practical assessment and scope-specific authorization before a technician takes on a given scope.',
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    lead: 'Straight answers about assessments, 24/7/365 response, service coverage and H2GO Care Club.',
    bullets: [
      'How do assessments work? Every new project starts with a free home or commercial site assessment — no obligation, and optional photos can be shared up front.',
      'What does 24/7/365 response mean? You can reach H2GO any time, day or night. We receive your request, assess the need and plan the response.',
      'Do I have to join a plan? Never. Customers can stay one-time or join Home Care Club / Commercial Care with no automatic enrolment.',
    ],
  },
  careers: {
    title: 'Careers at H2GO',
    lead: 'Join a hands-on Southern Ontario team that takes pride in transforming properties with modern mobile wash equipment.',
    bullets: [
      'Field technician roles working across residential, commercial, industrial and fleet sites.',
      'Structured practical skill building and scope-specific authorization through the H2GO Academy.',
      'Interested in joining the crew? Call 1.888.990.4246 or email info@h2gomobilewash.com.',
    ],
  },
};

export function AboutPage({ slug }: { slug: string }) {
  const page = aboutPages[slug];
  if (!page) return null;
  return (
    <DirectionShell assessmentContext={{ source: `About — ${page.title}` }}>
      <main id="main-content">
        <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/about">About</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{page.title}</span>
        </nav>
        <section className="d-wrap d-section about-placeholder">
          <Eyebrow>About H2GO</Eyebrow>
          <h1>{page.title}</h1>
          <p className="page-lead">{page.lead}</p>
          <ul className="detail-points">
            {page.bullets.map(item => (
              <li key={item}>
                <Check size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="detail-cta-row">
            <AssessButton className="d-button" context={{ source: `About — ${page.title}` }}>
              Request a FREE Assessment <ArrowUpRight size={18} />
            </AssessButton>
            <Link className="inline-link" href="/about">
              Back to About H2GO <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </DirectionShell>
  );
}

export function ContactSection() {
  return <section className="d-wrap d-section" id="contact"><div className="contact-panel"><div><Eyebrow>Your next fresh start</Eyebrow><h2>Let’s bring your<br />property <span className="highlight-text">back to life.</span></h2><p>Tell us what you have in mind.<br />We’ll help with the rest.</p><a href={h2go.phoneHref} className="contact-phone"><Phone size={20} />{h2go.phone}</a><p className="contact-alt">Business, fleet or facility? <AssessButton className="inline-link" context={{ vertical: 'commercial', locationTitle: commercialCta, source: 'Homepage contact — Commercial' }}>{commercialCta} <ArrowRight size={15} /></AssessButton></p></div><QuoteFlow id="contact-quote" source="Homepage contact form" /></div></section>;
}

const heroChips = [
  { label: 'Eco-friendly', icon: Leaf, className: 'chip-a' },
  { label: 'Hot water & steam', icon: Waves, className: 'chip-b' },
  { label: '24/7/365 response', icon: Clock, className: 'chip-c' },
  { label: 'Residential', icon: Home, className: 'chip-d' },
  { label: 'Commercial', icon: Building2, className: 'chip-e' },
];

export function Homepage({ initialLayout = 'signal' }: { initialLayout?: 'signal' | 'northlight' }) {
  const signal = initialLayout === 'signal';
  return <DirectionShell overlayHeader assessmentContext={{ source: 'Homepage' }}>
    <main id="main-content">
      <div className="layout-switch" role="group" aria-label="Hero layout">
        <Link href="/" aria-current={signal ? 'page' : undefined}>04 Signal</Link>
        <Link href="/?layout=northlight" aria-current={signal ? undefined : 'page'}>03 Northlight</Link>
      </div>
      <section id="home-hero" className={signal ? 'trial-signal' : 'trial-north'}>
        <div className="trial-hero">
          <div className="trial-media">
            <VideoBackground mp4="/h2go/video/residential-wash.mp4" poster="/h2go/crew-2.jpg" posterAlt="H2GO residential washing" />
            <div className="trial-shade" />
          </div>
          {!signal && heroChips.map((chip) => { const Icon = chip.icon; return <div key={chip.label} className={`trial-chip ${chip.className}`}><span><Icon size={11} strokeWidth={2.6} /></span>{chip.label}</div>; })}
          <div className="trial-copy">
            <h1>Bringing the <span className="highlight-text">shine</span> back to every surface.</h1>
            <p className="trial-lead">Mobile washing, restoration and finishing for homes and businesses across Southern Ontario. One call does it all.</p>
            {signal
              ? <HeroPrompt />
              : <div className="trial-actions">
                  <AssessButton className="trial-fill" context={{ vertical: 'residential', locationTitle: residentialCta, source: 'Homepage hero — Residential' }}>{residentialCta}</AssessButton>
                  <AssessButton className="trial-ghost" context={{ vertical: 'commercial', locationTitle: commercialCta, source: 'Homepage hero — Commercial' }}>{commercialCta}</AssessButton>
                </div>}
          </div>
          <a className="trial-phone" href={h2go.phoneHref}><Phone size={15} aria-hidden="true" />{h2go.phone}</a>
          {!signal && <p className="trial-scroll">Scroll</p>}
        </div>
      </section>
      <ServiceCards /><AboutSection /><HomeCare /><OngoingCare /><StoryCarousel /><ContactSection />
    </main>
  </DirectionShell>;
}

export function OfferingGrid({ vertical, items, hrefFor, sub }: { vertical: Vertical; items?: Offering[]; hrefFor?: (o: Offering) => string; sub?: SubVertical }) {
  const [open, setOpen] = useState<string | null>(null);
  const list = items ?? vertical.offerings.filter(o => o.inMenu !== false);
  const to = hrefFor ?? ((o: Offering) => serviceHref(vertical, o));
  const home = vertical.slug === 'residential';
  return <section className="d-wrap d-section" id="offerings">
    <div className="section-heading"><div><Eyebrow>Services for your property</Eyebrow><h2>Find the right <span className="highlight-text">kind of clean.</span></h2></div><p>See what’s included, then open a service for the details and to plan an assessment.</p></div>
    <div className="offering-grid">{list.map((o) => <article key={o.slug} className={open === o.slug ? 'offering-card expanded' : 'offering-card'}>
      <div className="offering-photo"><Image src={o.image} alt="" fill sizes="(min-width:800px) 33vw,100vw" /></div>
      <div className="market-shade" />
      <Link className="offering-main" href={to(o)} aria-label={`Explore ${o.title}`}>
        <span className="circle-arrow card-arrow"><ArrowUpRight size={22} /></span>
        <div className="card-subs">{o.services.map(name => <span key={name}>{name}</span>)}</div>
        <h3>{o.title}</h3>
        <p>{o.description}</p>
      </Link>
      <div className="offering-help">
        <button className="offering-toggle" aria-expanded={open === o.slug} aria-controls={`offering-${o.slug}`} onClick={() => setOpen(open === o.slug ? null : o.slug)}><span>How we help</span><Plus size={18} /></button>
        <div className="offering-reveal" id={`offering-${o.slug}`} inert={open !== o.slug} aria-hidden={open !== o.slug}><div><p>We’ll discuss the surface, access and the work you need, then plan an appropriate wash for your property.</p><AssessButton className="inline-link" context={{ vertical: home ? 'residential' : 'commercial', family: sub?.slug, initialAreas: [o.title], locationTitle: home ? residentialCta : commercialCta, source: `Card — ${o.title}` }}>{home ? residentialCta : commercialCta} <ArrowRight size={16} /></AssessButton></div></div>
      </div>
    </article>)}</div>
  </section>;
}

function ProcessSection() { return <section className="process-section"><div className="d-wrap"><Eyebrow>Simple from the start</Eyebrow><h2>A better clean.<br /><span className="highlight-text">A clear plan.</span></h2><div className="process-grid">{[{ title: 'Tell us about your property', text: 'Share the location, surfaces and what you need help with.' }, { title: 'We work out the right approach', text: 'Discuss access, water supply and a convenient time with the team.' }, { title: 'Your property gets a fresh start', text: 'Our mobile crew arrives with the agreed equipment and plan.' }].map((s,i) => <div key={s.title}><span>0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p></div>)}</div></div></section>; }

function HeroSearch({ placeholder, onSearch }: { placeholder: string; onSearch: (place: string) => void }) {
  const [place, setPlace] = useState('');
  return <form className="hero-search" onSubmit={event => { event.preventDefault(); if (place.trim()) onSearch(place.trim()); }}>
    <LocationAutocomplete
      value={place}
      onChange={setPlace}
      ariaLabel={placeholder}
      placeholder={placeholder}
      className="hero-search-ac"
    />
    <button className="d-button" type="submit">Continue <ArrowRight size={17} /></button>
  </form>;
}

export function ServicePage({ vertical, interest, sub }: { vertical: Vertical; interest?: string; sub?: SubVertical }) {
  const headline = sub?.title ?? vertical.headline;
  const summary = sub?.description ?? vertical.description;
  const home = vertical.slug === 'residential';
  const [sought, setSought] = useState<string | null>(null);
  const showAdsBanner = home || Boolean(sub?.adsMatch);

  const pageContext: AssessmentContext = {
    vertical: home ? 'residential' : 'commercial',
    family: sub?.slug,
    initialAreas: interest === 'homecare' && home ? ['Home Care Club'] : [],
    locationTitle: home ? residentialCta : commercialCta,
    source: sub ? `Commercial — ${sub.title}` : `${vertical.title} overview`,
  };

  return <DirectionShell assessmentContext={pageContext}><main id="main-content">
    {showAdsBanner && <AdsBanner />}
    <section className="service-hero">
      <VideoBackground mp4={sub?.film ?? vertical.film} poster={sub?.image ?? vertical.image} posterAlt={`${sub?.title ?? vertical.title} washing`} />
      <div className="service-overlay" />
      <div className="d-wrap service-hero-inner is-search">
        <div className="service-hero-copy">
          <Eyebrow>{sub ? 'Commercial' : `${vertical.title} mobile wash`}</Eyebrow>
          <h1>{headline.split('. ').map((line,i,parts) => <span key={line} className={i ? 'accent' : ''}>{line}{i === 0 && parts.length > 1 ? '.' : ''}{' '}</span>)}</h1>
          <p>{summary}</p>
          {sought
            ? <QuoteFlow layout="hero" id="hero-quote" vertical={vertical.slug} family={sub?.slug} initialAreas={interest === 'homecare' && home ? ['Home Care Club'] : []} seededArea={sought} skipLocation source={pageContext.source} />
            : <HeroSearch placeholder={home ? 'Enter your city, address or postal code…' : 'Enter your site city, address or postal code…'} onSearch={setSought} />}
          <div className="service-assurance">
            <span><Clock size={16} />24/7/365 response</span>
            <span><Leaf size={16} />Eco-friendly products</span>
          </div>
          <a href="#offerings" className="inline-link">Explore {sub ? sub.title.toLowerCase() : vertical.title.toLowerCase()} services <ArrowRight size={18} /></a>
        </div>
      </div>
    </section>

    <section className="d-wrap program-band">
      <p>
        <strong>{home ? 'Home Care Club' : 'Commercial Care'}</strong>
        {home
          ? 'Annual no-pressure check-in, priority seasonal scheduling planned early, proactive reminders and coordinated services — with no membership fee.'
          : 'Ongoing exterior care tailored to each location, with shift-end progress reports and documented service history.'}
      </p>
      <Link className="inline-link" href={home ? '/care#residential-care' : '/care#commercial-care'}>
        {home ? 'Explore Home Care Club' : 'Explore Commercial Care'} <ArrowRight size={16} />
      </Link>
    </section>

    {sub ? <OfferingGrid vertical={vertical} items={sub.types} hrefFor={o => serviceHref(vertical, o, sub)} sub={sub} /> : vertical.subverticals.length ? <section className="d-wrap d-section" id="offerings">
      <div className="section-heading"><div><Eyebrow>Commercial services</Eyebrow><h2>Built for <span className="highlight-text">your kind of property.</span></h2></div><p>Ten business groups. Choose one to see its services and request a free site assessment.</p></div>
      <div className="market-grid sector-grid">{vertical.subverticals.map(s => <article className="market-card" key={s.slug}><Image src={s.image} alt="" fill sizes="(min-width:800px) 33vw, 100vw" /><div className="market-shade" /><Link className="circle-arrow card-arrow" href={serviceHref(vertical, undefined, s)} aria-label={s.title}><ArrowUpRight size={22} /></Link><div className="market-content">{(s.linked || s.homeLink) && <div className="card-subs">{s.linked && s.types.map(t => <Link key={t.slug} href={serviceHref(vertical, t, s)}>{t.title}</Link>)}{s.homeLink && <Link href="/services/residential">Residential services</Link>}</div>}<h3><Link href={serviceHref(vertical, undefined, s)}>{s.title}</Link></h3><p>{s.description}</p></div></article>)}</div>
    </section> : <OfferingGrid vertical={vertical} />}

    {home && (
      <section className="d-wrap d-section packages-strip" id="packages">
        <div className="section-heading">
          <div><Eyebrow>Ways to plan your home</Eyebrow><h2>One service, a package, or <span className="highlight-text">ongoing care.</span></h2></div>
          <p>Start with a single wash, combine services into a tailored package, or plan ahead with Home Care Club.</p>
        </div>
        <div className="packages-grid">
          {[
            { title: 'Home Exterior Refresh', desc: 'House washing, windows and exterior surfaces planned together, with roof cleaning available as an add-on.', area: 'House washing' },
            { title: 'Clean & Protect', desc: 'Hardscape washing paired with restoration, polymeric sanding, sealing or staining where it applies.', area: 'Interlock restoration & repair' },
            { title: 'Build Your Own', desc: 'Combine any residential services into one coordinated visit and assessment.', area: 'Not sure / Other' },
          ].map(pkg => (
            <article key={pkg.title} className="package-card">
              <h3>{pkg.title}</h3>
              <p>{pkg.desc}</p>
              <AssessButton
                className="inline-link"
                context={{ vertical: 'residential', initialAreas: [pkg.area], locationTitle: residentialCta, source: `Residential package — ${pkg.title}` }}
              >
                {residentialCta} <ArrowRight size={16} />
              </AssessButton>
            </article>
          ))}
        </div>
      </section>
    )}

    <ProcessSection />
    {sub && sub.story === undefined
      ? <section className="d-wrap d-section site-prompt"><Eyebrow>Your site</Eyebrow><h2>Tell us about <span className="highlight-text">your site.</span></h2><p>Share the location and the work you have in mind. H2GO confirms the approach during a free site assessment.</p><AssessButton className="d-button" context={pageContext}>{commercialCta} <ArrowUpRight size={18} /></AssessButton></section>
      : <StoryCarousel first={sub?.story ?? vertical.story} />}

    {home && (
      <section className="ads-quote" id="ads">
        <div className="d-wrap">
          <div className="ads-inline-callout">
            <div>
              <Eyebrow>A.D.S. &amp; H2GO</Eyebrow>
              <h3>A.D.S. is now part of H2GO.</h3>
              <p>The same professional crew A.D.S. customers know and trust — now with H2GO’s expanded fleet, equipment and full wash-to-finish services.</p>
            </div>
            <Link className="d-button" href="/ads">Info for A.D.S. customers <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>
    )}

    <section className="d-wrap service-bottom">
      <div className="contact-panel">
        <div>
          <h2>Not sure where to start?</h2>
          <p className="service-bottom-note">Call us any time — 24/7/365 response — or request a free assessment and we’ll help plan the right scope.</p>
          <a className="contact-phone" href={h2go.phoneHref}><Phone size={20} />{h2go.phone}</a>
        </div>
        <QuoteFlow key={`${vertical.slug}-${sub?.slug ?? ''}-${interest ?? ''}`} id="quote" vertical={vertical.slug} family={sub?.slug} initialAreas={interest === 'homecare' && home ? ['Home Care Club'] : []} locationTitle={home ? residentialCta : commercialCta} source={pageContext.source} />
      </div>
    </section>
  </main></DirectionShell>;
}

function ComparisonPreview() {
  const [value, setValue] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const move = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    setValue(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)));
  };
  return <div className="comparison"><div className="comparison-images" ref={frame} role="slider" aria-label="Compare before and after" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)} tabIndex={0} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }} onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e.clientX); }} onKeyDown={e => { if (e.key === 'ArrowLeft') setValue(v => Math.max(0, v - 5)); if (e.key === 'ArrowRight') setValue(v => Math.min(100, v + 5)); }}><Image src="/h2go/deck-after.jpg" alt="Clean deck project photography" fill sizes="(min-width:800px) 50vw,100vw" /><div className="comparison-overlay" style={{ clipPath:`inset(0 ${100-value}% 0 0)` }}><Image src="/h2go/deck-after.jpg" alt="" fill sizes="(min-width:800px) 50vw,100vw" /></div><div className="comparison-divider" style={{left:`${value}%`}}><span>↔</span></div><span className="compare-label left">Before</span><span className="compare-label right">After</span></div></div>;
}

const HARDSCAPE_SLUGS = new Set([
  'concrete-cleaning-sealing',
  'interlock-restoration-repair',
  'asphalt-sealing-repairs',
  'deck-patio-power-washing',
]);

export function DetailPage({ vertical, offering, related, sub }: { vertical: Vertical; offering: Offering; related?: Offering[]; sub?: SubVertical }) {
  const siblings = (related ?? vertical.offerings.filter(o => o.inMenu !== false)).filter(o => o.slug !== offering.slug).slice(0, 3);
  const to = (o: Offering) => serviceHref(vertical, o, sub);
  const home = vertical.slug === 'residential';
  const showAdsBanner = Boolean(offering.adsMatch || sub?.adsMatch);
  const isSupportingWashPage = offering.slug === 'driveway-patio-cleaning';

  const pageContext: AssessmentContext = {
    vertical: home ? 'residential' : 'commercial',
    family: sub?.slug,
    areas: sub ? [offering.title, ...offering.services] : undefined,
    initialAreas: [offering.title],
    locationTitle: home ? residentialCta : commercialCta,
    source: `Service page — ${offering.title}`,
  };

  return <DirectionShell assessmentContext={pageContext}><main id="main-content">
    {showAdsBanner && <AdsBanner />}
    <nav className="d-wrap breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <Link href={serviceHref(vertical)}>{vertical.title}</Link>
      {sub && <>
        <span aria-hidden="true">/</span>
        <Link href={serviceHref(vertical, undefined, sub)}>{sub.title}</Link>
      </>}
      <span aria-hidden="true">/</span>
      <span aria-current="page">{offering.title}</span>
    </nav>

    <section className="d-wrap detail-hero">
      <div>
        <h1>{offering.title}</h1>
        <p>{offering.description}</p>
        <ul className="detail-points">{offering.services.map(service => <li key={service}><Check size={16} />{service}</li>)}</ul>
        <div className="detail-cta-row">
          <AssessButton className="d-button" context={pageContext}>
            {home ? residentialCta : commercialCta} <ArrowUpRight size={18} />
          </AssessButton>
          {HARDSCAPE_SLUGS.has(offering.slug) && (
            <Link className="inline-link" href="/services/residential/driveway-patio-cleaning">
              Just need a wash? <ArrowRight size={16} />
            </Link>
          )}
        </div>
        {isSupportingWashPage && (
          <p className="supporting-note">
            Need sealing, polymeric sanding, repairs or targeted stain treatment? Explore{' '}
            <Link href="/services/residential/concrete-cleaning-sealing">Concrete Cleaning &amp; Sealing</Link>,{' '}
            <Link href="/services/residential/interlock-restoration-repair">Interlock Restoration &amp; Repair</Link>,{' '}
            <Link href="/services/residential/asphalt-sealing-repairs">Asphalt Sealing &amp; Repairs</Link>, or{' '}
            <Link href="/services/residential/stain-removal-treatments">Stain Removal &amp; Treatments</Link>.
          </p>
        )}
      </div>
      <div className="detail-photo"><Image src={offering.image} alt={offering.title} fill sizes="(min-width:800px) 50vw,100vw" priority /></div>
    </section>

    <ProcessSection />
    <section className="d-wrap d-section detail-content">
      <div><Eyebrow>The right method matters</Eyebrow><h2>Power where you need it.<br /><span className="highlight-text">Care where it counts.</span></h2><p>Every surface and site is different. Before your wash, the team discusses the condition, material and access requirements to choose an appropriate approach.</p>
        <div className="faq-list">
          <details><summary>How is the wash planned?</summary><p>Tell the team about the surface, buildup, water access and any areas that need particular care. Photos can help the team understand the surface before the visit.</p></details>
          <details><summary>Can we arrange recurring visits?</summary><p>{home ? 'Discuss a repeat schedule with H2GO. For ongoing concierge exterior care at home, ask about the Home Care Club.' : 'Discuss a repeat schedule with H2GO. Commercial Care includes a progress report after each shift.'}</p></details>
          <details><summary>What does it cost?</summary><p>Pricing is confirmed during your free assessment, once the team understands the property.</p></details>
        </div>
      </div>
      <QuoteFlow key={offering.slug} vertical={vertical.slug} family={sub?.slug} areas={sub ? [offering.title, ...offering.services] : undefined} initialAreas={[offering.title]} locationTitle={home ? residentialCta : commercialCta} source={pageContext.source} />
    </section>
    {offering.slug === 'deck-patio-power-washing' && <section className="d-wrap d-section comparison-section"><div><Eyebrow>See the difference</Eyebrow><h2>A little care.<br /><span className="highlight-text">A whole new outlook.</span></h2></div><ComparisonPreview /></section>}
    <ProgramBanner vertical={vertical} sub={sub} />
    {sub && sub.story === undefined ? null : <StoryCarousel first={sub?.story ?? vertical.story} />}
    {siblings.length > 0 && <section className="d-wrap related-section"><Eyebrow>While we’re here</Eyebrow><h2>More ways <span className="highlight-text">to refresh.</span></h2><div>{siblings.map(o=><Link key={o.slug} href={to(o)}>{o.title}<ArrowUpRight size={20}/></Link>)}</div></section>}
  </main></DirectionShell>;
}
