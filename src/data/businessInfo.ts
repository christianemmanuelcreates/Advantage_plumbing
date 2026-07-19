// Business Information Constants
export const BUSINESS_INFO = {
  phone: '6157811239',
  phoneFormatted: '(615) 781-1239',
  email: 'Info@advantageplumbingtn.com',
  name: 'Advantage Plumbing',
  tagline: '20+ years serving Middle Tennessee families',
  address: {
    street: '',
    city: 'Nolensville',
    state: 'TN',
    zip: ''
  },
  serviceArea: 'Middle Tennessee (Nashville metro + surrounding cities)',
  experience: '20+ years of local experience',
  businessType: '100% family-owned',
  credentials: 'Fully licensed and insured in Tennessee'
};

export const CONTACT_METHODS = {
  phone: {
    number: BUSINESS_INFO.phone,
    formatted: BUSINESS_INFO.phoneFormatted,
    href: `tel:${BUSINESS_INFO.phone}`,
    label: 'Call Now'
  },
  email: {
    address: BUSINESS_INFO.email,
    href: `mailto:${BUSINESS_INFO.email}`,
    label: 'Email Us'
  }
};