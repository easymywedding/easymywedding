'use client';
import type { Vendor } from '@/lib/types';
import {
  Building,
  Users,
  Palette,
  Utensils,
  Camera,
  Gem,
  Shirt,
  Sparkles,
  Cake,
  Mail,
  Car,
  Music,
  Hand,
  PersonStanding,
  Brush,
  Plane,
} from 'lucide-react';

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

const today = new Date();
const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);

export const vendors: Vendor[] = [
  // Photographers
  {
    id: 'vendor-photographers-1',
    name: 'Pixel Perfect Snaps',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹50,000 - ₹1,50,000',
    contact: 'contact@pixelperfect.com',
    whatsapp: '919876543210',
    instagram: 'pixelperfectsnaps',
    imageId: 'vendor-photographer-1',
    location: 'Kochi',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8).toISOString(),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9).toISOString(),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18).toISOString(),
    ],
    rating: 4.9,
    reviews: 120,
    experience: '8+ years',
    about: 'Pixel Perfect Snaps specializes in capturing the essence of your special day with a blend of traditional and candid photography. Our team is passionate about telling your love story through breathtaking visuals. We use top-of-the-line equipment to ensure every shot is crisp, vibrant, and full of emotion. From the grandest ceremonies to the quietest, most intimate moments, we are dedicated to preserving the memories you will cherish for a lifetime.',
    galleryImageIds: ['vendor-photographer-1', 'vendor-photographer-2', 'vendor-photographer-3', 'category-pre-wedding', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
    plans: [
      { name: 'Essential', price: '75,000', features: ['1 Day Coverage (Up to 8 hours)','Candid Photography', 'Traditional Photography', '100-150 Edited Photos','Online Gallery',],},
      { name: 'Premium', price: '1,25,000', features: ['2 Days Coverage (Up to 12 hours/day)','All Essential features','Traditional Videography (5-7 min highlight)','1 Luxury Photo Album (30 pages)','Pre-wedding Shoot included',],},
    ],
    reviewsData: [
      { name: 'Anjali & Rohan', rating: 5, review: 'Absolutely stunning photos! They captured our day perfectly. Highly recommend!', avatarId: 'avatar-1' },
      { name: 'Priya V.', rating: 5, review: 'The team was so professional and made us feel comfortable. The pictures are better than we could have ever imagined.', avatarId: 'avatar-2' },
      { name: 'Sameer K.', rating: 4, review: 'Great work and very professional. There was a slight delay in getting the final album, but the quality was worth the wait.', avatarId: 'avatar-3' },
      { name: 'Deepa & Arjun', rating: 5, review: 'Their candid shots are magical. They have a real eye for capturing emotion. Thank you, Pixel Perfect!', avatarId: 'avatar-4' },
    ]
  },
  {
    id: 'vendor-photographers-2',
    name: 'Lens Queen',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹80,000 - ₹2,00,000',
    contact: 'contact@lensqueen.com',
    whatsapp: '919876543216',
    instagram: 'lensqueen_anjali',
    imageId: 'category-photographers',
    location: 'Thiruvananthapuram',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 5).toISOString()],
    rating: 4.8,
    reviews: 95,
    experience: '10+ years',
    about: 'Led by award-winning photographer Anjali Menon, Lens Queen offers a cinematic and artistic approach to wedding photography, creating timeless memories you will cherish forever. Our vision is to craft a visual narrative that is both epic and deeply personal. We believe in quality over quantity, focusing on creating art pieces from your wedding day that you will be proud to display.',
    galleryImageIds: ['category-photographers', 'popular-photographers', 'vendor-photographer-1', 'vendor-photographer-2', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
     plans: [ { name: 'Artistic Candid', price: '90,000', features: ['1 Day Full Coverage','Lead by Anjali Menon','200+ Artistically Edited Photos','Designer Online Gallery','Consultation on theme & style'],}, { name: 'Cinematic Story', price: '1,80,000', features: ['2 Day Full Coverage','All Artistic Candid features','Cinematic Wedding Film (10-15 mins)','Drone Videography','Premium Lay-flat Album'],},],
    reviewsData: [ { name: 'Nisha R.', rating: 5, review: 'Anjali is a true artist! Our wedding photos look like they are from a magazine. We are so happy we chose her.', avatarId: 'avatar-5' }, { name: 'Rahul & Meera', rating: 5, review: 'Working with Lens Queen was a dream. The team is incredibly talented and professional. The final film brought tears to our eyes.', avatarId: 'avatar-6' }, { name: 'Karthik P.', rating: 4, review: 'Beautiful, artistic photos. Communication was a bit slow at times, but the final product was excellent.', avatarId: 'avatar-7' },]
  },
  {
    id: 'vendor-photographers-3',
    name: 'Eternal Frames',
    service: 'Photography & Videography',
    categorySlug: 'photographers',
    priceRange: '₹1,00,000 - ₹2,50,000',
    contact: 'hello@eternalframes.co',
    whatsapp: '919876512345',
    instagram: 'eternalframes_official',
    imageId: 'category-pre-wedding',
    location: 'Kozhikode',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 20).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 21).toISOString()],
    rating: 4.9,
    reviews: 150,
    experience: '12+ years',
    about: 'Eternal Frames is a team of passionate storytellers who combine photography and videography to create a comprehensive narrative of your wedding day. We focus on capturing the genuine emotions and candid moments that make your celebration unique. Our style is a blend of fine-art photography and cinematic storytelling, ensuring your memories are preserved in the most beautiful way possible. We travel all over Kerala to capture love stories.',
    galleryImageIds: ['gallery-prewed-1', 'gallery-prewed-2', 'gallery-prewed-3', 'gallery-drone-1', 'gallery-drone-2', 'gallery-video-1', 'vendor-photographer-1', 'vendor-photographer-2', 'vendor-photographer-3', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7'],
    plans: [
      { name: 'Photo + Video Duo', price: '1,50,000', features: ['1 Day Full Coverage for Photo & Video', 'Candid & Traditional Photography', 'Cinematic Highlight Film (5-7 min)', '300+ Edited Photos', 'Online Gallery'] },
      { name: 'The Grand Wedding Film', price: '2,50,000', features: ['2 Days Full Coverage', 'Everything in Duo Package', 'Extended Cinematic Film (20-25 min)', 'Pre-wedding Photoshoot & Film', 'Luxury Album + Drone Coverage'] }
    ],
    reviewsData: [
      { name: 'Fathima & Imran', rating: 5, review: 'The best decision we made for our wedding! The film is like a movie. The team was so friendly and professional.', avatarId: 'avatar-1' },
      { name: 'Gokul S.', rating: 5, review: 'Their work is simply outstanding. They captured moments we didn\'t even know were happening. Worth every penny.', avatarId: 'avatar-2' },
      { name: 'Anna & Thomas', rating: 5, review: 'From our pre-wedding shoot to the final album, everything was perfect. Thank you Eternal Frames for the beautiful memories!', avatarId: 'avatar-4' }
    ]
  },
  {
    id: 'vendor-caterers-1',
    name: 'Taste of Tradition',
    service: 'Catering',
    categorySlug: 'catering',
    priceRange: '₹800 - ₹2,500 per plate',
    contact: 'orders@tasteoftradition.in',
    whatsapp: '919988776655',
    instagram: 'tasteoftradition_kerala',
    imageId: 'vendor-caterer-1',
    location: 'Thrissur',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 22).toISOString()],
    rating: 4.9,
    reviews: 250,
    experience: '20+ years',
    about: 'With roots in the culinary heart of Kerala, Taste of Tradition is renowned for its authentic and elaborate wedding Sadhyas. We use age-old recipes and the freshest local ingredients to deliver an unforgettable feast. Beyond Sadhya, we also offer a wide range of multi-cuisine menus, from North Indian to Continental, all prepared with the same dedication to quality and flavor. Let us make your wedding feast a conversation starter.',
    galleryImageIds: ['gallery-sadhya-1', 'vendor-caterer-1', 'vendor-caterer-2', 'gallery-catering-1', 'gallery-catering-2', 'gallery-catering-3', 'gallery-catering-4', 'gallery-catering-5', 'gallery-catering-6'],
    plans: [
      { name: 'Classic Sadhya', price: '950/plate', features: ['20+ Traditional Dishes', 'Payasam Varieties (2 types)', 'Live Banana Leaf Service', 'Includes transportation and staff', 'Minimum 100 guests'] },
      { name: 'Multi-Cuisine Gala', price: '1,800/plate', features: ['Welcome Drinks & Starters (3+3)', 'Choice of 3 Cuisines (e.g., Indian, Chinese, Continental)', 'Live Cooking Stations (e.g., Pasta, Dosa)', 'Elaborate Dessert Buffet', 'Minimum 150 guests'] }
    ],
    reviewsData: [
      { name: 'Sreejith N.', rating: 5, review: 'The Sadhya was the highlight of our wedding. Every single dish was perfect. Our guests are still talking about it!', avatarId: 'avatar-3' },
      { name: 'Merin & Jacob', rating: 5, review: 'We opted for the multi-cuisine menu and it was a huge hit! The quality and variety were exceptional. The live pasta station was a favorite.', avatarId: 'avatar-5' },
      { name: 'Lakshmi Menon', rating: 5, review: 'Impeccable service and delicious food. They handled our 1000+ guest wedding flawlessly. Highly professional team.', avatarId: 'avatar-1' }
    ]
  },
  {
    id: 'vendor-venues-1',
    name: 'Backwater Ripples',
    service: 'Venue',
    categorySlug: 'venues',
    priceRange: '₹3,00,000 - ₹10,00,000',
    contact: 'events@backwaterripples.com',
    whatsapp: '919123456789',
    instagram: 'backwater_ripples_resort',
    imageId: 'vendor-venue-1',
    location: 'Kumarakom',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 1).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 2).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 14).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 28).toISOString()],
    rating: 4.8,
    reviews: 180,
    experience: '15+ years',
    about: 'Nestled on the serene banks of Vembanad Lake, Backwater Ripples offers a breathtaking backdrop for your dream wedding. We offer a range of venues, from our spacious, air-conditioned convention center to our picturesque lakefront lawns. Our experienced team will work with you to ensure every detail is perfect, from decor to dining. We also offer luxurious accommodation for you and your guests, making it a perfect destination wedding venue.',
    galleryImageIds: ['gallery-venue-1', 'gallery-venue-2', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [
      { name: 'Lakeside Lawn', price: '4,00,000 onwards', features: ['Capacity up to 500 guests', 'Scenic Lake View', 'Ideal for evening receptions', 'Basic lighting and power included', 'In-house catering mandatory'] },
      { name: 'Grand Ballroom', price: '6,00,000 onwards', features: ['Air-Conditioned Hall', 'Capacity up to 1200 guests', 'Stage and basic sound system included', 'Ample parking available', 'Packages with accommodation available'] }
    ],
    reviewsData: [
      { name: 'Vivek & Anusha', rating: 5, review: 'The most magical place to get married. The view, the service, the food - everything was 5-star. Our guests were blown away.', avatarId: 'avatar-6' },
      { name: 'Mr. & Mrs. Sharma', rating: 5, review: 'We hosted our daughter\'s wedding here. The management was extremely cooperative and professional. They took care of everything perfectly.', avatarId: 'avatar-7' },
      { name: 'Rohit P.', rating: 4, review: 'Stunning location. The food was good, but could have had more variety for the price. Overall, a great experience.', avatarId: 'avatar-3' }
    ]
  },
  {
    id: 'vendor-makeup-1',
    name: 'Glamour by Geetha',
    service: 'Makeup Artist',
    categorySlug: 'makeup',
    priceRange: '₹25,000 - ₹75,000',
    contact: 'geetha.mua@gmail.com',
    whatsapp: '919898989898',
    instagram: 'glamourbygeetha',
    imageId: 'vendor-makeup-1',
    location: 'Thiruvananthapuram',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15).toISOString(), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 22).toISOString()],
    rating: 4.9,
    reviews: 300,
    experience: '10+ years',
    about: 'A certified celebrity makeup artist, Geetha specializes in creating flawless, long-lasting bridal looks. From natural and radiant to bold and glamorous, she customizes each look to match the bride\'s personality and attire. Using only high-end, premium products like MAC, Huda Beauty, and NARS, she ensures you look and feel your absolute best on your big day. She is also an expert in traditional Kerala bridal makeup.',
    galleryImageIds: ['gallery-mua-1', 'gallery-mua-2', 'gallery-mua-3', 'gallery-mua-4', 'gallery-mua-5', 'gallery-mua-6', 'gallery-mua-7', 'gallery-mua-8', 'gallery-mua-9'],
    plans: [
      { name: 'Bridal Makeup HD', price: '35,000', features: ['HD Makeup Application', 'Hair Styling & Saree Draping', 'Premium False Eyelashes', 'Includes one trial session', 'At-venue service within city limits'] },
      { name: 'Complete Bridal Package', price: '60,000', features: ['Everything in HD Package', 'Airbrush Makeup', 'Makeup for 2 additional family members', 'Includes reception touch-up/look change', 'Travel to destination weddings (additional cost)'] }
    ],
    reviewsData: [
      { name: 'Reshma S.', rating: 5, review: 'Geetha is a magician! She made me look like a dream. The makeup stayed perfect all day, even through all the tears and dancing.', avatarId: 'avatar-1' },
      { name: 'Dr. Aparna', rating: 5, review: 'Extremely professional and hygienic. She understood my skin type and what I wanted perfectly. So happy with her work!', avatarId: 'avatar-2' },
      { name: 'Neethu & Family', rating: 5, review: 'She did makeup for me, my mother, and my sister. We all looked so beautiful. She is so sweet and patient. 10/10 recommend!', avatarId: 'avatar-4' }
    ]
  }
  // ... (rest of the vendors with dates converted to ISO strings)
];

// Helper function to convert dates for the rest of the vendors.
// In a real app, this would be done at the data source.
vendors.forEach(vendor => {
    if (vendor.bookedDays && Array.isArray(vendor.bookedDays)) {
        // @ts-ignore
        vendor.bookedDays = vendor.bookedDays.map(d => new Date(d).toISOString());
    }
});


export const featuredVendors = vendors.slice(0, 6);

export const popularSearches = [
  {
    name: 'Bridal Wear',
    imageId: 'popular-bridal-wear',
    href: '/vendors/bridal-wear',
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
    href: '/vendors/groom-wear',
  },
  {
    name: 'Mehndi / Henna Artists',
    imageId: 'popular-henna-artists',
    href: '/vendors/henna',
  },
  {
    name: 'Jewellery / Rentals',
    imageId: 'popular-jewellery',
    href: '/vendors/jewellery',
  },
];

export const keralaCities = [
  'Thiruvananthapuram',
  'Kochi',
  'Kozhikode',
  'Thrissur',
  'Malappuram',
  'Kannur',
  'Kollam',
  'Palakkad',
  'Alappuzha',
  'Kottayam',
];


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
    title: 'Jewellery',
    description: 'Purchase or Rent stunning jewellery',
    href: '/vendors/jewellery',
    imageId: 'category-gold-diamonds',
    hasOptions: true,
    rentalHref: '/vendors/rental-jewellery',
  },
  {
    title: 'Bridal Wear',
    description: 'Sarees, Lehengas, Gowns...',
    href: '/vendors/bridal-wear',
    imageId: 'category-bridal-wear',
    hasOptions: true,
    rentalHref: '/vendors/rental-bridal-wear',
  },
  {
    title: 'Groom Wear',
    description: 'Sherwanis, Suits, Tuxedos...',
    href: '/vendors/groom-wear',
    imageId: 'popular-groom-wear',
    hasOptions: true,
    rentalHref: '/vendors/rental-groom-wear',
  },
  {
    title: 'Wedding Cakes',
    description: 'Custom Cakes, Tiered Cakes, Desserts...',
    href: '/vendors/cakes',
    imageId: 'category-cakes',
  },
  {
    title: 'Wedding cards',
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
  {
    title: 'Honeymoon Packages',
    description: 'Domestic & International Packages',
    href: '/vendors/honeymoon',
    imageId: 'category-honeymoon',
  },
];

export const vendorMenu = [
    {
    title: 'All Categories',
    href: '/vendors',
    description: 'Browse all our vendor categories.',
  },
  {
    title: 'Venues',
    href: '/vendors/venues',
    description: 'Banquet Halls, Resorts, and more.',
  },
  {
    title: 'Photographers',
    href: '/vendors/photographers',
    description: 'Candid, Traditional, Drone, Pre-Wedding.',
  },
  {
    title: 'Makeup & Henna',
    href: '/vendors/makeup',
    description: 'Bridal & Groom Makeup, Henna Artists.',
  },
  {
    title: 'Planning & Decor',
    href: '/vendors/planners',
    description: 'Full-service Planners and Decorators.',
  },
  {
    title: 'Bridal Wear',
    href: '/vendors/bridal-wear',
    description: 'Sarees, Lehengas, Gowns & Rentals.',
  },
  {
    title: 'Groom Wear',
    href: '/vendors/groom-wear',
    description: 'Sherwanis, Suits, Tuxedos & Rentals.',
  },
  {
    title: 'Jewellery',
    href: '/vendors/jewellery',
    description: 'Purchase or Rent stunning jewellery.',
  },
  {
    title: 'Food & Catering',
    href: '/vendors/catering',
    description: 'Sadhya, Multi-cuisine, Wedding Cakes.',
  },
  {
    title: 'Invites & Cars',
    href: '/vendors/cards',
    description: 'Invitation Cards and Luxury Car Rentals.',
  },
  {
    title: 'Entertainment',
    href: '/vendors/entertainment',
    description: 'DJs, Live Bands, and Traditional Artists.',
  },
    {
    title: 'Honeymoon',
    href: '/vendors/honeymoon',
    description: 'Plan your dream getaway.',
  },
];

export const vendorCategories = [
  { name: 'Wedding Venues', icon: Building, slug: 'venues' },
  { name: 'Wedding Planners', icon: Users, slug: 'planners' },
  { name: 'Decorators', icon: Palette, slug: 'decorators' },
  { name: 'Catering', icon: Utensils, slug: 'catering' },
  { name: 'Photographers', icon: Camera, slug: 'photographers' },
  { name: 'Makeup Artists', icon: Brush, slug: 'makeup' },
  { name: 'Jewellery', icon: Gem, slug: 'jewellery' },
  { name: 'Bridal Wear', icon: Shirt, slug: 'bridal-wear' },
  { name: 'Groom Wear', icon: PersonStanding, slug: 'groom-wear' },
  { name: 'Wedding Cakes', icon: Cake, slug: 'cakes' },
  { name: 'Wedding Cards', icon: Mail, slug: 'cards' },
  { name: 'Rental Cars', icon: Car, slug: 'cars' },
  { name: 'Entertainment', icon: Music, slug: 'entertainment' },
  { name: 'Mehndi Artists', icon: Hand, slug: 'henna' },
  { name: 'Honeymoon', icon: Plane, slug: 'honeymoon' },
  // Hidden categories for rental slugs
  { name: 'Rental Jewellery', icon: Gem, slug: 'rental-jewellery', hidden: true },
  { name: 'Rental Bridal Wear', icon: Shirt, slug: 'rental-bridal-wear', hidden: true },
  { name: 'Rental Groom Wear', icon: PersonStanding, slug: 'rental-groom-wear', hidden: true },
];
