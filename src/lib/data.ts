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


export const vendorMenu = [
    {
      title: 'Photographers',
      items: [
        { title: 'Photographers', href: '/vendors/photographers' },
      ],
      viewAll: { title: 'View All Photographers', href: '/vendors/photographers' },
    },
    {
      title: 'Makeup',
      items: [
        { title: 'Bridal Makeup', href: '/vendors/bridal-makeup' },
        { title: 'Family Makeup', href: '/vendors/family-makeup' },
      ],
      viewAll: { title: 'View All Makeup', href: '/vendors/makeup' },
    },
    {
      title: 'Pre Wedding Shoot',
      items: [
        { title: 'Pre Wedding Shoot Locations', href: '/vendors/pre-wedding-locations' },
        { title: 'Pre Wedding Photographers', href: '/vendors/pre-wedding-photographers' },
      ],
    },
    {
      title: 'Planning & Decor',
      items: [
        { title: 'Wedding Planners', href: '/vendors/planners' },
        { title: 'Decorators', href: '/vendors/decorators' },
      ],
      viewAll: { title: 'View All Planning & Decor', href: '/vendors/planning-decor' },
    },
    {
      title: 'Bridal Wear',
      items: [
        { title: 'Bridal Lehengas', href: '/vendors/lehengas' },
        { title: 'Kanjeevaram / Silk Sarees', href: '/vendors/sarees' },
        { title: 'Cocktail Gowns', href: '/vendors/gowns' },
        { title: 'Trousseau Sarees', href: '/vendors/trousseau-sarees' },
        { title: 'Bridal Lehenga on Rent', href: '/vendors/lehenga-rent' },
      ],
      viewAll: { title: 'View All Bridal Wear', href: '/vendors/bridal-wear' },
    },
    {
      title: 'Groom Wear',
      items: [
        { title: 'Sherwani', href: '/vendors/sherwani' },
        { title: 'Wedding Suits / Tuxes', href: '/vendors/suits' },
        { title: 'Sherwani On Rent', href: '/vendors/sherwani-rent' },
      ],
      viewAll: { title: 'View All Groom Wear', href: '/vendors/groom-wear' },
    },
    {
      title: 'Mehndi',
      items: [
        { title: 'Mehendi Artist', href: '/vendors/mehndi' },
      ],
      viewAll: { title: 'View All Mehndi', href: '/vendors/mehndi' },
    },
    {
      title: 'Jewellery & Accessories',
      items: [
        { title: 'Jewellery', href: '/vendors/jewellery' },
        { title: 'Flower Jewellery', href: '/vendors/flower-jewellery' },
        { title: 'Bridal Jewellery on Rent', href: '/vendors/jewellery-rent' },
        { title: 'Accessories', href: '/vendors/accessories' },
      ],
      viewAll: { title: 'View All Jewellery & Accessories', href: '/vendors/jewellery-accessories' },
    },
    {
      title: 'Invites & Gifts',
      items: [
        { title: 'Invitations', href: '/vendors/invitations' },
        { title: 'Favors', href: '/vendors/favors' },
        { title: 'Trousseau Packers', href: '/vendors/trousseau-packers' },
        { title: 'Invitation Gifts', href: '/vendors/invitation-gifts' },
        { title: 'Mehndi Favors', href: '/vendors/mehndi-favors' },
      ],
      viewAll: { title: 'View All Invites & Gifts', href: '/vendors/invites-gifts' },
    },
    {
      title: 'Food',
      items: [
        { title: 'Catering Services', href: '/vendors/catering' },
        { title: 'Cake', href: '/vendors/cake' },
        { title: 'Chaat & Food Stalls', href: '/vendors/chaat' },
        { title: 'Bartenders', href: '/vendors/bartenders' },
      ],
      viewAll: { title: 'View All Food', href: '/vendors/food' },
    },
    {
      title: 'Pandits',
      items: [
        { title: 'Wedding Pandits', href: '/vendors/pandits' },
      ],
    },
    {
      title: 'Music & Dance',
      items: [
        { title: 'DJs', href: '/vendors/djs' },
        { title: 'Sangeet Choreographer', href: '/vendors/choreographer' },
        { title: 'Wedding Entertainment', href: '/vendors/entertainment' },
      ],
      viewAll: { title: 'View All Music & Dance', href: '/vendors/music-dance' },
    },
    {
        title: 'Bridal Grooming',
        items: [
            { title: 'Beauty and Wellness', href: '/vendors/bridal-grooming' },
        ]
    }
  ].reduce((acc, curr) => {
      // a little hack to chunk the array into columns for the UI
      const last = acc[acc.length - 1];
      if (!last || last.length === 4) {
        acc.push([curr]);
      } else {
        last.push(curr);
      }
      return acc;
  }, [] as { title: string, items: { title: string, href: string }[], viewAll?: { title: string, href: string } }[][]).flat();
  
