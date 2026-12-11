// Approved website architecture (Nov 24 – Dec 8, 2026 reconciliation):
// Two customer-facing divisions: Residential and Commercial.
// Industrial, property management, fleet and agriculture live inside Commercial.
export type Offering = {
  slug: string;
  title: string;
  image: string;
  description: string;
  services: string[];
  /** Supporting pages (e.g. Driveway & Patio Cleaning) stay reachable by URL outside the main menu. */
  inMenu?: boolean;
  /** Show the slim dismissible A.D.S. banner on matching H2GO service pages. */
  adsMatch?: boolean;
};

export type SubVertical = {
  slug: string;
  title: string;
  /** Kept for older references. Care badges are not shown on commercial cards. */
  careName: string;
  description: string;
  image: string;
  film?: string;
  /** Set only when this group has an approved project example. */
  story?: number;
  /** When true, each type is a sub-link on the commercial card. */
  linked?: boolean;
  /** Specialty card also sends home visitors to Residential. */
  homeLink?: boolean;
  /** Show the slim dismissible A.D.S. banner on matching Commercial pages. */
  adsMatch?: boolean;
  types: Offering[];
};

export type Vertical = {
  slug: string;
  title: string;
  label: string;
  headline: string;
  description: string;
  image: string;
  /** Local H2GO film for the hero. Sub-verticals may override it. */
  film: string;
  /** Index of the story shown first in the proof carousel. */
  story: number;
  cta: string;
  offerings: Offering[];
  subverticals: SubVertical[];
};

const type = (
  slug: string,
  title: string,
  image: string,
  description: string,
  services: string[],
  extra?: Partial<Pick<Offering, 'inMenu' | 'adsMatch'>>
): Offering => ({
  slug,
  title,
  image: `/h2go/${image}`,
  description,
  services,
  ...extra,
});

export const residentialCta = 'Plan my free home assessment';
export const commercialCta = 'Request a free site assessment';

export const verticals: Vertical[] = [
  {
    slug: 'residential',
    title: 'Residential',
    label: 'For the place you call home',
    headline: 'A fresh start. Right outside your door.',
    description: 'House, roof, windows, concrete, interlock, asphalt, decks and fences. Choose what needs attention, then plan a free home assessment.',
    image: '/h2go/house.jpg',
    film: '/h2go/video/residential-wash.mp4',
    story: 0,
    cta: residentialCta,
    subverticals: [],
    offerings: [
      type('house-washing', 'House washing', 'house-wash.jpg', 'Refresh siding, brick, stucco and trim with a wash suited to your home.', ['Home exterior wash', 'Assessed siding restoration']),
      type('roof-cleaning', 'Roof cleaning', 'stucco.jpg', 'Remove moss, algae and black streaks with a method matched to your roof.', ['Roof cleaning', 'Moss & algae treatment']),
      type('gutter-cleaning-guards', 'Gutter cleaning & guards', 'house.jpg', 'Clear gutters and downspouts and fit protective guards where needed.', ['Gutter & downspout clearing', 'Gutter guard installation', 'Leaf cleanup add-on']),
      type('window-cleaning', 'Window cleaning & films', 'window.jpg', 'Interior and exterior window cleaning plus privacy, UV, security and bird-deterrent films.', ['Exterior & interior window cleaning', 'Window films']),
      type('solar-panel-cleaning', 'Solar panel cleaning', 'residential-services.png', 'Clean solar panels safely so the surface can do its job.', ['Solar panel cleaning']),
      type('concrete-cleaning-sealing', 'Concrete cleaning & sealing', 'pavement.jpg', 'Clean and protect standard, exposed aggregate and stamped concrete surfaces.', ['Concrete washing', 'Concrete sealing', 'Pool deck & walkway cleaning'], { adsMatch: true }),
      type('interlock-restoration-repair', 'Interlock restoration & repair', 'interlock.jpg', 'Restore interlocking driveways, walkways and patios from wash through finish.', ['Interlock cleaning', 'Polymeric sanding & sealing', 'Lift & re-lay repairs'], { adsMatch: true }),
      type('asphalt-sealing-repairs', 'Asphalt sealing & repairs', 'driveway.jpg', 'Premium asphalt sealing and small surface repairs for longer-lasting driveways.', ['Asphalt cleaning', 'Premium asphalt sealing', 'Small asphalt repairs'], { adsMatch: true }),
      type('deck-patio-power-washing', 'Deck & fence cleaning & staining', 'deck-after.jpg', 'Washing, preparation, staining and protection for wood and composite outdoor spaces.', ['Deck & pool-deck washing', 'Fence cleaning', 'Staining & protection']),
      type('stain-removal-treatments', 'Stain removal & treatments', 'graffiti.png', 'Targeted treatments for oil, rust, gum, graffiti and stubborn exterior marks.', ['Oil & rust removal', 'Gum & graffiti removal', 'Specialty stain treatments'], { adsMatch: true }),
      type('shrink-wrapping', 'Shrink wrapping', 'patio.jpg', 'Seasonal shrink wrapping for patio furniture, cottages, boats and more.', ['Patio furniture wrapping', 'Cottage & seasonal wrapping']),
      type('boats-rvs-docks', 'Boats, RVs & docks', 'deck.jpg', 'Washing, wrapping and seasonal exterior care for recreational craft and docks.', ['Boat & RV washing', 'Dock cleaning', 'Seasonal wrapping']),
      // Retained existing slugs so legacy links never break
      type('driveways', 'Driveways', 'interlock.jpg', 'Lift built-up dirt and restore concrete, paved and interlocking driveways.', ['Driveway cleaning', 'Interlock cleaning', 'Interlock sanding and sealing', 'Interlock lift and re-lay', 'Asphalt sealing'], { inMenu: false, adsMatch: true }),
      type('fence-power-washing', 'Fences', 'fence.jpg', 'Remove weathered buildup while choosing a method suited to the fence material.', ['Fence cleaning', 'Fence staining & protection'], { inMenu: false }),
      // Supporting washing page kept outside the main menu per Nov 24 approval
      type('driveway-patio-cleaning', 'Driveway & patio cleaning', 'patio.jpg', 'Washing-only care for driveways, patios, walkways, pool decks, flagstone and Spring Rinse refreshes.', ['Driveway & patio washing', 'Walkway & pool-deck cleaning', 'Flagstone & hardscape washing', 'Spring Rinse light wash'], { inMenu: false, adsMatch: true }),
    ],
  },
  {
    slug: 'commercial',
    title: 'Commercial',
    label: 'For properties, fleets and facilities',
    headline: 'Your property. A better first impression.',
    description: 'Mobile washing, restoration and finishing for buildings, sites, fleets and facilities. Choose your kind of property or service, then request a free site assessment.',
    image: '/h2go/apartment.jpg',
    film: '/h2go/video/tower-wash.mp4',
    story: 1,
    cta: commercialCta,
    offerings: [],
    subverticals: [
      {
        slug: 'property-management',
        title: 'Property Management & Condos',
        careName: 'Commercial Care',
        description: 'Condos, apartments, offices, commercial buildings and managed portfolios.',
        image: '/h2go/apartment.jpg',
        types: [
          type('property-wash', 'Property wash', 'apartment.jpg', 'Facades, roofs, entrances, windows, bin rooms and common areas for managed buildings.', ['Building & roof washing', 'Commercial window cleaning', 'Bin rooms, chutes & garbage pads', 'Concrete, interlock & asphalt care']),
        ],
      },
      {
        slug: 'parking-garages',
        title: 'Parking Garages & Lots',
        careName: 'Commercial Care',
        description: 'Parking garages, surface lots and managed parking facilities.',
        image: '/h2go/parking-garage.jpg',
        adsMatch: true,
        types: [
          type('parking-wash', 'Parking garage & lot cleaning', 'parking-garage.jpg', 'Deep cleaning, maintenance cleaning, sweeping and power flushing for decks, ramps, stairwells and surface lots.', ['Parking garage deep & maintenance wash', 'Parking lot sweeping', 'Power flushing', 'Catch basins, drains & separators', 'Asphalt sealing & line painting'], { adsMatch: true }),
        ],
      },
      {
        slug: 'retail-restaurants',
        title: 'Retail & Restaurants',
        careName: 'Commercial Care',
        description: 'Restaurants, QSR, bakeries, cafés, shops, plazas, gas stations and convenience sites.',
        image: '/h2go/commercial-window.jpg',
        linked: true,
        types: [
          type('restaurants-shops', 'Restaurants, QSR & Bakeries', 'commercial-window.jpg', 'Storefronts, drive-thru pads, patios, kitchen floors, pan/tray/rack cleaning and exterior windows.', ['Storefront & patio wash', 'Drive-thru pads & sidewalks', 'Commercial window cleaning', 'Pan, tray & rack cleaning']),
          type('shops-plazas', 'Shops & Plazas', 'pavement.jpg', 'Retail sidewalks, entrances, walkways, canopies, gum removal and bin areas.', ['Sidewalks & plaza hardscapes', 'Entrance & canopy washing', 'Gum & stain removal']),
          type('gas-stations', 'Gas Stations & Convenience', 'social-1.jpg', 'Fueling areas, pump islands, canopies, catch basins and paved lots.', ['Fueling area & pump island wash', 'Canopy wash', 'Oil & stain removal', 'Catch basins & drains']),
        ],
      },
      {
        slug: 'automotive-dealerships',
        title: 'Automotive Dealerships & Service Centres',
        careName: 'Commercial Care',
        description: 'Showrooms, dealership lots, inventory, service bays and wash bays.',
        image: '/h2go/job-4.jpg',
        linked: true,
        types: [
          type('dealerships', 'Dealerships & Showrooms', 'job-4.jpg', 'Showroom exteriors, windows, customer arrival areas and paved display lots.', ['Building & showroom exterior wash', 'Commercial window cleaning', 'Lot sweeping & power flushing']),
          type('service-centres', 'Service Centres & Wash Bays', 'parking-garage.jpg', 'Service-bay exteriors, lube pits, workshop equipment, catch basins and oil-water separators.', ['Service bay & wash-bay cleaning', 'Lube pits & shop equipment', 'Oil & grease stain treatments']),
          type('inventory-fleet', 'Inventory & Fleet Washing', 'fleet.jpg', 'On-site exterior washing for dealership inventory and commercial service fleets.', ['Dealer inventory washing', 'Service fleet washing']),
        ],
      },
      {
        slug: 'hospitality-recreation',
        title: 'Hospitality & Recreation',
        careName: 'Commercial Care',
        description: 'Hotels, golf & country clubs, marinas, campgrounds, wineries and event venues.',
        image: '/h2go/patio.jpg',
        types: [
          type('hospitality-wash', 'Hospitality wash', 'patio.jpg', 'Exterior cleaning, patios, pool decks, walkways and seasonal shrink wrapping for hospitality sites.', ['Building exterior & patio wash', 'Pool-deck & hardscape cleaning', 'Marine vessels & docks', 'Shrink wrapping']),
        ],
      },
      {
        slug: 'industrial-food',
        title: 'Industrial & Food Processing',
        careName: 'Commercial Care',
        description: 'Warehouses, manufacturing plants and food and beverage facilities.',
        image: '/h2go/industrial-services.png',
        linked: true,
        types: [
          type('warehouses-manufacturing', 'Warehouses & Manufacturing', 'industrial-services.png', 'Floors, overhead structures, machinery, exterior walls and power flushing.', ['Warehouse & facility cleaning', 'Equipment washing', 'Power flushing', 'Wet media blasting']),
          type('food-beverage', 'Food & Beverage Facilities', 'sanitization.jpg', 'Food-facility floors, coolers, freezers, pans, trays and racks with job-specific sanitation scope.', ['Food facility cleaning & sanitation', 'Pan, tray & rack cleaning', 'Cooler & freezer wash']),
        ],
      },
      {
        slug: 'construction-development',
        title: 'Construction & Development',
        careName: 'Commercial Care',
        description: 'Builders and contractors — post-construction sites, sales centres and exterior handover cleaning.',
        image: '/h2go/pavement.jpg',
        types: [
          type('construction-exterior', 'Post-construction & site cleaning', 'pavement.jpg', 'Exterior cleaning for active construction sites, new builds and sales centres.', ['Exterior post-construction wash', 'Sidewalk & site power flushing', 'Equipment washing']),
        ],
      },
      {
        slug: 'municipal-institutional',
        title: 'Municipal & Institutional',
        careName: 'Commercial Care',
        description: 'Cities, BIAs, hospitals, long-term care, schools, campuses and utilities.',
        image: '/h2go/hospital-project.jpg',
        story: 1,
        linked: true,
        types: [
          type('municipalities-bias', 'Municipalities & BIAs', 'hospital-project.jpg', 'Civic buildings, streetscapes, plazas, graffiti removal and public spaces.', ['Sidewalks, plazas & public spaces', 'Graffiti removal & protection', 'Building exterior wash']),
          type('healthcare-long-term-care', 'Healthcare & Long-Term Care', 'hospital-project.jpg', 'Hospitals, campuses and long-term care sites with careful scheduling.', ['Building exterior wash', 'Entrances & parking areas', 'Commercial window cleaning']),
          type('education', 'Education', 'mcmaster.jpg', 'Schools, universities and campus exteriors.', ['Building exterior wash', 'Sidewalks & grounds cleaning']),
          type('utilities', 'Utilities', 'social-3.jpg', 'Utility sites, stations and the grounds around them.', ['Site & exterior wash', 'Equipment washing']),
        ],
      },
      {
        slug: 'fleet-logistics',
        title: 'Fleet & Logistics',
        careName: 'Commercial Care',
        description: 'Vehicle fleets, terminals, yards, loading areas and wash bays.',
        image: '/h2go/fleet.jpg',
        film: '/h2go/video/fleet-wash.mp4',
        story: 2,
        types: [
          type('fleet-washing', 'Fleet washing', 'fleet.jpg', 'On-site washing for trucks, trailers, buses, washouts, yards and wash bays.', ['Fleet washing', 'Trailer washouts & undercarriage flushing', 'Yard & wash-bay cleaning']),
        ],
      },
      {
        slug: 'farms-agriculture',
        title: 'Farms & Agriculture',
        careName: 'Commercial Care',
        description: 'Farm buildings, barns, equipment, greenhouses and nurseries.',
        image: '/h2go/ground.jpg',
        types: [
          type('agricultural-wash', 'Agricultural facility cleaning', 'ground.jpg', 'Barns, greenhouses, feed and water lines, and farm equipment washing.', ['Agricultural facility cleaning', 'Barn & greenhouse washing', 'Farm equipment washing']),
        ],
      },
      {
        slug: 'specialty',
        title: 'Specialty',
        careName: 'Commercial Care',
        description: 'Unusual or one-off jobs outside the other groups. You say it, we spray it. Assessed case by case.',
        image: '/h2go/graffiti.png',
        homeLink: true,
        types: [
          type('specialty-wash', 'Specialty wash', 'graffiti.png', 'Tell us about the job. H2GO assesses every unusual or one-off request case by case.', ['Specialty wash', 'Stain removal & treatments', 'Wet media blasting']),
        ],
      },
    ],
  },
];

export const findVertical = (slug: string) => verticals.find(v => v.slug === slug);
export const findSubvertical = (vertical: Vertical, slug: string) => vertical.subverticals.find(s => s.slug === slug);
export const serviceHref = (v: Vertical, o?: Offering, sub?: SubVertical) => {
  if (sub && o) return `/services/${v.slug}/${sub.slug}/${o.slug}`;
  if (sub) return `/services/${v.slug}/${sub.slug}`;
  if (o) return `/services/${v.slug}/${o.slug}`;
  return `/services/${v.slug}`;
};

export function isCommercialService(label: string) {
  return assessmentOptions('commercial').some(option => option.value === label);
}

export function assessmentOptions(slug?: string) {
  const source = slug ? verticals.filter(v => v.slug === slug) : verticals;
  const types = source.flatMap(v => v.subverticals.length ? v.subverticals.flatMap(s => s.types) : v.offerings);
  const seen = new Set<string>();
  const options = types.flatMap(t => [t.title, ...t.services]).filter(label => {
    if (seen.has(label)) return false;
    seen.add(label);
    return true;
  }).map(label => ({ value: label, label }));
  if (!slug || slug === 'residential') options.push({ value: 'Home Care Club', label: 'Home Care Club' });
  if (!slug || slug === 'commercial') options.push({ value: 'Commercial Care', label: 'Commercial Care' });
  return options;
}
