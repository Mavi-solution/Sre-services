// Company details shared by the contact page, footer, ODC page and SEO structured data.

export const SITE_URL = 'https://www.mavisolution.com';

export const ODC_ADDRESS = {
  label: 'Offshore Development Center',
  street: 'AGS Colony, 3rd Main Road, East Coast Road, Kottivakkam',
  city: 'Chennai',
  region: 'Tamil Nadu',
  postalCode: '600041',
  country: 'India',
  countryCode: 'IN',
};

export const ODC_ADDRESS_LINES = [
  'AGS Colony, 3rd Main Road,',
  'East Coast Road, Kottivakkam,',
  'Chennai, Tamil Nadu 600041, India',
];

export const ODC_ADDRESS_ONE_LINE =
  'AGS Colony, 3rd Main Road, East Coast Road, Kottivakkam, Chennai, Tamil Nadu 600041, India';

export const ODC_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ODC_ADDRESS_ONE_LINE
)}`;
