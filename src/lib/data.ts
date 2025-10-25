export const weddingThemes = [
  {
    id: 'theme-1',
    name: 'Traditional Temple Wedding',
    description: 'Embrace the divine rituals and heritage of Kerala.',
    imageId: 'theme-traditional',
  },
  {
    id: 'theme-2',
    name: 'Modern Backwater Bliss',
    description: 'A contemporary celebration amidst serene backwaters.',
    imageId: 'theme-modern',
  },
  {
    id: 'theme-3',
    name: 'Coastal Beach Ceremony',
    description: 'Say "I do" with the sound of waves and a golden sunset.',
    imageId: 'theme-beach',
  },
];

export interface Vendor {
  id: string;
  name: string;
  service: string;
  categorySlug: string;
  priceRange: string;
  contact: string;
  whatsapp: string;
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
    categorySlug: 'photographers',
    priceRange: '₹50,000 - ₹1,50,000',
    contact: 'contact@pixelperfect.com',
    whatsapp: '919876543210',
    imageId: 'vendor-photographer-1',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18),
    ],
  },
  {
    id: 'vendor-2',
    name: 'Sadhya Delights',
    service: 'Catering',
    categorySlug: 'catering',
    priceRange: '₹800 - ₹2,500 per plate',
    contact: 'info@sadhyadelights.in',
    whatsapp: '919876543211',
    imageId: 'vendor-caterer-1',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 10),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 11),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 25),
    ],
  },
  {
    id: 'vendor-3',
    name: 'The Riverfront Palace',
    service: 'Venue',
    categorySlug: 'venues',
    priceRange: '₹2,00,000 - ₹5,00,000 per day',
    contact: 'bookings@riverfront.com',
    whatsapp: '919876543212',
    imageId: 'vendor-venue-1',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 16),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 28),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 29),
    ],
  },
  {
    id: 'vendor-4',
    name: "Anu's Bridal Makeovers",
    service: 'Makeup Artistry',
    categorySlug: 'makeup',
    priceRange: '₹25,000 - ₹75,000',
    contact: 'anu@makeovers.com',
    whatsapp: '919876543213',
    imageId: 'vendor-makeup-1',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 5),
    ],
  },
  {
    id: 'vendor-5',
    name: 'Dream Decorators',
    service: 'Decorators',
    categorySlug: 'decorators',
    priceRange: 'Starting from ₹1,00,000',
    contact: 'contact@dreamdecorators.com',
    whatsapp: '919876543214',
    imageId: 'category-decor',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 12)],
  },
  {
    id: 'vendor-6',
    name: 'Elegant Events',
    service: 'Wedding Planners',
    categorySlug: 'planners',
    priceRange: '10-15% of budget',
    contact: 'contact@elegantevents.com',
    whatsapp: '919876543215',
    imageId: 'category-planners',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 22)],
  },
  {
    id: 'vendor-7',
    name: 'Lens Queen',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹80,000 - ₹2,00,000',
    contact: 'contact@lensqueen.com',
    whatsapp: '919876543216',
    imageId: 'category-photographers',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 5)],
  },
  {
    id: 'vendor-8',
    name: 'The Cake Story',
    service: 'Wedding Cakes',
    categorySlug: 'cakes',
    priceRange: '₹5,000 - ₹25,000',
    contact: 'orders@thecakestory.com',
    whatsapp: '919876543217',
    imageId: 'category-cakes',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18)],
  },
];

export const featuredVendors = vendors.slice(0, 3);

export const popularSearches = [
  {
    name: 'Bridal Wear',
    imageId: 'popular-bridal-wear',
    href: '/vendors/fashion',
  },
  {
    name: 'Bridal Makeup',
    imageId: 'popular-bridal-makeup',
    href: '/vendors/makeup',
  },
  {
    name: 'Groom Makeup',
    imageId: 'popular-groom-makeup',
    href: '/vendors/makeup',
  },
  {
    name: 'Photographers',
    imageId: 'popular-photographers',
    href: '/vendors/photographers',
  },
  {
    name: 'Catering Service',
    imageId: 'popular-catering-service',
    href: '/vendors/catering',
  },
  {
    name: 'Auditorium / Venues',
    imageId: 'popular-venues',
    href: '/vendors/venues',
  },
  {
    name: 'Groom Wear',
    imageId: 'popular-groom-wear',
    href: '/vendors/fashion',
  },
  {
    name: 'Mehndi / Henna Artists',
    imageId: 'popular-henna-artists',
    href: '/vendors/henna',
  },
  {
    name: 'Jewellery / Rentals',
    imageId: 'popular-jewellery',
    href: '/vendors/rental-jewellery',
  },
];

export const vendorMenu = [
  {
    title: 'Venues',
    items: [
      { title: 'Venues', href: '/vendors/venues' },
      { title: 'Banquet Halls', href: '/vendors/banquet-halls' },
      { title: 'Resorts', href: '/vendors/resorts' },
    ],
    viewAll: { title: 'View All Venues', href: '/vendors/venues' },
  },
  {
    title: 'Bridal Wear',
    items: [
      { title: 'Bridal Lehengas', href: '/vendors/lehengas' },
      { title: 'Kanjeevaram Sarees', href: '/vendors/sarees' },
      { title: 'Cocktail Gowns', href: '/vendors/gowns' },
    ],
    viewAll: { title: 'View All Bridal Wear', href: '/vendors/bridal-wear' },
  },
  {
    title: 'Groom Wear',
    items: [
      { title: 'Sherwani', href: '/vendors/sherwani' },
      { title: 'Wedding Suits', href: '/vendors/suits' },
      { title: 'Sherwani On Rent', href: '/vendors/sherwani-rent' },
    ],
    viewAll: { title: 'View All Groom Wear', href: '/vendors/groom-wear' },
  },
  {
    title: 'Photographers',
    items: [
      { title: 'Photographers', href: '/vendors/photographers' },
      {
        title: 'Pre Wedding Shoot',
        href: '/vendors/pre-wedding-photographers',
      },
    ],
    viewAll: { title: 'View All Photography', href: '/vendors/photography' },
  },
  {
    title: 'Makeup & Henna',
    items: [
      { title: 'Bridal Makeup', href: '/vendors/bridal-makeup' },
      { title: 'Family Makeup', href: '/vendors/family-makeup' },
      { title: 'Mehndi / Henna Artist', href: '/vendors/henna' },
    ],
    viewAll: { title: 'View All Artists', href: '/vendors/artists' },
  },
  {
    title: 'Planning & Decor',
    items: [
      { title: 'Wedding Planners', href: '/vendors/planners' },
      { title: 'Decorators', href: '/vendors/decorators' },
    ],
    viewAll: { title: 'View All', href: '/vendors/planning-decor' },
  },
  {
    title: 'Food & Catering',
    items: [
      { title: 'Catering Services', href: '/vendors/catering' },
      { title: 'Wedding Cake', href: '/vendors/cake' },
      { title: 'Bartenders', href: '/vendors/bartenders' },
    ],
    viewAll: { title: 'View All Food', href: '/vendors/food' },
  },
  {
    title: 'Invites & Gifts',
    items: [
      { title: 'Invitations', href: '/vendors/invitations' },
      { title: 'Wedding Favors', href: '/vendors/favors' },
    ],
    viewAll: { title: 'View All', href: '/vendors/invites-gifts' },
  },
].reduce((acc, curr) => {
  const columnLimit = 3;
  const last = acc[acc.length - 1];
  if (!last || last.length === columnLimit) {
    acc.push([curr]);
  } else {
    last.push(curr);
  }
  return acc;
}, [] as { title: string; items: { title: string; href: string }[]; viewAll?: { title: string; href: string } }[][]).flat();


export const vendorCategoriesPage = [
  {
    title: 'Wedding Venues',
    description: 'Auditoriums, Banquet Halls, Resorts...',
    href: '/vendors/venues',
    imageId: 'category-venues',
  },
  {
    title: 'Wedding Planners',
    description: 'Full Planning, Day-of Coordination...',
    href: '/vendors/planners',
    imageId: 'category-planners',
  },
  {
    title: 'Decoration & Stage Design',
    description: 'Floral, Lighting, Theme Decor...',
    href: '/vendors/decorators',
    imageId: 'category-decor',
  },
  {
    title: 'Food & Caterings',
    description: 'Traditional Sadhya, Multi-cuisine...',
    href: '/vendors/catering',
    imageId: 'category-catering',
  },
  {
    title: 'Photo & Videography',
    description: 'Candid, Traditional, Drone...',
    href: '/vendors/photographers',
    imageId: 'category-photographers',
  },
  {
    title: 'Beauty & Grooming',
    description: 'Bridal Makeup, Groom Styling...',
    href: '/vendors/makeup',
    imageId: 'category-makeup',
  },
  {
    title: 'Gold & Diamonds',
    description: 'Wedding Bands, Necklaces, Custom...',
    href: '/vendors/jewellery',
    imageId: 'category-gold-diamonds',
  },
  {
    title: 'Fashion & Jewellers',
    description: 'Bridal Wear, Groom Wear, Accessories...',
    href: '/vendors/fashion',
    imageId: 'category-bridal-wear',
  },
  {
    title: 'Rental Jewellers',
    description: 'Antique, Modern, Temple Jewellery...',
    href: '/vendors/rental-jewellery',
    imageId: 'category-rental-jewellery',
  },
  {
    title: 'Rental Wedding Dress',
    description: 'Sarees, Lehengas, Gowns, Sherwanis...',
    href: '/vendors/rental-dress',
    imageId: 'category-rental-dress',
  },
  {
    title: 'Wedding Cakes',
    description: 'Custom Cakes, Tiered Cakes, Desserts...',
    href: '/vendors/cakes',
    imageId: 'category-cakes',
  },
  {
    title: 'Wedding Cards',
    description: 'Digital Invites, Luxury Cards...',
    href: '/vendors/cards',
    imageId: 'category-cards',
  },
  {
    title: 'Rental Cars',
    description: 'Luxury, Vintage, Classic Cars...',
    href: '/vendors/cars',
    imageId: 'category-cars',
  },
  {
    title: 'Entertainment',
    description: 'Live Bands, DJs, Traditional Arts...',
    href: '/vendors/entertainment',
    imageId: 'category-entertainment',
  },
  {
    title: 'Mehndi / Henna Artists',
    description: 'Traditional, Arabic, Modern Designs...',
    href: '/vendors/henna',
    imageId: 'category-henna',
  },
];
