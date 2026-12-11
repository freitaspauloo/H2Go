// Dedicated Commercial service pages (P24–P28, P30–P34) from Approved Website Architecture (Nov 24–27, 2026).
// P29 (Parking Garage & Lot Cleaning) is shared with the Parking Garages & Lots group destination (/services/commercial/parking-garages).

export type CommercialServiceSection = {
  id: string;
  heading: string;
  summary: string;
  points: string[];
};

export type CommercialServicePageData = {
  slug: string;
  title: string;
  eyebrow: string;
  image: string;
  description: string;
  highlights: string[];
  sections: CommercialServiceSection[];
  servedGroups: { label: string; href: string }[];
  relatedServices: { label: string; href: string }[];
  adsMatch?: boolean;
  finishingOnly?: boolean;
  note?: string;
};

export const commercialServices: CommercialServicePageData[] = [
  {
    slug: 'building-roof-washing',
    title: 'Building & Roof Washing',
    eyebrow: 'Commercial · Buildings & Outdoor Spaces',
    image: '/h2go/apartment.jpg',
    description:
      'Low-rise to high-rise façades, siding, masonry, entrances, canopies, commercial roofs and gutters — washed with methods matched to the material and access.',
    highlights: [
      'Façades, siding, brick, stucco and masonry',
      'Commercial roofs, entrances, canopies and gutters',
      'Heritage, monuments and infrastructure exteriors',
      'Above-grade water-repellent protection',
    ],
    sections: [
      {
        id: 'facades-masonry',
        heading: 'Façades, Siding & Masonry',
        summary: 'Routine and restorative exterior washing for condos, offices, retail plazas and institutional buildings.',
        points: [
          'Soft-wash and hot-water methods matched to brick, stucco, precast, EIFS and metal cladding',
          'Entrances, canopies, overhangs and exterior common areas',
          'Targeted stain removal for efflorescence, oxidation, rust and atmospheric buildup',
        ],
      },
      {
        id: 'roofs-gutters',
        heading: 'Commercial Roofs & Gutters',
        summary: 'Safe exterior roof washing and commercial gutter clearing planned around height, pitch and access.',
        points: [
          'Moss, algae and organic buildup removal matched to the roof surface',
          'Commercial gutter and downspout clearing where relevant to the site',
          'Access and safety plan confirmed during your free site assessment',
        ],
      },
      {
        id: 'heritage-infrastructure',
        heading: 'Heritage, Infrastructure & Water-Repellent Protection',
        summary: 'Specialist exterior cleaning and above-grade breathable water-repellent treatments for masonry and concrete.',
        points: [
          'Careful cleaning for heritage masonry, monuments, memorials and civic structures',
          'Above-grade water-repellent protection for vertical masonry and concrete façades',
          'Coordinated links to window caulking and anti-graffiti coatings where needed',
        ],
      },
    ],
    servedGroups: [
      { label: 'Property Management & Condos', href: '/services/commercial/property-management' },
      { label: 'Retail & Restaurants', href: '/services/commercial/retail-restaurants' },
      { label: 'Hospitality & Recreation', href: '/services/commercial/hospitality-recreation' },
      { label: 'Municipal & Institutional', href: '/services/commercial/municipal-institutional' },
    ],
    relatedServices: [
      { label: 'Commercial Windows & Films', href: '/services/commercial/commercial-windows-films' },
      { label: 'Graffiti Removal & Protection', href: '/services/commercial/graffiti-removal-protection' },
      { label: 'Painting, Coatings & Line Painting', href: '/services/commercial/painting-coatings-line-painting' },
      { label: 'Stain Removal & Treatments', href: '/services/residential/stain-removal-treatments' },
    ],
  },
  {
    slug: 'commercial-windows-films',
    title: 'Commercial Windows & Films',
    eyebrow: 'Commercial · Buildings & Outdoor Spaces',
    image: '/h2go/commercial-window.jpg',
    description:
      'Low-rise, mid-rise and high-rise commercial window cleaning — inside and out — plus security, privacy, UV and bird-deterrent window films.',
    highlights: [
      'Low-rise, mid-rise and high-rise exterior window cleaning',
      'Interior commercial window cleaning',
      'Security, privacy, UV and bird-deterrent films',
      'Coordinated scheduling around tenants and operating hours',
    ],
    sections: [
      {
        id: 'low-mid-rise',
        heading: 'Low-Rise & Mid-Rise Windows',
        summary: 'Pure-water and traditional window cleaning for storefronts, offices, showrooms, schools and hospitality sites.',
        points: [
          'Streak-free exterior glass, frames and sills for retail, restaurants and office buildings',
          'Scheduled before opening or during low-traffic windows',
          'Pairs naturally with building washing and entrance canopy cleaning',
        ],
      },
      {
        id: 'high-rise-interior',
        heading: 'High-Rise & Interior Windows',
        summary: 'Multi-storey glass access and interior window cleaning coordinated under one H2GO contact.',
        points: [
          'High-rise exterior window cleaning coordinated and managed by H2GO',
          'Interior glass cleaning for lobbies, showrooms, offices and common areas',
          'Scope, access and frequency confirmed during site assessment',
        ],
      },
      {
        id: 'films',
        heading: 'Commercial Window Films',
        summary: 'Architectural window films installed and managed through H2GO for glass façades, storefronts and railings.',
        points: [
          'UV and solar-control films to reduce glare and interior fading',
          'Privacy and frosted films for offices, medical spaces and boardrooms',
          'Security and bird-deterrent films for commercial glazing and glass railings',
        ],
      },
    ],
    servedGroups: [
      { label: 'Property Management & Condos', href: '/services/commercial/property-management' },
      { label: 'Retail & Restaurants', href: '/services/commercial/retail-restaurants' },
      { label: 'Automotive Dealerships & Service Centres', href: '/services/commercial/automotive-dealerships' },
      { label: 'Municipal & Institutional', href: '/services/commercial/municipal-institutional' },
    ],
    relatedServices: [
      { label: 'Building & Roof Washing', href: '/services/commercial/building-roof-washing' },
      { label: 'Painting, Coatings & Line Painting', href: '/services/commercial/painting-coatings-line-painting' },
      { label: 'Sidewalks, Plazas & Public Spaces', href: '/services/commercial/sidewalks-plazas-public-spaces' },
    ],
    finishingOnly: true,
  },
  {
    slug: 'sidewalks-plazas-public-spaces',
    title: 'Sidewalks, Plazas & Public Spaces',
    eyebrow: 'Commercial · Buildings & Outdoor Spaces',
    image: '/h2go/hospital-project.jpg',
    description:
      'High-flow hot-water washing for streetscapes, retail plazas, patios, transit shelters, playgrounds and civic spaces — for BIAs, municipalities and private commercial properties.',
    highlights: [
      'Sidewalks, plazas, drive-thru pads and walkways',
      'Gum removal programmes and targeted stain treatments',
      'Street furniture, transit shelters, playgrounds and amenities',
      'Pre- and post-event cleanup and recurring District Care',
    ],
    sections: [
      {
        id: 'hardscape-streetscape',
        heading: 'Hardscape & Streetscape Cleaning',
        summary: 'Deep hot-water surface cleaning that lifts ingrained grime, gum, food spills and winter salt from high-foot-traffic areas.',
        points: [
          'Retail plazas, main-street sidewalks, drive-thru pads and hospital or campus arrival zones',
          'Street furniture, benches, transit shelters, signage, fencing and playgrounds',
          'Gum removal programmes scheduled around pedestrian traffic',
        ],
      },
      {
        id: 'event-cleanup',
        heading: 'Event Ready & Post-Event Cleanup',
        summary: 'Exterior hardscape washing before and after street festivals, markets, tournaments and public events.',
        points: [
          'Hot-water washing for event plazas, walkways and outdoor seating areas',
          'Coordinated overnight or early-morning shifts so districts reopen clean',
          'Note: exterior washing scope (does not include garbage haul-away or washroom janitorial)',
        ],
      },
      {
        id: 'district-care',
        heading: 'Recurring District & Site Care',
        summary: 'Planned multi-visit maintenance for BIAs, municipalities, campuses and private commercial plazas.',
        points: [
          'Agreed seasonal or monthly schedule tailored to each district or plaza',
          'Shift-end progress reports and documented service history per location',
          'Combined easily with graffiti removal, bin-pad washing and hardscape sealing',
        ],
      },
    ],
    servedGroups: [
      { label: 'Municipal & Institutional', href: '/services/commercial/municipal-institutional' },
      { label: 'Retail & Restaurants', href: '/services/commercial/retail-restaurants' },
      { label: 'Property Management & Condos', href: '/services/commercial/property-management' },
      { label: 'Hospitality & Recreation', href: '/services/commercial/hospitality-recreation' },
    ],
    relatedServices: [
      { label: 'Graffiti Removal & Protection', href: '/services/commercial/graffiti-removal-protection' },
      { label: 'Bin Rooms, Chutes & Garbage Pads', href: '/services/commercial/bin-rooms-chutes-garbage-pads' },
      { label: 'Concrete Cleaning & Sealing', href: '/services/residential/concrete-cleaning-sealing' },
      { label: 'Stain Removal & Treatments', href: '/services/residential/stain-removal-treatments' },
    ],
    adsMatch: true,
  },
  {
    slug: 'graffiti-removal-protection',
    title: 'Graffiti Removal & Protection',
    eyebrow: 'Commercial · Buildings & Outdoor Spaces',
    image: '/h2go/graffiti.png',
    description:
      'Hot-water paint and graffiti removal, assessed wet media blasting, mural cleaning and anti-graffiti protective coatings for commercial and civic surfaces.',
    highlights: [
      'Hot-water graffiti and paint removal across masonry, metal and concrete',
      'Anti-graffiti sacrificial and permanent protective coatings',
      'Assessed mural cleaning and protective coating',
      'In-house wet media blasting where the surface calls for it',
    ],
    sections: [
      {
        id: 'removal',
        heading: 'Graffiti & Paint Removal',
        summary: 'Surface-safe removal using hot water, biodegradable removers and in-house wet media blasting where assessed.',
        points: [
          'Brick, concrete, stone, painted block, metal doors and utility enclosures',
          'Hot-water line and paint removal on paved and vertical surfaces',
          '24/7/365 response — reach H2GO any time to log an incident and plan attendance',
        ],
      },
      {
        id: 'anti-graffiti-coatings',
        heading: 'Anti-Graffiti Coatings & Murals',
        summary: 'Protect high-visibility walls, alleys and public art so future tags wash away cleanly without damaging the substrate.',
        points: [
          'Clear anti-graffiti coatings matched to brick, concrete and architectural finishes',
          'Assessed mural cleaning and protective coating for BIAs and commercial properties',
          'Can be requested as a standalone protective finish on clean surfaces',
        ],
      },
    ],
    servedGroups: [
      { label: 'Municipal & Institutional', href: '/services/commercial/municipal-institutional' },
      { label: 'Property Management & Condos', href: '/services/commercial/property-management' },
      { label: 'Parking Garages & Lots', href: '/services/commercial/parking-garages' },
      { label: 'Retail & Restaurants', href: '/services/commercial/retail-restaurants' },
    ],
    relatedServices: [
      { label: 'Sidewalks, Plazas & Public Spaces', href: '/services/commercial/sidewalks-plazas-public-spaces' },
      { label: 'Building & Roof Washing', href: '/services/commercial/building-roof-washing' },
      { label: 'Stain Removal & Treatments', href: '/services/residential/stain-removal-treatments' },
    ],
    finishingOnly: true,
  },
  {
    slug: 'bin-rooms-chutes-garbage-pads',
    title: 'Bin Rooms, Chutes & Garbage Pads',
    eyebrow: 'Commercial · Buildings & Outdoor Spaces',
    image: '/h2go/apartment-wash.png',
    description:
      'High-temperature degreasing, washing and odour control for residential condo chutes, bin rooms, commercial dumpster pads and restaurant grease-bin enclosures.',
    highlights: [
      'Garbage chutes, intake doors and compactor rooms',
      'Dumpster pads, corrals and grease-bin enclosures',
      'Hot-water degreasing and odour control',
      'Scheduled recurring visits under Commercial Care',
    ],
    sections: [
      {
        id: 'chutes-bin-rooms',
        heading: 'Garbage Chutes & Bin Rooms',
        summary: 'Thorough hot-water washing for multi-residential condos, apartments and commercial waste rooms.',
        points: [
          'Chute interiors, intake hoppers, compactor areas and bin-room floors',
          'Reduces buildup, grease and persistent odours in enclosed waste spaces',
          'Planned around collection days to minimize disruption for residents and staff',
        ],
      },
      {
        id: 'dumpster-grease-pads',
        heading: 'Dumpster & Grease-Bin Pads',
        summary: 'Heavy hot-water degreasing for outdoor waste corrals, loading areas and restaurant grease zones.',
        points: [
          'Lifts tracked grease, leachate and organic residue from concrete and asphalt pads',
          'Ideal for restaurants, QSR, plazas, gas stations, hotels and condo properties',
          'Pairs well with sidewalk, drive-thru and parking-garage maintenance visits',
        ],
      },
    ],
    servedGroups: [
      { label: 'Property Management & Condos', href: '/services/commercial/property-management' },
      { label: 'Retail & Restaurants', href: '/services/commercial/retail-restaurants' },
      { label: 'Hospitality & Recreation', href: '/services/commercial/hospitality-recreation' },
    ],
    relatedServices: [
      { label: 'Parking Garage & Lot Cleaning', href: '/services/commercial/parking-garages' },
      { label: 'Sidewalks, Plazas & Public Spaces', href: '/services/commercial/sidewalks-plazas-public-spaces' },
      { label: 'Stain Removal & Treatments', href: '/services/residential/stain-removal-treatments' },
    ],
  },
  {
    slug: 'warehouse-industrial-facility-cleaning',
    title: 'Warehouse, Industrial & Facility Cleaning',
    eyebrow: 'Commercial · Industrial, Food & Agricultural',
    image: '/h2go/industrial-services.png',
    description:
      'Specialist industrial and facility washing — floors, racking, overhead structures, machinery, tanks, food-facility zones, shutdowns and equipment deicing.',
    highlights: [
      'Warehouse floors, scrubbing, racking and crane rails',
      'Machinery, tanks, silos, vessels and assessed confined space',
      'Food facility floors, coolers and freezers (sanitation scoped per job)',
      'Shutdowns, changeovers and specialist equipment deicing',
    ],
    sections: [
      {
        id: 'warehouses-plants',
        heading: 'Warehouses, Floors & Overhead Structures',
        summary: 'Specialist industrial cleaning (not routine janitorial) built around production schedules and safety rules.',
        points: [
          'Floor washing, degreasing and mechanical floor scrubbing',
          'Racking, interior walls, overhead structures, beams and crane rails',
          'Shutdown and changeover cleaning planned with your plant team',
        ],
      },
      {
        id: 'machinery-tanks',
        heading: 'Machinery, Tanks, Silos & Confined Space',
        summary: 'Targeted hot-water and steam cleaning for industrial equipment and vessel interiors, assessed job by job.',
        points: [
          'Industrial equipment, conveyors, boilers and processing areas',
          'Tank, tanker, silo, bin and vessel interior cleaning',
          'Confined-space entry confirmed and planned per job during site assessment',
        ],
      },
      {
        id: 'food-facilities',
        heading: 'Food Facility Cleaning & Sanitation',
        summary: 'Kitchen floors, drains, coolers and freezers — with method, products, contact conditions and outcomes defined per job.',
        points: [
          'Deep hot-water cleaning for food production floors, trench drains, coolers and freezers',
          'Cleaning and sanitation scope defined for each site and production environment',
          'Pairs with Pan, Tray & Rack Cleaning for bakeries, kitchens and food producers',
        ],
      },
      {
        id: 'equipment-deicing',
        heading: 'Specialist Equipment Deicing',
        summary: 'Event-driven hot-water and steam deicing for hospital and industrial liquid-air equipment.',
        points: [
          'Safe thermal deicing for hospital oxygen/liquid-air vaporizers and industrial equipment',
          'Event-driven response — reach H2GO 24/7/365 to plan attendance',
          'Scope is specialist equipment deicing (not pavement, walkway or snow removal)',
        ],
      },
    ],
    servedGroups: [
      { label: 'Industrial & Food Processing', href: '/services/commercial/industrial-food' },
      { label: 'Retail & Restaurants', href: '/services/commercial/retail-restaurants' },
      { label: 'Municipal & Institutional', href: '/services/commercial/municipal-institutional' },
      { label: 'Fleet & Logistics', href: '/services/commercial/fleet-logistics' },
    ],
    relatedServices: [
      { label: 'Pan, Tray & Rack Cleaning', href: '/services/commercial/pan-tray-rack-cleaning' },
      { label: 'Equipment Washing', href: '/services/commercial/equipment-washing' },
      { label: 'Emergency 24/7/365 Response', href: '/emergency' },
    ],
  },
  {
    slug: 'pan-tray-rack-cleaning',
    title: 'Pan, Tray & Rack Cleaning',
    eyebrow: 'Commercial · Industrial, Food & Agricultural',
    image: '/h2go/sanitization.jpg',
    description:
      'Chemical-free hot-water cleaning for commercial baking pans, sheet trays, racks and food-service wares — removing baked-on carbon and grease without harsh caustic baths.',
    highlights: [
      'Chemical-free hot-water cleaning through H2GO’s purpose-built system',
      'Baking pans, sheet trays, cooling racks and commercial kitchen racks',
      'Drop off and collect at H2GO’s Grimsby facility (paid pickup by agreement)',
      'One-time restoration or recurring rotation schedules',
    ],
    sections: [
      {
        id: 'what-we-clean',
        heading: 'What We Clean',
        summary: 'Built for high-volume food operations where carbon buildup slows baking, affects heat transfer and takes hours to scrub by hand.',
        points: [
          'Sheet pans, muffin and loaf pans, pizza screens and baking trays',
          'Rolling bakery racks, oven racks and stainless prep racks',
          'Suitable for restaurants, bakeries, food manufacturers, hospitality, healthcare and school kitchens',
        ],
      },
      {
        id: 'how-it-works',
        heading: 'How It Works & Plain Facts',
        summary: 'Simple, reliable turnaround using high-temperature hot water without harsh chemical stripping.',
        points: [
          'Normally performed at H2GO’s site using our purpose-built hot-water cleaning system',
          'Customers normally drop off and collect; pickup and return may be arranged for a fee by agreement where time permits',
          'Quantities, item dimensions and turnaround times are confirmed during assessment',
        ],
      },
    ],
    servedGroups: [
      { label: 'Retail & Restaurants', href: '/services/commercial/retail-restaurants' },
      { label: 'Industrial & Food Processing', href: '/services/commercial/industrial-food' },
      { label: 'Hospitality & Recreation', href: '/services/commercial/hospitality-recreation' },
      { label: 'Municipal & Institutional', href: '/services/commercial/municipal-institutional' },
    ],
    relatedServices: [
      { label: 'Warehouse, Industrial & Facility Cleaning', href: '/services/commercial/warehouse-industrial-facility-cleaning#food-facilities' },
      { label: 'Bin Rooms, Chutes & Garbage Pads', href: '/services/commercial/bin-rooms-chutes-garbage-pads' },
      { label: 'Commercial Care', href: '/care#commercial-care' },
    ],
  },
  {
    slug: 'fleet-washing',
    title: 'Fleet Washing',
    eyebrow: 'Commercial · Fleet & Equipment',
    image: '/h2go/fleet.jpg',
    description:
      'On-site mobile hot-water washing for commercial trucks, trailers, vans, buses, dealership inventory, washouts, undercarriage salt flushing and yard wash bays.',
    highlights: [
      'Trucks, vans, trailers, buses, transit and dealer inventory',
      'Trailer & container washouts and suitable reefer units',
      'Undercarriage and winter salt flushing',
      'Wash bays, terminals and yard cleaning',
    ],
    sections: [
      {
        id: 'vehicles-inventory',
        heading: 'Trucks, Trailers, Transit & Dealership Inventory',
        summary: 'Mobile wash crews come directly to your yard or lot so vehicles stay on schedule without drivers waiting in line.',
        points: [
          'Tractors, straight trucks, box vans, delivery fleets, buses and transit vehicles',
          'Dealership inventory exterior washing on site',
          'Optional quote-time add-ons: engine-bay degrease, acid & brightener, undercarriage flush and tire shine',
        ],
      },
      {
        id: 'washouts-yards',
        heading: 'Washouts, Reefers, Terminals & Wash Bays',
        summary: 'Beyond exterior washing — keeping trailers, yards and wash facilities clean and ready.',
        points: [
          'Trailer and container interior washouts and suitable reefer units (defined scope)',
          'Undercarriage and road-salt flushing to help protect frames and running gear',
          'Terminal aprons, loading areas and wash-bay cleaning (exterior washing only — no interior cab detailing)',
        ],
      },
    ],
    servedGroups: [
      { label: 'Fleet & Logistics', href: '/services/commercial/fleet-logistics' },
      { label: 'Automotive Dealerships & Service Centres', href: '/services/commercial/automotive-dealerships' },
      { label: 'Construction & Development', href: '/services/commercial/construction-development' },
      { label: 'Municipal & Institutional', href: '/services/commercial/municipal-institutional' },
    ],
    relatedServices: [
      { label: 'Equipment Washing', href: '/services/commercial/equipment-washing' },
      { label: 'Emergency 24/7/365 Response', href: '/emergency' },
      { label: 'Commercial Care', href: '/care#commercial-care' },
    ],
  },
  {
    slug: 'equipment-washing',
    title: 'Equipment Washing',
    eyebrow: 'Commercial · Fleet & Equipment',
    image: '/h2go/truck-city.jpg',
    description:
      'High-flow hot-water degreasing and washing for heavy construction machinery, agricultural equipment, lube pits and workshop equipment.',
    highlights: [
      'Heavy, earthmoving and construction equipment',
      'Agricultural tractors, harvesters and farm machinery',
      'Lube pits, hoists and service-shop equipment',
      'On-site mobile washing with hot water and steam',
    ],
    sections: [
      {
        id: 'heavy-construction',
        heading: 'Heavy & Construction Equipment',
        summary: 'Remove caked mud, grease, hydraulic oil and jobsite buildup before inspection, transport or maintenance.',
        points: [
          'Excavators, loaders, dozers, cranes, lifts, compactors and paving equipment',
          'Heavy degreasing and tracks cleaning scoped at quote',
          'Mobile hot-water units reach active jobsites, yards and maintenance depots',
        ],
      },
      {
        id: 'agricultural-shop',
        heading: 'Agricultural & Workshop Equipment',
        summary: 'Farm machinery and service-centre equipment washed safely with biodegradable detergents.',
        points: [
          'Tractors, combines, sprayers, trailers and implements washed on the farm',
          'Lube pits, shop hoists, service bays and workshop equipment',
          'Cleaning only — mechanical servicing and repairs remain with your shop team',
        ],
      },
    ],
    servedGroups: [
      { label: 'Construction & Development', href: '/services/commercial/construction-development' },
      { label: 'Farms & Agriculture', href: '/services/commercial/farms-agriculture' },
      { label: 'Automotive Dealerships & Service Centres', href: '/services/commercial/automotive-dealerships' },
      { label: 'Industrial & Food Processing', href: '/services/commercial/industrial-food' },
    ],
    relatedServices: [
      { label: 'Fleet Washing', href: '/services/commercial/fleet-washing' },
      { label: 'Warehouse, Industrial & Facility Cleaning', href: '/services/commercial/warehouse-industrial-facility-cleaning' },
      { label: 'Shrink Wrapping', href: '/services/residential/shrink-wrapping' },
    ],
  },
  {
    slug: 'painting-coatings-line-painting',
    title: 'Painting, Coatings & Line Painting',
    eyebrow: 'Commercial · Restore, Protect & Finish',
    image: '/h2go/parking-garage.jpg',
    description:
      'Commercial line painting and stencils, garage and building painting, traffic-deck and protective coatings, and window caulking — coordinated from wash to finish.',
    highlights: [
      'Parking stall lines, arrows, curbs and safety stencils',
      'Garage walls, columns and commercial building painting',
      'Traffic-deck, protective and waterproof coatings',
      'Commercial window caulking and joint finishing',
    ],
    sections: [
      {
        id: 'line-painting',
        heading: 'Line Painting & Stencils',
        summary: 'Crisp, legible markings for parking garages, surface lots, loading zones and warehouse aisles.',
        points: [
          'Parking stalls, accessible bays, directional arrows, crosswalks and fire-route curbs',
          'Numbering, reserved stalls and custom safety stencils',
          'Available right after garage/lot washing or as a standalone finish on clean surfaces',
        ],
      },
      {
        id: 'painting-coatings',
        heading: 'Garage & Building Painting, Coatings & Caulking',
        summary: 'Protective finishes coordinated under one H2GO call once surfaces are clean and prepared.',
        points: [
          'Parking-garage wall, ceiling and column painting to brighten underground decks',
          'Traffic-deck, protective and waterproof coatings (note: roof coatings are not offered)',
          'Commercial window caulking coordinated alongside exterior washing and glass care',
        ],
      },
    ],
    servedGroups: [
      { label: 'Parking Garages & Lots', href: '/services/commercial/parking-garages' },
      { label: 'Property Management & Condos', href: '/services/commercial/property-management' },
      { label: 'Retail & Restaurants', href: '/services/commercial/retail-restaurants' },
      { label: 'Industrial & Food Processing', href: '/services/commercial/industrial-food' },
    ],
    relatedServices: [
      { label: 'Parking Garage & Lot Cleaning', href: '/services/commercial/parking-garages' },
      { label: 'Concrete Cleaning & Sealing', href: '/services/residential/concrete-cleaning-sealing' },
      { label: 'Asphalt Sealing & Repairs', href: '/services/residential/asphalt-sealing-repairs' },
      { label: 'Commercial Windows & Films', href: '/services/commercial/commercial-windows-films' },
    ],
    adsMatch: true,
    finishingOnly: true,
  },
];

export function findCommercialService(slug: string) {
  return commercialServices.find(s => s.slug === slug);
}
