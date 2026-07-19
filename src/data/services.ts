// Service Data for Dynamic Components
export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  symptoms: string[];
  keywords: string;
  slug: string;
}

export const SERVICES: Service[] = [
  {
    id: 'bathroom-plumbing',
    icon: '🚿',
    title: 'Bathroom Plumbing',
    description: 'Complete water supply and waste removal systems',
    symptoms: [
      'Slow drains or gurgling sounds',
      'Water stains on walls/ceilings', 
      'Low water pressure issues'
    ],
    keywords: 'Bathroom Plumbing Nashville, Bathroom Plumber TN',
    slug: 'bathroom-plumbing'
  },
  {
    id: 'toilet-repair-replace',
    icon: '🚽',
    title: 'Toilet Repair & Replace',
    description: 'Fix persistent clogs, leaks, and efficiency issues',
    symptoms: [
      'Frequent clogs requiring plunging',
      'Water pooling around toilet base',
      'Running water or poor flushing'
    ],
    keywords: 'Toilet Replacement Nashville, Toilet Repair TN',
    slug: 'toilet-repair-replace'
  },
  {
    id: 'faucet-repair-replace',
    icon: '🚰',
    title: 'Faucet Repair & Replace',
    description: 'Fix drips, improve flow, upgrade fixtures',
    symptoms: [
      'Dripping or continuous water flow',
      'Low water pressure or irregular flow',
      'Handle difficulty or looseness'
    ],
    keywords: 'Faucet Replacement Nashville, Kitchen Faucet Repair',
    slug: 'faucet-repair-replace'
  },
  {
    id: 'sink-replacement',
    icon: '🪣',
    title: 'Sink Replacement',
    description: 'Kitchen and bathroom sink installations',
    symptoms: [
      'Cracks or chips in sink basin',
      'Staining that won\'t clean',
      'Poor drainage or frequent clogs'
    ],
    keywords: 'Sink Replacement Nashville, Bathroom Sink Install',
    slug: 'sink-replacement'
  },
  {
    id: 'tub-shower-replace',
    icon: '🛁',
    title: 'Tub & Shower Replace',
    description: 'Safety upgrades and accessibility improvements',
    symptoms: [
      'Persistent mold or mildew growth',
      'Cracked or damaged surround',
      'Difficulty entering/exiting safely'
    ],
    keywords: 'Tub Replacement Nashville, Walk-in Shower Install',
    slug: 'shower-tub-services'
  },
  {
    id: 'water-heater-service',
    icon: '🔥',
    title: 'Water Heater Service',
    description: 'Repair, maintenance, and replacement services',
    symptoms: [
      'Inconsistent water temperature',
      'Strange noises from unit',
      'Discolored or rusty water'
    ],
    keywords: 'Water Heater Service Nashville, Water Heater Repair',
    slug: 'water-heater-service'
  },
  {
    id: 'drain-cleaning',
    icon: '🕳️',
    title: 'Drain Cleaning',
    description: 'Clear blockages and resolve drainage issues',
    symptoms: [
      'Multiple drains backing up',
      'Gurgling sounds from drains',
      'Sewage odors in home'
    ],
    keywords: 'Drain Cleaning Nashville, Clogged Drain Repair',
    slug: 'drain-cleaning'
  },
  {
    id: 'emergency-plumbing',
    icon: '🚨',
    title: 'Emergency Plumbing',
    description: '24/7 urgent plumbing repairs and services',
    symptoms: [
      'Burst pipes or water leaks',
      'No hot water',
      'Severe drain backups'
    ],
    keywords: 'Emergency Plumber Nashville, 24/7 Plumbing Service',
    slug: 'emergency-plumbing'
  },
  {
    id: 'kitchen-plumbing',
    icon: '🍽️',
    title: 'Kitchen Plumbing',
    description: 'Complete kitchen plumbing solutions and appliance connections',
    symptoms: [
      'Dishwasher connection issues',
      'Garbage disposal problems',
      'Kitchen sink drainage issues'
    ],
    keywords: 'Kitchen Plumbing Nashville, Kitchen Sink Repair',
    slug: 'kitchen-plumbing'
  },
  {
    id: 'garbage-disposal',
    icon: '🗑️',
    title: 'Garbage Disposal',
    description: 'Installation, repair, and maintenance services',
    symptoms: [
      'Disposal not turning on',
      'Strange grinding noises',
      'Frequent clogs or jams'
    ],
    keywords: 'Garbage Disposal Repair Nashville, Disposal Installation',
    slug: 'garbage-disposal'
  },
  {
    id: 'leak-detection-repair',
    icon: '🔍',
    title: 'Leak Detection & Repair',
    description: 'Find and fix hidden water leaks throughout your home',
    symptoms: [
      'Unexplained water bill increases',
      'Damp spots on walls or floors',
      'Musty odors or mold growth'
    ],
    keywords: 'Leak Detection Nashville, Water Leak Repair',
    slug: 'leak-detection-repair'
  },
  {
    id: 'pipe-repair-replacement',
    icon: '🔧',
    title: 'Pipe Repair & Replacement',
    description: 'Comprehensive pipe services for lasting solutions',
    symptoms: [
      'Low water pressure',
      'Discolored water',
      'Visible pipe corrosion'
    ],
    keywords: 'Pipe Replacement Nashville, Pipe Repair TN',
    slug: 'pipe-repair-replacement'
  }
];

// Helper function to find service by ID or slug
export const findServiceBySlug = (slug: string): Service | undefined => {
  return SERVICES.find(service => service.slug === slug || service.id === slug);
};

export const findServiceById = (id: string): Service | undefined => {
  return SERVICES.find(service => service.id === id);
};