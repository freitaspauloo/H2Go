'use client';
import { createContext, useContext, useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, Mail, MapPin, X } from 'lucide-react';
import { verticals, type SubVertical } from '@/lib/service-catalog';

export type Audience = 'residential' | 'commercial';
type Phase = 'location' | 'audience' | 'family' | 'areas' | 'contact';
type Cadence = 'One-time' | 'Recurring' | 'Not sure';

export type AssessmentContext = {
  vertical?: Audience;
  family?: string;
  initialAreas?: string[];
  areas?: string[];
  locationTitle?: string;
  source?: string;
};

type PlaceSuggestion = {
  label: string;
  region: string;
  note: string;
};

const ONTARIO_PLACES: PlaceSuggestion[] = [
  { label: 'Grimsby, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'St. Catharines, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'Niagara Falls, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'Niagara-on-the-Lake, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'Welland, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'Lincoln / Beamsville, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'Pelham / Fonthill, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'Thorold, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'Fort Erie, ON', region: 'Niagara', note: 'Residential & Commercial core' },
  { label: 'Hamilton, ON', region: 'Hamilton', note: 'Residential & Commercial core' },
  { label: 'Ancaster, ON', region: 'Hamilton', note: 'Residential & Commercial core' },
  { label: 'Dundas, ON', region: 'Hamilton', note: 'Residential & Commercial core' },
  { label: 'Stoney Creek, ON', region: 'Hamilton', note: 'Residential & Commercial core' },
  { label: 'Waterdown, ON', region: 'Hamilton', note: 'Residential & Commercial core' },
  { label: 'Burlington, ON', region: 'Halton', note: 'Residential & Commercial core' },
  { label: 'Oakville, ON', region: 'Halton', note: 'Residential & Commercial core' },
  { label: 'Brantford, ON', region: 'Brant', note: 'Residential & Commercial core' },
  { label: 'Paris / Brant County, ON', region: 'Brant', note: 'Residential & Commercial core' },
  { label: 'Toronto, ON', region: 'GTA', note: 'Commercial core · Residential reviewed for travel' },
  { label: 'Mississauga, ON', region: 'Peel', note: 'Commercial core · Residential reviewed for travel' },
  { label: 'Kitchener, ON', region: 'Waterloo Region', note: 'Commercial core · Residential reviewed for travel' },
  { label: 'Waterloo, ON', region: 'Waterloo Region', note: 'Commercial core · Residential reviewed for travel' },
  { label: 'Cambridge, ON', region: 'Waterloo Region', note: 'Commercial core · Residential reviewed for travel' },
  { label: 'Milton, ON', region: 'Halton', note: 'Extended area · Assessed by project' },
  { label: 'Guelph, ON', region: 'Wellington', note: 'Commercial & assessed projects' },
  { label: 'Brampton, ON', region: 'Peel', note: 'Commercial & assessed projects' },
  { label: 'Vaughan, ON', region: 'York', note: 'Commercial & assessed projects' },
  { label: 'Markham, ON', region: 'York', note: 'Commercial & assessed projects' },
];

export function LocationAutocomplete({
  value,
  onChange,
  placeholder,
  ariaLabel,
  required = true,
  className,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  ariaLabel: string;
  required?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  const query = value.trim().toLowerCase();
  const matches = query.length === 0
    ? ONTARIO_PLACES.slice(0, 6)
    : ONTARIO_PLACES.filter(
        p => p.label.toLowerCase().includes(query) || p.region.toLowerCase().includes(query)
      )
      .sort((a, b) => {
        const aStarts = a.label.toLowerCase().startsWith(query) ? 0 : 1;
        const bStarts = b.label.toLowerCase().startsWith(query) ? 0 : 1;
        return aStarts - bStarts;
      })
      .slice(0, 6);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  function pick(place: PlaceSuggestion) {
    onChange(place.label);
    setOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setOpen(true);
      setActiveIndex(0);
      return;
    }
    if (!open || matches.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex(prev => (prev + 1) % matches.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(prev => (prev <= 0 ? matches.length - 1 : prev - 1));
    } else if (event.key === 'Enter' && activeIndex >= 0 && matches[activeIndex]) {
      event.preventDefault();
      pick(matches[activeIndex]);
    } else if (event.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div className={`loc-ac${className ? ` ${className}` : ''}`} ref={rootRef}>
      <input
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open && matches.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        autoComplete="street-address"
        required={required}
        maxLength={120}
        value={value}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={event => {
          onChange(event.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
      />
      {open && matches.length > 0 && (
        <ul id={listId} role="listbox" className="loc-list" aria-label="Suggested locations">
          {matches.map((place, index) => (
            <li
              key={place.label}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              className={index === activeIndex ? 'loc-option is-active' : 'loc-option'}
              onMouseDown={event => {
                event.preventDefault();
                pick(place);
              }}
            >
              <MapPin size={15} aria-hidden="true" />
              <span>
                <strong>{place.label}</strong>
                <small>{place.note}</small>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const finalCta = 'Request a FREE Assessment';
const phaseCopy: Record<Phase, [string, string]> = {
  location: ['Where can we help?', 'Enter your street address, city or postal code. Coverage is confirmed during assessment.'],
  audience: ['Residential or commercial?', 'Choose one to continue.'],
  family: ['What type of business?', 'Choose the closest fit, or select Not sure / Other.'],
  areas: ['Select what you’re interested in', 'Choose any that apply, or select Not sure / Other.'],
  contact: ['How can we reach you?', 'Share your phone, email, or both — at least one valid contact method is required.'],
};
const phaseLabel: Record<Phase, string> = {
  location: 'Location',
  audience: 'Type',
  family: 'Business',
  areas: 'Services',
  contact: 'Your details',
};

const commercial = verticals.find(item => item.slug === 'commercial');
const families: SubVertical[] = commercial?.subverticals ?? [];

function areasFor(audience: Audience, familySlug: string) {
  if (audience === 'residential') {
    const home = verticals.find(item => item.slug === 'residential');
    const primary = home?.offerings.filter(offering => offering.inMenu !== false).map(offering => offering.title) ?? [];
    return [...primary, 'Home Care Club', 'Not sure / Other'];
  }
  const group = families.find(item => item.slug === familySlug);
  const seen = new Set<string>();
  const labels: string[] = [];
  for (const offering of group?.types ?? []) {
    for (const label of [offering.title, ...offering.services]) {
      if (seen.has(label)) continue;
      const title = offering.title.toLowerCase();
      const name = label.toLowerCase();
      if (label !== offering.title && (title.startsWith(name) || name.startsWith(title))) continue;
      seen.add(label);
      labels.push(label);
      if (labels.length === 9) break;
    }
    if (labels.length === 9) break;
  }
  if (!labels.includes('Commercial Care')) labels.push('Commercial Care');
  labels.push('Not sure / Other');
  return labels;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function phaseAfterLocation(audience?: Audience | '', family?: string): Phase {
  if (!audience) return 'audience';
  if (audience === 'commercial' && !family) return 'family';
  return 'areas';
}

function AssessmentFlow({
  variant,
  id,
  initialAudience,
  initialFamily = '',
  initialAreas = [],
  areas,
  locationTitle,
  seededArea = '',
  skipLocation = false,
  source,
}: {
  variant: 'hero' | 'card';
  id: string;
  initialAudience?: Audience;
  initialFamily?: string;
  initialAreas?: string[];
  /** Service areas for this page. Omit to use the audience or business type. */
  areas?: string[];
  /** Replaces "Where can we help?" on the location step. */
  locationTitle?: string;
  seededArea?: string;
  skipLocation?: boolean;
  source?: string;
}) {
  const [audience, setAudience] = useState<Audience | ''>(initialAudience ?? '');
  const [family, setFamily] = useState(initialFamily);
  const [contextUnlocked, setContextUnlocked] = useState(false);
  const [phase, setPhase] = useState<Phase>(skipLocation ? phaseAfterLocation(initialAudience, initialFamily) : 'location');
  const [area, setArea] = useState(seededArea);
  const [picked, setPicked] = useState<string[]>([]);
  const [cadence, setCadence] = useState<Cadence>('Not sure');
  const [multiSite, setMultiSite] = useState(false);
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [contactError, setContactError] = useState('');
  const [consent, setConsent] = useState(false);
  const [ready, setReady] = useState(false);
  const fields = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const seeded = useRef('');

  const hasPrefilledContext = Boolean(initialAudience) && !contextUnlocked;
  const familyTitle = family === 'not-sure'
    ? 'Not sure / Other'
    : families.find(item => item.slug === family)?.title ?? '';

  const steps: Phase[] = ['location'];
  if (!initialAudience || contextUnlocked) steps.push('audience');
  if (audience === 'commercial' && (!initialFamily || contextUnlocked)) steps.push('family');
  steps.push('areas', 'contact');

  const index = Math.max(0, steps.indexOf(phase));
  const generated = audience === 'residential' || (audience === 'commercial' && family) ? areasFor(audience, family) : [];
  const baseOptions = areas?.length ? [...areas, ...(areas.includes('Not sure / Other') ? [] : ['Not sure / Other'])] : generated;
  const options = baseOptions.length ? baseOptions : ['Not sure / Other'];
  const interests = picked.join(', ');

  const contactLine = [email.trim(), phone.trim()].filter(Boolean).join(' · ');
  const bodyLines = [
    `Location: ${area}`,
    `Division: ${audience === 'commercial' ? 'Commercial' : 'Residential'}`,
    familyTitle ? `Business type: ${familyTitle}` : '',
    `Interested in: ${interests || 'Not sure / Other'}`,
    `Service frequency: ${cadence}`,
    audience === 'commercial' ? `More than one site: ${multiSite ? 'Yes' : 'No / Not specified'}` : '',
    `Name: ${first} ${last}`.trim(),
    email.trim() ? `Email: ${email.trim()}` : '',
    phone.trim() ? `Phone: ${phone.trim()}` : '',
    source ? `Originating context: ${source}` : '',
    '',
    'Please contact me to schedule a free assessment.',
  ].filter(Boolean);
  const body = bodyLines.join('\n');
  const mailto = `mailto:info@h2gomobilewash.com?subject=${encodeURIComponent(`${finalCta} — ${interests || familyTitle || audience || 'General'}`)}&body=${encodeURIComponent(body)}`;

  useEffect(() => {
    if (phase !== 'areas' || !audience) return;
    const key = `${audience}:${family}`;
    if (seeded.current === key) return;
    seeded.current = key;
    const list = areas?.length ? areas : areasFor(audience, family);
    setPicked(initialAreas.filter(label => list.includes(label)));
  }, [phase, audience, family, initialAreas, areas]);

  useEffect(() => {
    if (!moved.current || variant !== 'hero') return;
    fields.current?.querySelector<HTMLElement>('input,select,textarea')?.focus();
  }, [phase, variant]);

  function go(to: Phase) {
    moved.current = true;
    setPhase(to);
  }
  function back() {
    go(steps[Math.max(0, index - 1)]);
  }
  function editContext() {
    setContextUnlocked(true);
    setPicked([]);
    seeded.current = '';
    go('audience');
  }
  function chooseAudience(next: Audience) {
    setAudience(next);
    if (next !== 'commercial') {
      setFamily('');
      setMultiSite(false);
    }
    setPicked([]);
    seeded.current = '';
    go(next === 'commercial' && (!initialFamily || contextUnlocked) ? 'family' : 'areas');
  }
  function chooseFamily(slug: string) {
    setFamily(slug);
    setPicked([]);
    seeded.current = '';
    go('areas');
  }
  function toggle(label: string) {
    setPicked(current => current.includes(label) ? current.filter(item => item !== label) : [...current, label]);
  }
  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase === 'areas') {
      if (!picked.length) return;
      go('contact');
      return;
    }
    if (phase === 'location') {
      go(steps[1]);
      return;
    }
    if (phase === 'contact') {
      const emailOk = email.trim().length > 0 && isValidEmail(email);
      const phoneOk = phone.trim().length > 0 && isValidPhone(phone);
      if (email.trim().length > 0 && !emailOk) {
        setContactError('Please enter a valid email address, or clear it and provide a phone number.');
        return;
      }
      if (phone.trim().length > 0 && !phoneOk) {
        setContactError('Please enter a valid phone number (at least 7 digits), or provide an email address.');
        return;
      }
      if (!emailOk && !phoneOk) {
        setContactError('Please enter a phone number, an email address, or both so H2GO can reach you.');
        return;
      }
      setContactError('');
      setReady(true);
    }
  }

  const contextSummary = audience
    ? `${audience === 'commercial' ? 'Commercial' : 'Residential'}${familyTitle ? ` · ${familyTitle}` : ''}`
    : '';

  const contextBar = hasPrefilledContext && contextSummary ? (
    <div className="context-bar">
      <span>Prefilled from page: <strong>{contextSummary}</strong></span>
      <button type="button" onClick={editContext}>Change</button>
    </div>
  ) : null;

  const progress = <ol className="quote-progress" aria-label="Assessment request progress">{steps.map((item, n) => <li key={item} className={n <= (ready ? steps.length : index) ? 'active' : ''} aria-current={!ready && item === phase ? 'step' : undefined}><span>{phaseLabel[item]}</span></li>)}</ol>;
  const [title, intro] = phase === 'location' && locationTitle ? [locationTitle, phaseCopy.location[1]] : phaseCopy[phase];

  const choices = phase === 'audience'
    ? <div className="choice-grid is-pair" role="group" aria-label="Residential or commercial">{(['residential', 'commercial'] as const).map(item => <button type="button" key={item} className={audience === item ? 'choice is-on' : 'choice'} onClick={() => chooseAudience(item)}>{item === 'residential' ? 'Residential' : 'Commercial'}</button>)}</div>
    : phase === 'family'
      ? <div className="choice-grid" role="group" aria-label="What type of business?">
          {families.map(item => <button type="button" key={item.slug} className={family === item.slug ? 'choice is-on' : 'choice'} onClick={() => chooseFamily(item.slug)}>{item.title}</button>)}
          <button type="button" className={family === 'not-sure' ? 'choice is-on' : 'choice'} onClick={() => chooseFamily('not-sure')}>Not sure / Other</button>
        </div>
      : <div className="areas-wrap">
          <div className="choice-grid" role="group" aria-label="Select what you’re interested in">{options.map(label => <button type="button" key={label} className={picked.includes(label) ? 'choice is-on' : 'choice'} aria-pressed={picked.includes(label)} onClick={() => toggle(label)}>{label}</button>)}</div>
          <div className="cadence-row" role="group" aria-label="Frequency preference (optional)">
            <span className="cadence-label">Frequency <small>(optional)</small></span>
            <div className="cadence-pills">
              {(['One-time', 'Recurring', 'Not sure'] as const).map(opt => (
                <button type="button" key={opt} className={cadence === opt ? 'choice is-on is-sm' : 'choice is-sm'} aria-pressed={cadence === opt} onClick={() => setCadence(opt)}>{opt}</button>
              ))}
            </div>
          </div>
          {audience === 'commercial' && (
            <label className="consent multi-site">
              <input type="checkbox" checked={multiSite} onChange={event => setMultiSite(event.target.checked)} />
              More than one site? <small>(optional)</small>
            </label>
          )}
        </div>;

  const showChoices = phase === 'audience' || phase === 'family' || phase === 'areas';
  const actions = <div className="quote-actions">
    {index > 0 && <button type="button" className="back-button" onClick={back} aria-label="Previous step"><ChevronLeft size={18} /></button>}
    {phase !== 'audience' && phase !== 'family' && <button className="d-button" type="submit" disabled={phase === 'areas' && picked.length === 0}>{phase === 'location' ? 'Continue' : phase === 'areas' ? 'Next' : finalCta}<ArrowRight size={17} /></button>}
  </div>;

  if (ready && variant === 'hero') {
    return <div className="quote-card hero-prompt is-ready" id={id}>
      {progress}
      <div role="status" className="quote-ready">
        <div className="prompt-head"><h2>Your request is ready.</h2><span className="prompt-count"><Check size={18} /></span></div>
        <p>H2GO will follow up to schedule. This preview has not submitted anything yet. Send it by email below, and attach photos if you have them.</p>
        <dl><div><dt>Location</dt><dd>{area}</dd></div><div><dt>Interested in</dt><dd>{interests}</dd></div><div><dt>Contact</dt><dd>{first} {last} · {contactLine}</dd></div></dl>
        <div className="prompt-ready-actions"><a className="d-button" href={mailto}>Send request by email <Mail size={17} /></a><button type="button" className="text-button" onClick={() => setReady(false)}>Edit details</button></div>
      </div>
    </div>;
  }

  if (variant === 'hero') {
    return <><form className="quote-card hero-prompt" id={id} onSubmit={next} noValidate={phase === 'contact'}>
      {progress}
      {contextBar}
      <div className="prompt-head" aria-live="polite"><h2>{title}</h2><p className="quote-intro">{intro}</p></div>
      <div className="prompt-row">
        <div className={`prompt-fields${phase === 'contact' ? ' fields-contact' : ''}`} ref={fields}>
          {phase === 'location' && (
            <LocationAutocomplete
              value={area}
              onChange={setArea}
              ariaLabel="Address, city or postal code"
              placeholder="Address, city or postal code — e.g. Hamilton, Burlington, Oakville"
            />
          )}
          {showChoices && choices}
          {phase === 'contact' && <>
            <input aria-label="First name" required autoComplete="given-name" maxLength={80} value={first} onChange={event => setFirst(event.target.value)} placeholder="First name" />
            <input aria-label="Last name" required autoComplete="family-name" maxLength={80} value={last} onChange={event => setLast(event.target.value)} placeholder="Last name" />
            <input aria-label="Phone (phone or email required)" type="tel" autoComplete="tel" value={phone} onChange={event => { setPhone(event.target.value); setContactError(''); }} placeholder="Phone" />
            <input aria-label="Email (phone or email required)" type="email" autoComplete="email" value={email} onChange={event => { setEmail(event.target.value); setContactError(''); }} placeholder="Email" />
          </>}
        </div>
        {phase !== 'contact' && actions}
      </div>
      {phase === 'contact' && contactError && <p className="form-error" role="alert">{contactError}</p>}
      {phase === 'contact' && <div className="prompt-row prompt-foot">
        <label className="consent"><input type="checkbox" required checked={consent} onChange={event => setConsent(event.target.checked)} />I agree that H2GO Mobile Wash may contact me by email, phone or text about this assessment. I can withdraw my consent at any time.</label>
        {actions}
      </div>}
    </form><p className="hero-prompt-note">Free, with no obligation. You share timing preferences. H2GO schedules.</p></>;
  }

  if (ready) {
    return <div className="quote-card" id={id}>
      <div className="quote-top"><span className="eyebrow">{finalCta}</span><Check size={18} /></div>
      {progress}
      <div role="status" className="quote-ready"><h2>Your request is ready.</h2><p>H2GO will follow up to schedule. This preview has not submitted anything yet. Send it by email below, and attach photos if you have them.</p><dl><dt>Location</dt><dd>{area}</dd><dt>Interested in</dt><dd>{interests}</dd><dt>Contact</dt><dd>{first} {last} · {contactLine}</dd></dl><a className="d-button" href={mailto}>Send request by email <Mail size={17} /></a><button type="button" className="text-button" onClick={() => setReady(false)}>Edit details</button></div>
    </div>;
  }

  return <div className="quote-card" id={id}>
    <div className="quote-top"><span className="eyebrow">{finalCta}</span><span>0{index + 1} / 0{steps.length}</span></div>
    {progress}
    {contextBar}
    <form onSubmit={next}>
      <div aria-live="polite"><h2>{title}</h2><p className="quote-intro">{intro}</p></div>
      {phase === 'location' && (
        <label>Address, city or postal code
          <LocationAutocomplete
            value={area}
            onChange={setArea}
            ariaLabel="Address, city or postal code"
            placeholder="e.g. Grimsby, Hamilton, Burlington, or L3M 4E7"
          />
        </label>
      )}
      {showChoices && choices}
      {phase === 'contact' && <>
        <div className="form-pair">
          <label>First name<input required autoComplete="given-name" maxLength={80} value={first} onChange={event => setFirst(event.target.value)} /></label>
          <label>Last name<input required autoComplete="family-name" maxLength={80} value={last} onChange={event => setLast(event.target.value)} /></label>
        </div>
        <div className="form-pair">
          <label>Phone <small>(phone or email required)</small><input type="tel" autoComplete="tel" value={phone} onChange={event => { setPhone(event.target.value); setContactError(''); }} placeholder="e.g. 905-555-0199" /></label>
          <label>Email <small>(phone or email required)</small><input type="email" autoComplete="email" value={email} onChange={event => { setEmail(event.target.value); setContactError(''); }} placeholder="name@example.com" /></label>
        </div>
        {contactError && <p className="form-error" role="alert">{contactError}</p>}
        <label className="consent"><input type="checkbox" required checked={consent} onChange={event => setConsent(event.target.checked)} />I agree that H2GO Mobile Wash may contact me by email, phone or text about this assessment. I can withdraw my consent at any time.</label>
      </>}
      {actions}
      <p className="quote-note">Free, with no obligation. You share timing preferences. H2GO schedules.</p>
    </form>
  </div>;
}

export function QuoteFlow({
  vertical,
  family,
  initialAreas,
  areas,
  id = 'quote',
  locationTitle,
  seededArea,
  skipLocation,
  layout = 'card',
  source,
}: {
  vertical?: string;
  family?: string;
  initialAreas?: string[];
  areas?: string[];
  id?: string;
  locationTitle?: string;
  seededArea?: string;
  skipLocation?: boolean;
  layout?: 'hero' | 'card';
  source?: string;
}) {
  const audience = vertical === 'commercial' || vertical === 'residential' ? vertical : undefined;
  return (
    <AssessmentFlow
      variant={layout}
      id={id}
      initialAudience={audience}
      initialFamily={family}
      initialAreas={initialAreas}
      areas={areas}
      locationTitle={locationTitle}
      seededArea={seededArea}
      skipLocation={skipLocation}
      source={source}
    />
  );
}

/** Homepage hero. Same steps as the page forms, laid out as one wide bar. */
export function HeroPrompt() {
  return <AssessmentFlow variant="hero" id="quote" source="Homepage hero" />;
}

const AssessmentModalContext = createContext<(override?: AssessmentContext) => void>(() => {});

/** Opens the assessment modal used by buttons across the site, preserving page context. */
export function useAssessmentRequest() {
  return useContext(AssessmentModalContext);
}

export function AssessButton({
  className,
  children,
  context,
}: {
  className?: string;
  children?: ReactNode;
  context?: AssessmentContext;
}) {
  const open = useAssessmentRequest();
  return (
    <button type="button" className={className} onClick={() => open(context)}>
      {children ?? <>Request a FREE Assessment <ArrowUpRight size={18} /></>}
    </button>
  );
}

function AssessmentModal({ context, onClose }: { context?: AssessmentContext; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialog.current?.querySelector<HTMLElement>('input')?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return <div className="assess-modal" onClick={onClose}>
    <div className="assess-dialog" role="dialog" aria-modal="true" aria-label={finalCta} ref={dialog} onClick={event => event.stopPropagation()}>
      <button type="button" className="assess-close" aria-label="Close" onClick={onClose}><X size={18} /></button>
      <AssessmentFlow
        key={`${context?.vertical ?? ''}-${context?.family ?? ''}-${(context?.initialAreas ?? []).join(',')}`}
        variant="card"
        id="assess-quote"
        initialAudience={context?.vertical}
        initialFamily={context?.family}
        initialAreas={context?.initialAreas}
        areas={context?.areas}
        locationTitle={context?.locationTitle}
        source={context?.source}
      />
    </div>
  </div>;
}

export function AssessmentProvider({
  children,
  defaultContext,
}: {
  children: ReactNode;
  defaultContext?: AssessmentContext;
}) {
  const [modalState, setModalState] = useState<{ open: boolean; context?: AssessmentContext }>({ open: false });

  function openModal(override?: AssessmentContext) {
    setModalState({
      open: true,
      context: { ...defaultContext, ...override },
    });
  }

  return <AssessmentModalContext.Provider value={openModal}>
    {children}
    {modalState.open && <AssessmentModal context={modalState.context} onClose={() => setModalState({ open: false })} />}
  </AssessmentModalContext.Provider>;
}
