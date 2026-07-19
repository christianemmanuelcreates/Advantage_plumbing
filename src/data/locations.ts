// Location Data for Dynamic Components
export interface Location {
  id: string;
  name: string;
  description: string;
  tier: number;
  slug: string;
}

export const LOCATIONS: Location[] = [
  // Tier 1 Cities
  { 
    id: 'nashville', 
    name: 'Nashville', 
    description: 'Metro Hub • Historic Homes • High-Rise Condos', 
    tier: 1,
    slug: 'nashville-location'
  },
  { 
    id: 'franklin', 
    name: 'Franklin', 
    description: 'Historic Downtown • Luxury Homes • Premium Services', 
    tier: 1,
    slug: 'franklin-location'
  },
  { 
    id: 'brentwood', 
    name: 'Brentwood', 
    description: 'Luxury Community • Smart Home Integration', 
    tier: 1,
    slug: 'brentwood-location'
  },
  { 
    id: 'murfreesboro', 
    name: 'Murfreesboro', 
    description: 'MTSU Area • Growing Community • New Construction', 
    tier: 1,
    slug: 'murfreesboro-location'
  },
  
  // Tier 2 Cities
  { 
    id: 'mt-juliet', 
    name: 'Mt. Juliet', 
    description: 'Family Communities • New Homes', 
    tier: 2,
    slug: 'mt-juliet-location'
  },
  { 
    id: 'nolensville', 
    name: 'Nolensville', 
    description: 'Our Home Base • Local Expertise', 
    tier: 2,
    slug: 'nolensville-location'
  },
  { 
    id: 'hendersonville', 
    name: 'Hendersonville', 
    description: 'Lake Community • Established Homes', 
    tier: 2,
    slug: 'hendersonville-location'
  },
  { 
    id: 'hermitage', 
    name: 'Hermitage', 
    description: 'Residential Focus • Family Services', 
    tier: 2,
    slug: 'hermitage-location'
  },
  
  // Tier 3 Cities
  { 
    id: 'lavergne', 
    name: 'LaVergne', 
    description: 'Small Town Service', 
    tier: 3,
    slug: 'lavergne-location'
  },
  { 
    id: 'old-hickory', 
    name: 'Old Hickory', 
    description: 'Historic Area • Vintage Homes', 
    tier: 3,
    slug: 'old-hickory-location'
  },
  { 
    id: 'bellevue', 
    name: 'Bellevue', 
    description: 'West Nashville • Suburban Families', 
    tier: 3,
    slug: 'bellevue-location'
  },
  { 
    id: 'arrington', 
    name: 'Arrington', 
    description: 'Rural Properties • Country Homes', 
    tier: 3,
    slug: 'arrington-location'
  }
];

// Helper functions
export const findLocationBySlug = (slug: string): Location | undefined => {
  return LOCATIONS.find(location => location.slug === slug || location.id === slug);
};

export const findLocationById = (id: string): Location | undefined => {
  return LOCATIONS.find(location => location.id === id);
};

export const getLocationsByTier = (tier: number): Location[] => {
  return LOCATIONS.filter(location => location.tier === tier);
};