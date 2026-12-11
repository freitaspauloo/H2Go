// Navigation structure from the Approved Website Architecture (Anthony, Nov 24 – Dec 8, 2026).

export type MenuItem = {
  label: string;
  description?: string;
  href: string;
};

export type MenuGroup = {
  heading: string;
  description?: string;
  items: MenuItem[];
};

export const residentialMenuGroups: MenuGroup[] = [
  {
    heading: 'House, Roof & Windows',
    items: [
      { label: 'House Washing', description: 'Siding, brick, stucco and trim; assessed siding restoration', href: '/services/residential/house-washing' },
      { label: 'Roof Cleaning', description: 'Moss, algae and black streaks', href: '/services/residential/roof-cleaning' },
      { label: 'Gutter Cleaning & Guards', description: 'Gutters and downspouts cleared; guards fitted', href: '/services/residential/gutter-cleaning-guards' },
      { label: 'Window Cleaning & Films', description: 'Interior and exterior cleaning; privacy, UV & security films', href: '/services/residential/window-cleaning' },
      { label: 'Solar Panel Cleaning', description: 'Safe exterior cleaning so panels can do their job', href: '/services/residential/solar-panel-cleaning' },
    ],
  },
  {
    heading: 'Driveways, Patios & Outdoor Surfaces',
    description: 'Concrete, interlock, asphalt, flagstone and other suitable hardscapes',
    items: [
      { label: 'Concrete Cleaning & Sealing', description: 'Standard, exposed aggregate and stamped concrete', href: '/services/residential/concrete-cleaning-sealing' },
      { label: 'Interlock Restoration & Repair', description: 'Cleaning, sanding, repairs and sealing', href: '/services/residential/interlock-restoration-repair' },
      { label: 'Asphalt Sealing & Repairs', description: 'Premium sealing and small repairs', href: '/services/residential/asphalt-sealing-repairs' },
      { label: 'Deck & Fence Cleaning & Staining', description: 'Washing, preparation, staining and protection', href: '/services/residential/deck-patio-power-washing' },
    ],
  },
  {
    heading: 'Stain Removal & Treatments',
    items: [
      { label: 'Stain Removal & Treatments', description: 'Oil, rust, gum, graffiti and more', href: '/services/residential/stain-removal-treatments' },
    ],
  },
  {
    heading: 'Seasonal Protection & Recreation',
    items: [
      { label: 'Shrink Wrapping', description: 'Patio furniture, cottages, boats and more', href: '/services/residential/shrink-wrapping' },
      { label: 'Boats, RVs & Docks', description: 'Washing, wrapping and seasonal care', href: '/services/residential/boats-rvs-docks' },
    ],
  },
];

export const residentialMenuAlso: MenuItem[] = [
  { label: 'Packages', description: 'Several services planned together', href: '/services/residential#packages' },
  { label: 'Selling or Moving In', description: 'Sellers, buyers and realtors', href: '/selling-or-moving-in' },
  { label: 'Home Care Club', description: 'Ongoing care for your home', href: '/care#residential-care' },
  { label: 'All Residential Services', href: '/services?division=residential' },
];

export const commercialByServiceGroups: MenuGroup[] = [
  {
    heading: 'Buildings & Outdoor Spaces',
    items: [
      { label: 'Building & Roof Washing', description: 'Façades, roofs, entrances and canopies', href: '/services/commercial/building-roof-washing' },
      { label: 'Commercial Window Cleaning', description: 'Low-rise to high-rise, inside and out', href: '/services/commercial/commercial-windows-films' },
      { label: 'Sidewalks, Plazas & Public Spaces', description: 'Streetscapes, patios, public areas and events', href: '/services/commercial/sidewalks-plazas-public-spaces' },
      { label: 'Bin Rooms, Chutes & Garbage Pads', href: '/services/commercial/bin-rooms-chutes-garbage-pads' },
      { label: 'Graffiti Removal & Protection', href: '/services/commercial/graffiti-removal-protection' },
      { label: 'Post-Construction & Site Cleaning', href: '/services/commercial/construction-development' },
      { label: 'Solar Panel Cleaning', href: '/services/residential/solar-panel-cleaning' },
    ],
  },
  {
    heading: 'Parking & Drainage',
    items: [
      { label: 'Parking Garage & Lot Cleaning', description: 'Deep & maintenance cleaning for decks, ramps and lots', href: '/services/commercial/parking-garages' },
      { label: 'Sweeping & Power Flushing', href: '/services/commercial/parking-garages/parking-wash' },
      { label: 'Catch Basins, Drains & Separators', description: 'Including pipe jetting', href: '/services/commercial/parking-garages/parking-wash' },
    ],
  },
  {
    heading: 'Industrial, Food & Agricultural',
    items: [
      { label: 'Warehouse, Industrial & Facility Cleaning', description: 'Floors, overhead structures and machinery', href: '/services/commercial/warehouse-industrial-facility-cleaning' },
      { label: 'Food Facility Cleaning', description: 'Kitchen floors, coolers and freezers', href: '/services/commercial/warehouse-industrial-facility-cleaning#food-facilities' },
      { label: 'Pan, Tray & Rack Cleaning', href: '/services/commercial/pan-tray-rack-cleaning' },
      { label: 'Agricultural Facility Cleaning', description: 'Barns, greenhouses, feed and water lines', href: '/services/commercial/farms-agriculture' },
    ],
  },
  {
    heading: 'Fleet & Equipment',
    items: [
      { label: 'Fleet Washing', description: 'Trucks, trailers, buses and dealer inventory', href: '/services/commercial/fleet-washing' },
      { label: 'Equipment Washing', description: 'Heavy, construction and farm equipment', href: '/services/commercial/equipment-washing' },
      { label: 'Marine Vessels & Docks', href: '/services/residential/boats-rvs-docks' },
    ],
  },
  {
    heading: 'Restore, Protect & Finish',
    items: [
      { label: 'Concrete Cleaning & Sealing', href: '/services/residential/concrete-cleaning-sealing' },
      { label: 'Interlock Restoration & Repair', href: '/services/residential/interlock-restoration-repair' },
      { label: 'Asphalt Sealing & Repairs', href: '/services/residential/asphalt-sealing-repairs' },
      { label: 'Deck & Fence Washing & Staining', href: '/services/residential/deck-patio-power-washing' },
      { label: 'Window Films', description: 'Security, privacy, UV and bird-deterrent', href: '/services/commercial/commercial-windows-films#films' },
      { label: 'Painting, Coatings & Line Painting', href: '/services/commercial/painting-coatings-line-painting' },
    ],
  },
];

export const commercialSharedRoutes: MenuItem[] = [
  { label: 'Stain Removal & Treatments', href: '/services/residential/stain-removal-treatments' },
  { label: 'Shrink Wrapping', href: '/services/residential/shrink-wrapping' },
  { label: 'Commercial Care', href: '/care#commercial-care' },
  { label: 'All Commercial Services', href: '/services?division=commercial' },
];

export const commercialByBusinessItems: MenuItem[] = [
  { label: 'Property Management & Condos', description: 'Condos, offices and managed portfolios', href: '/services/commercial/property-management' },
  { label: 'Parking Garages & Lots', description: 'Any property with a garage or lot', href: '/services/commercial/parking-garages' },
  { label: 'Retail & Restaurants', description: 'Restaurants, bakeries, plazas and gas stations', href: '/services/commercial/retail-restaurants' },
  { label: 'Automotive Dealerships & Service Centres', description: 'Showrooms, service bays and inventory', href: '/services/commercial/automotive-dealerships' },
  { label: 'Hospitality & Recreation', description: 'Hotels, clubs, marinas and seasonal outdoor spaces', href: '/services/commercial/hospitality-recreation' },
  { label: 'Industrial & Food Processing', description: 'Warehouses, plants and food production', href: '/services/commercial/industrial-food' },
  { label: 'Construction & Development', description: 'New builds, sites and sales centres', href: '/services/commercial/construction-development' },
  { label: 'Municipal & Institutional', description: 'Streetscapes, healthcare, campuses and utilities', href: '/services/commercial/municipal-institutional' },
  { label: 'Fleet & Logistics', description: 'Vehicles, terminals, yards and wash facilities', href: '/services/commercial/fleet-logistics' },
  { label: 'Farms & Agriculture', description: 'Barns, greenhouses and farm equipment', href: '/services/commercial/farms-agriculture' },
];
