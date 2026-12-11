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
  { label: 'Home Care Club', description: 'Ongoing care for your home', href: '/care#residential-care' },
  { label: 'All Residential Services', href: '/services/residential#offerings' },
];

export const commercialByServiceGroups: MenuGroup[] = [
  {
    heading: 'Buildings & Outdoor Spaces',
    items: [
      { label: 'Building & Roof Washing', description: 'Façades, roofs, entrances and canopies', href: '/services/commercial/property-management/property-wash' },
      { label: 'Commercial Window Cleaning', description: 'Low-rise to high-rise, inside and out', href: '/services/commercial/retail-restaurants-automotive/restaurants-shops' },
      { label: 'Sidewalks, Plazas & Public Spaces', description: 'Streetscapes, patios, public areas and events', href: '/services/commercial/municipal-institutional/municipalities-bias' },
      { label: 'Bin Rooms, Chutes & Garbage Pads', href: '/services/commercial/property-management/property-wash' },
      { label: 'Graffiti Removal & Protection', href: '/services/commercial/municipal-institutional/municipalities-bias' },
      { label: 'Post-Construction & Site Cleaning', href: '/services/commercial/construction-development/construction-exterior' },
      { label: 'Solar Panel Cleaning', href: '/services/residential/solar-panel-cleaning' },
    ],
  },
  {
    heading: 'Parking & Drainage',
    items: [
      { label: 'Parking Garage & Lot Cleaning', description: 'Deep & maintenance cleaning for decks, ramps and lots', href: '/services/commercial/parking-garages/parking-wash' },
      { label: 'Sweeping & Power Flushing', href: '/services/commercial/parking-garages/parking-wash' },
      { label: 'Catch Basins, Drains & Separators', description: 'Including pipe jetting', href: '/services/commercial/parking-garages/parking-wash' },
    ],
  },
  {
    heading: 'Industrial, Food & Agricultural',
    items: [
      { label: 'Warehouse, Industrial & Facility Cleaning', description: 'Floors, overhead structures and machinery', href: '/services/commercial/industrial-food/warehouses-manufacturing' },
      { label: 'Food Facility Cleaning', description: 'Kitchen floors, coolers and freezers', href: '/services/commercial/industrial-food/food-beverage' },
      { label: 'Pan, Tray & Rack Cleaning', href: '/services/commercial/industrial-food/food-beverage' },
      { label: 'Agricultural Facility Cleaning', description: 'Barns, greenhouses, feed and water lines', href: '/services/commercial/farms-agriculture/agricultural-wash' },
    ],
  },
  {
    heading: 'Fleet & Equipment',
    items: [
      { label: 'Fleet Washing', description: 'Trucks, trailers, buses and dealer inventory', href: '/services/commercial/fleet-logistics/fleet-washing' },
      { label: 'Equipment Washing', description: 'Heavy, construction and farm equipment', href: '/services/commercial/industrial-food/warehouses-manufacturing' },
      { label: 'Marine Vessels & Docks', href: '/services/commercial/hospitality-recreation/hospitality-wash' },
    ],
  },
  {
    heading: 'Restore, Protect & Finish',
    items: [
      { label: 'Concrete Cleaning & Sealing', href: '/services/residential/concrete-cleaning-sealing' },
      { label: 'Interlock Restoration & Repair', href: '/services/residential/interlock-restoration-repair' },
      { label: 'Asphalt Sealing & Repairs', href: '/services/residential/asphalt-sealing-repairs' },
      { label: 'Deck & Fence Washing & Staining', href: '/services/residential/deck-patio-power-washing' },
      { label: 'Window Films', description: 'Security, privacy, UV and bird-deterrent', href: '/services/residential/window-cleaning' },
      { label: 'Painting, Coatings & Line Painting', href: '/services/commercial/parking-garages/parking-wash' },
    ],
  },
];

export const commercialSharedRoutes: MenuItem[] = [
  { label: 'Stain Removal & Treatments', href: '/services/residential/stain-removal-treatments' },
  { label: 'Shrink Wrapping', href: '/services/residential/shrink-wrapping' },
  { label: 'Commercial Care', href: '/care#commercial-care' },
  { label: 'All Commercial Services', href: '/services/commercial' },
];

export const commercialByBusinessItems: MenuItem[] = [
  { label: 'Property Management & Condos', description: 'Condos, offices and managed portfolios', href: '/services/commercial/property-management' },
  { label: 'Parking Garages & Lots', description: 'Any property with a garage or lot', href: '/services/commercial/parking-garages' },
  { label: 'Retail & Restaurants', description: 'Restaurants, bakeries, plazas and gas stations', href: '/services/commercial/retail-restaurants-automotive/restaurants-shops' },
  { label: 'Automotive Dealerships & Service Centres', description: 'Showrooms, service bays and inventory', href: '/services/commercial/retail-restaurants-automotive/dealerships-service-shops' },
  { label: 'Hospitality & Recreation', description: 'Hotels, clubs, marinas and seasonal outdoor spaces', href: '/services/commercial/hospitality-recreation' },
  { label: 'Industrial & Food Processing', description: 'Warehouses, plants and food production', href: '/services/commercial/industrial-food' },
  { label: 'Construction & Development', description: 'New builds, sites and sales centres', href: '/services/commercial/construction-development' },
  { label: 'Municipal & Institutional', description: 'Streetscapes, healthcare, campuses and utilities', href: '/services/commercial/municipal-institutional' },
  { label: 'Fleet & Logistics', description: 'Vehicles, terminals, yards and wash facilities', href: '/services/commercial/fleet-logistics' },
  { label: 'Farms & Agriculture', description: 'Barns, greenhouses and farm equipment', href: '/services/commercial/farms-agriculture' },
];
