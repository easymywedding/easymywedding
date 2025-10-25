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
    priceRange: '₹800 - ₹2,500 per plate',
    contact: 'info@sadhyadelights.in',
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
    priceRange: '₹2,00,000 - ₹5,00,000 per day',
    contact: 'bookings@riverfront.com',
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
    priceRange: '₹25,000 - ₹75,000',
    contact: 'anu@makeovers.com',
    imageId: 'vendor-makeup-1',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 5),
    ],
  },
];

export const featuredVendors = vendors.slice(0, 3);

export const popularSearches = [
  { name: 'Bridal Wear', imageId: 'popular-bridal-wears', href: '/vendors/bridal-wear' },
  { name: 'Bridal Makeup Artists', imageId: 'popular-bridal-makeup', href: '/vendors/makeup' },
  { name: 'Groom Makeup', imageId: 'popular-groom-makeup', href: '/vendors/makeup' },
  { name: 'Photographers', imageId: 'popular-photographers', href: '/vendors/photographers' },
  { name: 'Catering Service', imageId: 'popular-catering-service', href: '/vendors/catering' },
  { name: 'Auditorium / Venues', imageId: 'popular-venues', href: '/vendors/venues' },
  { name: 'Groom Wear', imageId: 'popular-groom-wear', href: '/vendors/groom-wear' },
  { name: 'Mehndi / Henna Artists', imageId: 'popular-henna-artists', href: '/vendors/henna' },
  { name: 'Jewellery / Rentals', imageId: 'popular-jewellery', href: '/vendors/jewellery' },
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
    title: 'Venues',
    description: 'Banquet Halls, Marriage Garden / Lawn...',
    href: '/vendors/venues',
    imageId: 'category-venues',
    bgColor: '#E6E6FA', // Lavender
  },
  {
    title: 'Photographers',
    description: 'Photographers, Pre-Wedding Shoot',
    href: '/vendors/photographers',
    imageId: 'category-photographers',
    bgColor: '#FAE6E6', // Soft Pink
  },
  {
    title: 'Makeup',
    description: 'Bridal Makeup, Family Makeup',
    href: '/vendors/makeup',
    imageId: 'category-makeup',
    bgColor: '#FADEE6', // Lighter Pink
  },
  {
    title: 'Pre Wedding Shoot',
    description: 'Pre Wedding Shoot Locations, Pre Wed...',
    href: '/vendors/pre-wedding-shoot',
    imageId: 'category-pre-wedding',
    bgColor: '#E6F0FA', // Soft Blue
  },
  {
    title: 'Planning & Decor',
    description: 'Wedding Planners, Decorators',
    href: '/vendors/planning-decor',
    imageId: 'category-planning-decor',
    bgColor: '#FAEFE6', // Soft Orange
  },
  {
    title: 'Bridal Wear',
    description: 'Bridal Lehengas, Kanjeevaram / Silk Sa...',
    href: '/vendors/bridal-wear',
    imageId: 'category-bridal-wear',
    bgColor: '#F0FAE6', // Soft Green
  },
];
