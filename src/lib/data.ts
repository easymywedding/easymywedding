export const weddingThemes = [
  {
    id: 'theme-1',
    name: 'Traditional Temple Wedding',
    description: 'Embrace the divine rituals and heritage of Kerala.',
    imageId: 'theme-traditional'
  },
  {
    id: 'theme-2',
    name: 'Modern Backwater Bliss',
    description: 'A contemporary celebration amidst serene backwaters.',
    imageId: 'theme-modern'
  },
  {
    id: 'theme-3',
    name: 'Coastal Beach Ceremony',
    description: 'Say "I do" with the sound of waves and a golden sunset.',
    imageId: 'theme-beach'
  }
];

export interface Vendor {
  id: string;
  name: string;
  service: 'Photography' | 'Catering' | 'Venue' | 'Makeup Artistry';
  priceRange: string;
  contact: string;
  imageId: string;
  bookedDays: Date[];
}

const today = new Date();
const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);

export const vendors: Vendor[] = [
  {
    id: 'vendor-1',
    name: 'Pixel Perfect Snaps',
    service: 'Photography',
    priceRange: '₹50,000 - ₹1,50,000',
    contact: 'contact@pixelperfect.com',
    imageId: 'vendor-photographer-1',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18)]
  },
  {
    id: 'vendor-2',
    name: 'Sadhya Delights',
    service: 'Catering',
    priceRange: '₹800 - ₹2,500 per plate',
    contact: 'info@sadhyadelights.in',
    imageId: 'vendor-caterer-1',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 10), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 11), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 25)]
  },
  {
    id: 'vendor-3',
    name: 'The Riverfront Palace',
    service: 'Venue',
    priceRange: '₹2,00,000 - ₹5,00,000 per day',
    contact: 'bookings@riverfront.com',
    imageId: 'vendor-venue-1',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 16), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 28), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 29)]
  },
  {
    id: 'vendor-4',
    name: 'Anu\'s Bridal Makeovers',
    service: 'Makeup Artistry',
    priceRange: '₹25,000 - ₹75,000',
    contact: 'anu@makeovers.com',
    imageId: 'vendor-makeup-1',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18), new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 5)]
  }
];

export const featuredVendors = vendors.slice(0, 3);
