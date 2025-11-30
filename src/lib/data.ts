
'use client';
import type { Vendor, ChecklistCategory, VendorAvailability, BlogPost, VendorImage } from '@/lib/types';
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
  LayoutGrid,
  Wallet,
  BookOpen,
  Globe,
} from 'lucide-react';
import { HeartHandshake } from '@/components/icons/heart-handshake-icon';
import { getImageById } from './placeholder-images';

export const initialChecklist: ChecklistCategory[] = [
  {
    id: '12-18-months',
    title: '12-18 Months Out: The Big Picture',
    months: 12,
    items: [
      { id: '1', text: 'Set a wedding budget', completed: false },
      { id: '2', text: 'Create an initial guest list', completed: false },
      { id: '3', text: 'Hire a wedding planner (if using one)', completed: false },
      { id: '4', text: 'Choose your wedding party', completed: false },
      { id: '5', text: 'Pick a wedding date & time', completed: false },
      { id: '6', text: 'Book your ceremony and reception venues', completed: false },
      { id: '37', text: 'Plan engagement ceremony', completed: false },
      { id: '38', text: 'Check legal marriage requirements', completed: false },
    ],
  },
  {
    id: '9-11-months',
    title: '9-11 Months Out: Booking Key Vendors',
    months: 9,
    items: [
      { id: '7', text: 'Book your photographer and videographer', completed: false },
      { id: '8', text: 'Book your caterer', completed: false },
      { id: '9', text: 'Shop for and order your wedding dress/attire', completed: false },
      { id: '10', text: 'Book the entertainment (band/DJ)', completed: false },
      { id: '11', text: 'Book mehendi artist', completed: false },
      { id: '39', text: 'Plan pre-wedding photoshoot', completed: false },
      { id: '40', text: 'Plan prewedding photoshoot location & Theme', completed: false },
      { id: '41', text: 'Plan prewedding outfit', completed: false },
      { id: '55', text: 'Chose color palette and brain storm design concept', completed: false },
      { id: '56', text: 'Plan & prepare for Save the date', completed: false },
    ],
  },
  {
    id: '6-8-months',
    title: '6-8 Months Out: Details & Guests',
    months: 6,
    items: [
      { id: '12', text: 'Send out save-the-dates', completed: false },
      { id: '13', text: 'Book your decorator and florist', completed: false },
      { id: '14', text: 'Arrange transportation for guests', completed: false },
      { id: '15', text: 'Book hotel blocks for out-of-town guests', completed: false },
      { id: '16', text: 'Create your wedding website', completed: false },
      { id: '17', text: 'Book hair and makeup artists', completed: false },
      { id: '42', text: 'Select jewelry & accessories', completed: false },
      { id: '43', text: 'Plan pre-wedding skincare & grooming', completed: false },
      { id: '44', text: 'Arrange travel for family', completed: false },
    ],
  },
  {
    id: '4-5-months',
    title: '4-5 Months Out: Finalizing Attire & Food',
    months: 4,
    items: [
      { id: '18', text: 'Order wedding invitations', completed: false },
      { id: '19', text: 'Choose and order wedding cake', completed: false },
      { id: '20', text: 'Choose groom\'s and wedding party attire', completed: false },
      { id: '21', text: 'Decide menu with caterer', completed: false },
      { id: '22', text: 'Book honeymoon flights and accommodations', completed: false },
      { id: '45', text: 'Flower arrangements', completed: false },
      { id: '46', text: 'Trial makeup & hair', completed: false },
      { id: '47', text: 'Buy return gifts', completed: false },
    ],
  },
  {
    id: '2-3-months',
    title: '2-3 Months Out: Making it Official',
    months: 2,
    items: [
      { id: '23', text: 'Send out wedding invitations', completed: false },
      { id: '24', text: 'Apply for marriage license', completed: false },
      { id: '25', text: 'Finalize ceremony readings and vows', completed: false },
      { id: '26', text: 'Purchase wedding rings', completed: false },
      { id: '27', text: 'Have your final dress fitting', completed: false },
      { id: '48', text: 'Visit venue for setup planning', completed: false },
    ],
  },
  {
    id: '1-month',
    title: '1 Month Out: The Final Stretch',
    months: 1,
    items: [
      { id: '28', text: 'Get your marriage license', completed: false },
      { id: '29', text: 'Confirm final guest count with caterer', completed: false },
      { id: '30', text: 'Create a seating chart', completed: false },
      { id: '31', text: 'Confirm all details with vendors', completed: false },
      { id: '32', text: 'Create a wedding day timeline', completed: false },
      { id: '49', text: 'Track expenses', completed: false },
    ],
  },
  {
    id: '1-week',
    title: 'The Week Of: Final Touches',
    months: 0,
    items: [
      { id: '33', text: 'Pack for your honeymoon', completed: false },
      { id: '34', text: 'Delegate wedding-day duties', completed: false },
      { id: '35', text: 'Prepare payments and tips for vendors', completed: false },
      { id: '36', text: 'Get a manicure/pedicure and relax!', completed: false },
      { id: '50', text: 'Wedding emergency kit', completed: false },
      { id: '51', text: 'Backup plan for weather/logistics', completed: false },
    ],
  },
  {
    id: 'post-wedding',
    title: 'After the Wedding',
    months: -1,
    items: [
        { id: '52', text: 'Complete marriage registration formalities', completed: false },
        { id: '53', text: 'Send thank you notes', completed: false },
        { id: '54', text: 'Review your vendors', completed: false },
    ]
  }
];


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

const convertImageIdsToVendorImages = (imageIds: string[]): VendorImage[] => {
    return imageIds.map(id => {
        const image = getImageById(id);
        // Simulate some images as pending
        const status = (id === 'gallery-photographer-8' || id === 'gallery-photographer-7') ? 'pending' : 'approved';
        return {
            url: image?.imageUrl || '',
            status: status,
        };
    }).filter(image => image.url);
};

const createBusinessLogo = (imageId: string | undefined): VendorImage | null => {
    if (!imageId) return null;
    const image = getImageById(imageId);
    if (!image) return null;
    return {
        url: image.imageUrl,
        status: 'approved'
    };
};

const tempVendors: Omit<Vendor, 'registrationNumber' | 'businessLogo' | 'galleryImages'>[] = [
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
    listingType: 'Sponsored',
    featured: true,
    location: 'Kochi',
    availability: [
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8).toISOString(), status: 'booked' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9).toISOString(), status: 'booked' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15).toISOString(), status: 'available' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18).toISOString(), status: 'limited' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 19).toISOString(), status: 'limited' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 25).toISOString(), status: 'available' },
    ],
    allowsMultipleBookings: true,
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
      { id: 'rev1', userId: 'user1', date: '2024-05-10T00:00:00.000Z', name: 'Anjali & Rohan', rating: 5, review: 'Absolutely stunning photos! They captured our day perfectly. Highly recommend!', avatarId: 'avatar-1' },
      { id: 'rev2', userId: 'user2', date: '2024-04-22T00:00:00.000Z', name: 'Priya V.', rating: 5, review: 'The team was so professional and made us feel comfortable. The pictures are better than we could have ever imagined.', avatarId: 'avatar-2' },
      { id: 'rev3', userId: 'user3', date: '2024-03-15T00:00:00.000Z', name: 'Sameer K.', rating: 4, review: 'Great work and very professional. There was a slight delay in getting the final album, but the quality was worth the wait.', avatarId: 'avatar-3' },
      { id: 'rev4', userId: 'user4', date: '2024-02-28T00:00:00.000Z', name: 'Deepa & Arjun', rating: 5, review: 'Their candid shots are magical. They have a real eye for capturing emotion. Thank you, Pixel Perfect!', avatarId: 'avatar-4' },
    ],
    promotion: '15% off on Premium Package'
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
    listingType: 'Premium',
    featured: true,
    location: 'Thiruvananthapuram',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 5).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 12).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 20).toISOString(), status: 'booked' },
    ],
    allowsMultipleBookings: false,
    rating: 4.8,
    reviews: 95,
    experience: '10+ years',
    about: 'Led by award-winning photographer Anjali Menon, Lens Queen offers a cinematic and artistic approach to wedding photography, creating timeless memories you will cherish forever. Our vision is to craft a visual narrative that is both epic and deeply personal. We believe in quality over quantity, focusing on creating art pieces from your wedding day that you will be proud to display.',
    galleryImageIds: ['category-photographers', 'popular-photographers', 'vendor-photographer-1', 'vendor-photographer-2', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
     plans: [ { name: 'Artistic Candid', price: '90,000', features: ['1 Day Full Coverage','Lead by Anjali Menon','200+ Artistically Edited Photos','Designer Online Gallery','Consultation on theme & style'],}, { name: 'Cinematic Story', price: '1,80,000', features: ['2 Day Full Coverage','All Artistic Candid features','Cinematic Wedding Film (10-15 mins)','Drone Videography','Premium Lay-flat Album'],},],
    reviewsData: [ { id: 'rev5', userId: 'user5', date: '2024-05-12T00:00:00.000Z', name: 'Nisha R.', rating: 5, review: 'Anjali is a true artist! Our wedding photos look like they are from a magazine. We are so happy we chose her.', avatarId: 'avatar-5' }, { id: 'rev6', userId: 'user6', date: '2024-04-20T00:00:00.000Z', name: 'Rahul & Meera', rating: 5, review: 'Working with Lens Queen was a dream. The team is incredibly talented and professional. The final film brought tears to our eyes.', avatarId: 'avatar-6' }, { id: 'rev7', userId: 'user7', date: '2024-03-18T00:00:00.000Z', name: 'Karthik P.', rating: 4, review: 'Beautiful, artistic photos. Communication was a bit slow at times, but the final product was excellent.', avatarId: 'avatar-7' },]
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
    listingType: 'Free',
    featured: true,
    location: 'Kozhikode',
    availability: [
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 20).toISOString(), status: 'booked' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 21).toISOString(), status: 'booked' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 22).toISOString(), status: 'booked' },
    ],
    allowsMultipleBookings: false,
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
      { id: 'rev8', userId: 'user8', date: '2024-05-01T00:00:00.000Z', name: 'Fathima & Imran', rating: 5, review: 'The best decision we made for our wedding! The film is like a movie. The team was so friendly and professional.', avatarId: 'avatar-1' },
      { id: 'rev9', userId: 'user9', date: '2024-04-15T00:00:00.000Z', name: 'Gokul S.', rating: 5, review: 'Their work is simply outstanding. They captured moments we didn\'t even know were happening. Worth every penny.', avatarId: 'avatar-2' },
      { id: 'rev10', userId: 'user10', date: '2024-03-25T00:00:00.000Z', name: 'Anna & Thomas', rating: 5, review: 'From our pre-wedding shoot to the final album, everything was perfect. Thank you Eternal Frames for the beautiful memories!', avatarId: 'avatar-4' }
    ]
  },
  {
    id: 'vendor-photographers-4',
    name: 'Shamil Photography',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹60,000 - ₹1,80,000',
    contact: 'contact@shamilphotography.com',
    whatsapp: '919876543220',
    instagram: 'shamilphotography',
    imageId: 'vendor-photographer-2',
    listingType: 'Premium',
    location: 'Malappuram',
    availability: [],
    allowsMultipleBookings: true,
    rating: 4.8,
    reviews: 88,
    experience: '6+ years',
    about: 'Specializing in vibrant and emotive wedding photography, Shamil Photography brings a fresh and modern perspective to capturing your special day. We love working with couples to create a fun, relaxed, and creative experience.',
    galleryImageIds: ['vendor-photographer-2', 'gallery-photographer-1', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6'],
    plans: [
      { name: 'Candid Moments', price: '60,000', features: ['1 Day Candid Photography', '100 Edited Photos', 'Online Gallery'] },
      { name: 'Full Story', price: '1,10,000', features: ['1 Day Photo & Video', 'Candid & Traditional Coverage', 'Highlight Film', '200 Edited Photos'] }
    ],
    reviewsData: [
      { id: 'rev_shamil_1', userId: 'user_s1', date: '2024-06-10T00:00:00.000Z', name: 'Aisha & Nabeel', rating: 5, review: 'Shamil was amazing to work with! The photos are so full of life and color. He made us feel so comfortable.', avatarId: 'avatar-1' },
      { id: 'rev_shamil_2', userId: 'user_s2', date: '2024-05-20T00:00:00.000Z', name: 'Sanjay P.', rating: 5, review: 'Highly professional and creative. The wedding album is fantastic. We couldn\'t be happier with the results.', avatarId: 'avatar-2' }
    ]
  },
   // Caterers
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
    listingType: 'Sponsored',
    featured: true,
    location: 'Thrissur',
    availability: [
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 3).toISOString(), status: 'available' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8).toISOString(), status: 'booked' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15).toISOString(), status: 'limited' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 16).toISOString(), status: 'limited' },
        { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 22).toISOString(), status: 'booked' },
    ],
    allowsMultipleBookings: true,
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
      { id: 'rev11', userId: 'user11', date: '2024-05-02T00:00:00.000Z', name: 'Sreejith N.', rating: 5, review: 'The Sadhya was the highlight of our wedding. Every single dish was perfect. Our guests are still talking about it!', avatarId: 'avatar-3' },
      { id: 'rev12', userId: 'user12', date: '2024-04-18T00:00:00.000Z', name: 'Merin & Jacob', rating: 5, review: 'We opted for the multi-cuisine menu and it was a huge hit! The quality and variety were exceptional. The live pasta station was a favorite.', avatarId: 'avatar-5' },
      { id: 'rev13', userId: 'user13', date: '2024-03-28T00:00:00.000Z', name: 'Lakshmi Menon', rating: 5, review: 'Impeccable service and delicious food. They handled our 1000+ guest wedding flawlessly. Highly professional team.', avatarId: 'avatar-1' }
    ],
    promotion: 'Free welcome drink upgrade'
  },
  {
    id: 'vendor-caterers-2',
    name: 'Kochi Kitchen Stories',
    service: 'Catering',
    categorySlug: 'catering',
    priceRange: '₹1,200 - ₹3,000 per plate',
    contact: 'hello@kochikitchen.com',
    whatsapp: '918877665544',
    instagram: 'kochi_kitchen_stories',
    imageId: 'catering-kochi-1',
    listingType: 'Premium',
    location: 'Kochi',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 10).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 11).toISOString(), status: 'limited' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 12).toISOString(), status: 'available' },
    ],
    allowsMultipleBookings: true,
    rating: 4.7,
    reviews: 180,
    experience: '10+ years',
    about: 'Fusing global trends with local flavors, Kochi Kitchen Stories offers bespoke catering solutions for modern weddings. We specialize in fusion cuisine, interactive food stations, and elegant presentations that will wow your guests.',
    galleryImageIds: ['gallery-catering-1', 'gallery-catering-2', 'gallery-catering-3', 'gallery-catering-4', 'gallery-catering-5', 'gallery-catering-6'],
    plans: [
      { name: 'Fusion Feast', price: '1,500/plate', features: ['4 Starters, 4 Main Courses', 'Live Appam & Stew Counter', 'Curated Dessert Bar', 'Signature Mocktails'] },
      { name: 'The Global Table', price: '2,500/plate', features: ['Pan-Asian & Continental Menu', 'Live Sushi & Grill Stations', 'Artisanal Cheese Board', 'International Dessert Selection'] }
    ],
    reviewsData: [
      { id: 'rev14', userId: 'user14', date: '2024-05-05T00:00:00.000Z', name: 'Alan & Maria', rating: 5, review: 'The food was out of this world! So creative and delicious. Our guests loved the live sushi station.', avatarId: 'avatar-6' },
      { id: 'rev15', userId: 'user15', date: '2024-04-25T00:00:00.000Z', name: 'Sunitha R.', rating: 4, review: 'Great presentation and taste. A bit on the expensive side, but the quality is undeniable.', avatarId: 'avatar-1' }
    ]
  },
  {
    id: 'vendor-caterers-3',
    name: 'Malabar Culinary Co.',
    service: 'Catering',
    categorySlug: 'catering',
    priceRange: '₹700 - ₹1,800 per plate',
    contact: 'inquire@malabarcatering.com',
    whatsapp: '917766554433',
    instagram: 'malabar_culinary',
    imageId: 'category-catering',
    listingType: 'Free',
    location: 'Kozhikode',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 25).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 26).toISOString(), status: 'available' },
    ],
    allowsMultipleBookings: true,
    rating: 4.8,
    reviews: 210,
    experience: '15+ years',
    about: 'Specializing in the rich and diverse flavors of Malabar cuisine. From authentic Kozhikodan Biryani to traditional snacks and sweets, we bring the heart of Malabar to your wedding celebration. Our passion is preserving authentic recipes.',
    galleryImageIds: ['gallery-catering-1', 'gallery-catering-2', 'gallery-catering-3', 'gallery-catering-4', 'gallery-catering-5', 'gallery-catering-6'],
    plans: [
      { name: 'Kozhikodan Biryani Feast', price: '850/plate', features: ['Mutton or Chicken Biryani', '3 Non-Veg & 3 Veg Sides', 'Dates Pickle, Raitha, Pappadam', 'Suleimani & Fruit Salad'] },
      { name: 'Malabar Hi-Tea', price: '700/plate', features: ['Assortment of 10+ Malabar snacks', 'Live Tea/Coffee Counter', 'Unnakaya, Samosa, Pazham Pori', 'Perfect for evening functions'] }
    ],
    reviewsData: [
      { id: 'rev16', userId: 'user16', date: '2024-05-08T00:00:00.000Z', name: 'Faizal K.', rating: 5, review: 'The best biryani I have ever had at a wedding. Truly authentic taste. All our guests from abroad loved it!', avatarId: 'avatar-2' },
      { id: 'rev17', userId: 'user17', date: '2024-04-12T00:00:00.000Z', name: 'Aiswarya & Ben', rating: 5, review: 'We hired them for our evening reception, and the snacks were a massive hit. Professional service and amazing food.', avatarId: 'avatar-4' }
    ]
  },
  // Venues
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
    listingType: 'Sponsored',
    featured: true,
    location: 'Kumarakom',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 1).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 2).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 7).toISOString(), status: 'available' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 14).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15).toISOString(), status: 'limited' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 28).toISOString(), status: 'booked' },
    ],
    allowsMultipleBookings: true,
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
      { id: 'rev18', userId: 'user18', date: '2024-05-11T00:00:00.000Z', name: 'Vivek & Anusha', rating: 5, review: 'The most magical place to get married. The view, the service, the food - everything was 5-star. Our guests were blown away.', avatarId: 'avatar-6' },
      { id: 'rev19', userId: 'user19', date: '2024-04-19T00:00:00.000Z', name: 'Mr. & Mrs. Sharma', rating: 5, review: 'We hosted our daughter\'s wedding here. The management was extremely cooperative and professional. They took care of everything perfectly.', avatarId: 'avatar-7' },
      { id: 'rev20', userId: 'user20', date: '2024-03-30T00:00:00.000Z', name: 'Rohit P.', rating: 4, review: 'Stunning location. The food was good, but could have had more variety for the price. Overall, a great experience.', avatarId: 'avatar-3' }
    ]
  },
  {
    id: 'vendor-venues-2',
    name: 'Le Méridien Kochi',
    service: 'Venue',
    categorySlug: 'venues',
    priceRange: '₹5,00,000 - ₹15,00,000',
    contact: 'reservations.kochi@lemeridien.com',
    whatsapp: '919876543211',
    instagram: 'lemeridienkochi',
    imageId: 'venue-kochi-1',
    listingType: 'Premium',
    location: 'Kochi',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 20).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 21).toISOString(), status: 'booked' },
    ],
    allowsMultipleBookings: false,
    rating: 4.9,
    reviews: 220,
    experience: '20+ years',
    about: 'Experience unparalleled luxury and service at Le Méridien Kochi. Our versatile event spaces, including a grand ballroom and serene poolside lawns, can be transformed to create the wedding of your dreams. Our culinary team offers world-class cuisine, and our dedicated event planners ensure a seamless celebration.',
    galleryImageIds: ['gallery-venue-1', 'gallery-venue-2', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [
      { name: 'Oman Hall', price: '8,00,000 onwards', features: ['Largest pillar-less hall in Kochi', 'Capacity for 2500 guests', 'State-of-the-art AV equipment', 'Customizable menu options'] },
      { name: 'Poolside Lawn', price: '5,00,000 onwards', features: ['Romantic outdoor setting', 'Ideal for cocktails and receptions', 'Capacity for 300 guests', 'Live music and entertainment arrangements'] }
    ],
    reviewsData: [
      { id: 'rev21', userId: 'user21', date: '2024-05-14T00:00:00.000Z', name: 'David & Sarah', rating: 5, review: 'Absolutely flawless execution. The staff went above and beyond to make our day special. A truly 5-star experience.', avatarId: 'avatar-2' },
      { id: 'rev22', userId: 'user22', date: '2024-04-28T00:00:00.000Z', name: 'Priya M.', rating: 5, review: 'The grandeur of the venue is unmatched in Kochi. Perfect for a large, extravagant wedding.', avatarId: 'avatar-4' }
    ],
    promotion: 'Complimentary suite for the couple'
  },
  {
    id: 'vendor-venues-3',
    name: 'The Raviz Kovalam',
    service: 'Venue',
    categorySlug: 'venues',
    priceRange: '₹6,00,000 - ₹20,00,000',
    contact: 'events.kovalam@theraviz.com',
    whatsapp: '919876543212',
    instagram: 'theravizkovalam',
    imageId: 'venue-tvm-1',
    listingType: 'Free',
    location: 'Thiruvananthapuram',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 12).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 13).toISOString(), status: 'booked' },
    ],
    allowsMultipleBookings: false,
    rating: 4.9,
    reviews: 250,
    experience: '18+ years',
    about: 'Perched on a clifftop with panoramic views of the Arabian Sea, The Raviz Kovalam offers a spectacular setting for a destination wedding. Our iconic property combines traditional architecture with modern luxury, providing a unique and unforgettable experience for you and your guests.',
    galleryImageIds: ['gallery-venue-1', 'gallery-venue-2', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [
      { name: 'Chessboard Lawn', price: '7,00,000 onwards', features: ['Clifftop venue with ocean views', 'Capacity for 600 guests', 'Perfect for sunset ceremonies', 'World-class catering'] },
      { name: 'Pandhal Kollam Hall', price: '10,00,000 onwards', features: ['Luxurious indoor hall', 'Capacity for 1000 guests', 'Advanced lighting and sound', 'Dedicated wedding planner'] }
    ],
    reviewsData: [
      { id: 'rev23', userId: 'user23', date: '2024-05-20T00:00:00.000Z', name: 'Arjun & Sneha', rating: 5, review: 'A fairytale wedding venue. The view from the clifftop is breathtaking. The service was impeccable.', avatarId: 'avatar-3' },
      { id: 'rev24', userId: 'user24', date: '2024-04-29T00:00:00.000Z', name: 'The Menon Family', rating: 5, review: 'We hosted a 3-day wedding here, and it was perfect. The Raviz team handled everything flawlessly.', avatarId: 'avatar-5' }
    ]
  },
  // Makeup Artists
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
    listingType: 'Sponsored',
    featured: true,
    location: 'Thiruvananthapuram',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15).toISOString(), status: 'limited' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 16).toISOString(), status: 'available' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 22).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 23).toISOString(), status: 'available' },
    ],
    allowsMultipleBookings: true,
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
      { id: 'rev25', userId: 'user25', date: '2024-05-18T00:00:00.000Z', name: 'Reshma S.', rating: 5, review: 'Geetha is a magician! She made me look like a dream. The makeup stayed perfect all day, even through all the tears and dancing.', avatarId: 'avatar-1' },
      { id: 'rev26', userId: 'user26', date: '2024-04-21T00:00:00.000Z', name: 'Dr. Aparna', rating: 5, review: 'Extremely professional and hygienic. She understood my skin type and what I wanted perfectly. So happy with her work!', avatarId: 'avatar-2' },
      { id: 'rev27', userId: 'user27', date: '2024-03-19T00:00:00.000Z', name: 'Neethu & Family', rating: 5, review: 'She did makeup for me, my mother, and my sister. We all looked so beautiful. She is so sweet and patient. 10/10 recommend!', avatarId: 'avatar-4' }
    ]
  },
  {
    id: 'vendor-makeup-2',
    name: 'Faces by Remya',
    service: 'Makeup Artist',
    categorySlug: 'makeup',
    priceRange: '₹30,000 - ₹80,000',
    contact: 'facesbyremya@gmail.com',
    whatsapp: '919876543213',
    instagram: 'facesbyremya',
    imageId: 'mua-tvm-1',
    listingType: 'Premium',
    location: 'Kochi',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 1).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 2).toISOString(), status: 'booked' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 3).toISOString(), status: 'booked' },
    ],
    allowsMultipleBookings: false,
    rating: 4.8,
    reviews: 250,
    experience: '12+ years',
    about: 'Remya is a celebrated makeup artist known for her versatility and ability to create stunning transformations. She excels in both traditional and contemporary bridal makeup, ensuring each bride looks unique and feels confident. She is an expert in Christian and Hindu bridal looks.',
    galleryImageIds: ['gallery-mua-1', 'gallery-mua-2', 'gallery-mua-3', 'gallery-mua-4', 'gallery-mua-5', 'gallery-mua-6', 'gallery-mua-7', 'gallery-mua-8', 'gallery-mua-9'],
    plans: [
      { name: 'Christian Bridal Makeup', price: '30,000', features: ['Elegant & Natural HD Makeup', 'Hair Styling (Updos, Curls)', 'Saree/Gown Draping Assistance', 'Complimentary trial'] },
      { name: 'Hindu Bridal Makeup', price: '40,000', features: ['Traditional look with HD Makeup', 'Intricate Hair Styling with Flowers', 'Saree Draping', 'Jewellery Setting Assistance'] }
    ],
    reviewsData: [
      { id: 'rev28', userId: 'user28', date: '2024-05-22T00:00:00.000Z', name: 'Jessica J.', rating: 5, review: 'Remya did my makeup for my wedding, and I looked absolutely flawless. She is a true professional.', avatarId: 'avatar-1' },
      { id: 'rev29', userId: 'user29', date: '2024-04-14T00:00:00.000Z', name: 'Parvathy', rating: 5, review: 'I loved my traditional bridal look. Remya is very skilled and uses the best products.', avatarId: 'avatar-4' }
    ]
  },
  {
    id: 'vendor-makeup-3',
    name: 'Unni\'s Makeover Studio',
    service: 'Makeup Artist',
    categorySlug: 'makeup',
    priceRange: '₹20,000 - ₹60,000',
    contact: 'unni.makeover@gmail.com',
    whatsapp: '919876543214',
    instagram: 'unnismakeover',
    imageId: 'popular-groom-makeup',
    listingType: 'Free',
    location: 'All Kerala',
    availability: [
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 16).toISOString(), status: 'limited' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 17).toISOString(), status: 'available' },
      { date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18).toISOString(), status: 'available' },
    ],
    allowsMultipleBookings: true,
    rating: 4.7,
    reviews: 180,
    experience: '7+ years',
    about: 'Unni\'s Makeover Studio is known for creating modern, fresh, and minimalist bridal looks. We also have a dedicated team for groom styling and makeup, ensuring the couple looks perfectly coordinated. We believe in enhancing natural beauty.',
    galleryImageIds: ['gallery-mua-1', 'gallery-mua-2', 'gallery-mua-3', 'gallery-mua-4', 'gallery-mua-5', 'gallery-mua-6', 'gallery-mua-7', 'gallery-mua-8', 'gallery-mua-9'],
    plans: [
      { name: 'Groom Styling & Makeup', price: '20,000', features: ['Natural-look makeup', 'Hair styling', 'Beard grooming', 'Outfit assistance'] },
      { name: 'Couple Package (Bride+Groom)', price: '55,000', features: ['HD Bridal Makeup for Bride', 'Groom Styling & Makeup', 'Coordinated look consultation', 'On-site service'] }
    ],
    reviewsData: [
      { id: 'rev30', userId: 'user30', date: '2024-05-25T00:00:00.000Z', name: 'Nikhil & Anju', rating: 5, review: 'Unni and his team did an amazing job for both of us. We looked great together. Highly recommended for couples!', avatarId: 'avatar-3' },
      { id: 'rev31', userId: 'user31', date: '2024-04-11T00:00:00.000Z', name: 'Varun', rating: 5, review: 'As a groom, I was hesitant about makeup, but Unni made it look so natural and fresh. Felt very confident.', avatarId: 'avatar-2' }
    ]
  },
  // Planners
  {
    id: 'vendor-planners-1',
    name: 'EventMakers Kochi',
    service: 'Wedding Planner',
    categorySlug: 'planners',
    priceRange: '₹1,50,000 - ₹5,00,000',
    contact: 'contact@eventmakers.com',
    whatsapp: '919876543215',
    instagram: 'eventmakers_kochi',
    imageId: 'planner-kochi-1',
    listingType: 'Sponsored',
    featured: true,
    location: 'Kochi',
    availability: [],
    allowsMultipleBookings: true,
    rating: 4.9,
    reviews: 150,
    experience: '10+ years',
    about: 'From concept to execution, EventMakers Kochi provides end-to-end wedding planning services. Our experienced team handles everything from vendor management to on-day coordination, ensuring a stress-free experience for you. We specialize in large-scale and destination weddings.',
    galleryImageIds: ['gallery-planner-1', 'gallery-planner-2', 'gallery-planner-3', 'gallery-planner-4', 'gallery-planner-5', 'gallery-planner-6', 'gallery-planner-7', 'gallery-planner-8', 'gallery-planner-9'],
    plans: [
      { name: 'Full Wedding Planning', price: '3,00,000 onwards', features: ['Complete Vendor Management', 'Budget Planning & Tracking', 'Decor Design & Execution', 'On-the-day Coordination (Full Team)'] },
      { name: 'Day-of Coordination', price: '1,50,000 onwards', features: ['Final vendor coordination', 'Timeline creation', 'On-site management on the wedding day', 'Ideal for those who have planned but need execution help'] }
    ],
    reviewsData: [
      { id: 'rev32', userId: 'user32', date: '2024-05-28T00:00:00.000Z', name: 'The Iyer Family', rating: 5, review: 'Hiring EventMakers was the best decision we made. They took care of every single detail. Our daughter\'s wedding was flawless.', avatarId: 'avatar-7' },
      { id: 'rev33', userId: 'user33', date: '2024-04-09T00:00:00.000Z', name: 'Rohit & Megha', rating: 5, review: 'Stress-free wedding planning is real, thanks to this team! They are professional, creative, and just amazing.', avatarId: 'avatar-6' }
    ]
  },
  {
    id: 'vendor-planners-2',
    name: 'Dream-a-Day',
    service: 'Wedding Planner',
    categorySlug: 'planners',
    priceRange: '₹1,00,000 - ₹4,00,000',
    contact: 'plan@dreamaday.com',
    whatsapp: '919876543216',
    instagram: 'dreamaday_planners',
    imageId: 'category-planners',
    listingType: 'Premium',
    location: 'All Kerala',
    availability: [],
    allowsMultipleBookings: true,
    rating: 4.8,
    reviews: 120,
    experience: '8+ years',
    about: 'We specialize in creating personalized and intimate wedding experiences. Whether you\'re planning a grand celebration or a small gathering, our team will work closely with you to bring your unique vision to life.',
    galleryImageIds: ['gallery-planner-1', 'gallery-planner-2', 'gallery-planner-3', 'gallery-planner-4', 'gallery-planner-5', 'gallery-planner-6', 'gallery-planner-7', 'gallery-planner-8', 'gallery-planner-9'],
    plans: [
      { name: 'Intimate Wedding (50-100 guests)', price: '1,20,000', features: ['Venue & Vendor Selection', 'Decor & Theme Ideation', 'Catering Management', 'Day-of Coordination'] },
      { name: 'Consultation Package', price: '50,000', features: ['Vendor recommendations', 'Budgeting guidance', 'Timeline creation', '4 consultation sessions'] }
    ],
    reviewsData: [
      { id: 'rev34', userId: 'user34', date: '2024-05-21T00:00:00.000Z', name: 'Anu & Sam', rating: 5, review: 'They perfectly understood our vision for a small, elegant wedding. Everything was beautiful and well-organized.', avatarId: 'avatar-1' },
      { id: 'rev35', userId: 'user35', date: '2024-04-05T00:00:00.000Z', name: 'George K.', rating: 4, review: 'The consultation package was very helpful. Gave us the right direction to plan our own wedding.', avatarId: 'avatar-2' }
    ]
  },
  {
    id: 'vendor-planners-3',
    name: 'Celebrate In Style',
    service: 'Wedding Planner',
    categorySlug: 'planners',
    priceRange: '₹2,00,000 - ₹8,00,000',
    contact: 'info@celebrateinstyle.com',
    whatsapp: '919876543217',
    instagram: 'celebrateinstyle_weddings',
    imageId: 'gallery-planner-3',
    listingType: 'Free',
    location: 'Thiruvananthapuram',
    availability: [],
    allowsMultipleBookings: true,
    rating: 4.9,
    reviews: 180,
    experience: '15+ years',
    about: 'With a focus on luxury and grandeur, Celebrate In Style designs and executes high-end weddings. Our expertise lies in creating opulent decor, managing celebrity appearances, and ensuring a seamless, world-class experience.',
    galleryImageIds: ['gallery-planner-1', 'gallery-planner-2', 'gallery-planner-3', 'gallery-planner-4', 'gallery-planner-5', 'gallery-planner-6', 'gallery-planner-7', 'gallery-planner-8', 'gallery-planner-9'],
    plans: [
      { name: 'Luxury Wedding Experience', price: '5,00,000 onwards', features: ['End-to-end planning & execution', 'International vendor sourcing', 'Hospitality & Logistics Management', 'Themed Entertainment Design'] },
      { name: 'Decor & Design', price: '3,00,000 onwards', features: ['Conceptualization of wedding theme', '3D visualization of decor', 'Execution with premium materials', 'Includes lighting design'] }
    ],
    reviewsData: [
      { id: 'rev36', userId: 'user36', date: '2024-05-13T00:00:00.000Z', name: 'The Pillai Family', rating: 5, review: 'They delivered a wedding that was beyond our wildest dreams. Truly a luxury experience. Every detail was magnificent.', avatarId: 'avatar-5' },
      { id: 'rev37', userId: 'user37', date: '2024-04-01T00:00:00.000Z', name: 'Sheela', rating: 5, review: 'The decor was breathtaking. It felt like a movie set. Highly recommend them for their design expertise.', avatarId: 'avatar-1' }
    ],
    promotion: 'Free decor consultation'
  }
];

const categoryPrefixes: { [key: string]: string } = {
  'Photography': 'PHOTO',
  'Photography & Videography': 'PHOTO',
  'Catering': 'CATER',
  'Venue': 'VENUE',
  'Makeup Artist': 'MUA',
  'Wedding Planner': 'PLAN',
};

const categoryCounters: { [key: string]: number } = {};

export const vendors: Vendor[] = tempVendors.map(vendor => {
  const service = vendor.service || 'UNKNOWN';
  const prefix = categoryPrefixes[service] || 'GEN';
  
  if (!categoryCounters[prefix]) {
    categoryCounters[prefix] = 0;
  }
  categoryCounters[prefix]++;
  
  const registrationNumber = `${prefix}-${String(categoryCounters[prefix]).padStart(3, '0')}`;
  
  // @ts-ignore
  const { galleryImageIds, ...rest } = vendor;

  return {
    ...rest,
    registrationNumber,
    businessName: vendor.name,
    vendorName: "Owner Name",
    category: vendor.service,
    contactPerson: "Contact Person",
    emailId: vendor.contact,
    phoneNumber: vendor.whatsapp,
    city: vendor.location,
    servicesOffered: vendor.service.split(" "),
    websiteUrl: '',
    dateOfRegistration: new Date(),
    status: 'Approved',
    businessLogo: createBusinessLogo(vendor.imageId),
    galleryImages: convertImageIdsToVendorImages(galleryImageIds || []),
  } as Vendor;
});


export const blogPosts: BlogPost[] = [
  {
    slug: 'top-10-kerala-wedding-destinations',
    title: 'Top 10 Breathtaking Wedding Destinations in Kerala',
    author: 'Anjali Menon',
    date: '2024-07-20',
    imageId: 'blog-destinations',
    excerpt: 'From serene backwaters to pristine beaches, discover the most enchanting locations to tie the knot in God\'s Own Country.',
    category: 'Destinations',
    content: `
Kerala, fondly known as "God's Own Country," offers a plethora of stunning locations that serve as the perfect backdrop for a memorable wedding. Whether you dream of a tranquil backwater ceremony, a lavish beachside affair, or a traditional temple wedding, Kerala has it all. Here are our top 10 picks for your dream destination wedding:

### 1. Kumarakom
Famous for its serene backwaters and luxurious resorts, Kumarakom is ideal for a peaceful and picturesque wedding. Imagine exchanging vows on a traditional houseboat as the sun sets over Vembanad Lake.

### 2. Munnar
The rolling hills of Munnar's tea gardens provide a lush, green canvas for a romantic wedding. The cool climate and breathtaking vistas make it a favorite for couples seeking a unique, nature-inspired celebration.

### 3. Kovalam
With its crescent-shaped beaches and world-class hotels, Kovalam is perfect for a grand beach wedding. The dramatic cliffs and the Arabian Sea create a spectacular setting for your special day.

### 4. Fort Kochi
For history and art lovers, the charming streets of Fort Kochi offer a blend of colonial architecture and vibrant culture. A wedding here can be a unique, vintage-themed affair with endless photo opportunities.

### 5. Wayanad
Escape to the misty mountains of Wayanad for a wedding surrounded by dense forests, waterfalls, and spice plantations. It's an ideal spot for an intimate, eco-friendly celebration.
`,
  },
  {
    slug: 'guide-to-kerala-sadhya',
    title: 'A Gastronomic Journey: The Ultimate Guide to a Wedding Sadhya',
    author: 'Chef Pillai',
    date: '2024-07-15',
    imageId: 'blog-sadhya',
    excerpt: 'Unlock the secrets behind the grand vegetarian feast that is the soul of every Kerala wedding. Learn about the dishes, serving order, and more!',
    category: 'Food & Catering',
    content: `
A Kerala wedding is incomplete without the grand feast known as the 'Sadhya'. Served on a banana leaf, this elaborate vegetarian meal features a host of dishes that tantalize the taste buds. Here's what you need to know about this culinary tradition.

### The Serving Order
The order in which dishes are served is crucial. It starts with pickles and chutneys on the top left of the leaf, followed by thoran, avial, and other side dishes. Rice is served at the bottom center.

### Key Dishes to Expect
*   **Avial:** A mix of vegetables in a coconut and yogurt gravy.
*   **Sambar:** A lentil-based vegetable stew.
*   **Thoran:** A dry dish made with finely chopped vegetables, coconut, and spices.
*   **Parippu Curry:** A simple moong dal curry served with ghee.
*   **Payasam:** The dessert, which comes in many varieties like Palada Pradhaman or Parippu Pradhaman.

A traditional Sadhya can have anywhere from 20 to 64 dishes! It's a feast that truly represents the richness of Kerala's culture.
`,
  },
  {
    slug: 'choosing-kanjeevaram-saree',
    title: 'How to Choose the Perfect Kanjeevaram Saree for Your Big Day',
    author: 'Priya Kumar',
    date: '2024-07-10',
    imageId: 'blog-saree',
    excerpt: 'A deep dive into the world of Kanjeevaram silks. Learn about weaves, motifs, and how to pick the one that tells your story.',
    category: 'Fashion & Style',
    content: `
The Kanjeevaram saree is more than just an attire for a Kerala bride; it's a timeless piece of art. Choosing the right one can be overwhelming, but we're here to help.

### Understanding the Zari
The sheen of a Kanjeevaram comes from its 'zari', the silk thread twisted with a silver wire and then gilded with gold. A genuine Kanjeevaram will have a rich, yet subtle lustre.

### Motifs and Their Meanings
The motifs woven into the saree often draw inspiration from temple architecture and nature.
*   **Annapakshi (Swan):** Symbolizes purity and eternal love.
*   **Yali (Mythical Creature):** Represents power and valor.
*   **Rudraksham (Sacred Beads):** A nod to spirituality.

### Color Combinations
Kanjeevarams are famous for their vibrant, contrasting colors. Think deep reds with parrot green, or royal blue with magenta. Choose a color that complements your skin tone and personality.
`,
  },
  {
    slug: 'pre-wedding-shoot-ideas',
    title: 'Unique Pre-Wedding Photoshoot Ideas in Kerala',
    author: 'Pixel Perfect Snaps',
    date: '2024-07-05',
    imageId: 'blog-prewedding',
    excerpt: 'Move beyond the usual! Explore creative and stunning photoshoot concepts, from tea gardens in Munnar to the historic streets of Fort Kochi.',
    category: 'Photography',
    content: `
A pre-wedding photoshoot is a beautiful way to capture your love story before the big day. Kerala offers a stunning variety of locations for a memorable shoot.

### 1. Houseboat in Alleppey
What could be more romantic than a photoshoot on a traditional houseboat, gliding through the serene backwaters of Alleppey? The golden hour light reflecting on the water creates a magical setting.

### 2. Tea Gardens of Munnar
The endless expanse of green tea gardens in Munnar provides a refreshing and vibrant backdrop. The misty weather adds a touch of mystique to your photographs.

### 3. The Streets of Fort Kochi
With its colonial-era buildings, colorful graffiti, and iconic Chinese fishing nets, Fort Kochi is a treasure trove for creative and quirky photoshoots.

### 4. Marari Beach
For beach lovers, the pristine sands and swaying palms of Marari Beach offer a classic and romantic setting. A sunset shoot here is a must-do.
`,
  },
];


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

export const brideMenu = [
  { title: 'Bridal Wear', href: '/vendors/bridal-wear', description: 'Sarees, Lehengas, Gowns & Rentals.'},
  { title: 'Makeup & Henna', href: '/vendors/makeup', description: 'Bridal & Groom Makeup, Henna Artists.'},
  { title: 'Jewellery', href: '/vendors/jewellery', description: 'Purchase or Rent stunning jewellery.'}
];

export const groomMenu = [
  { title: 'Groom Wear', href: '/vendors/groom-wear', description: 'Sherwanis, Suits, Tuxedos & Rentals.'},
  { title: 'Groom Makeup', href: '/vendors/makeup', description: 'Look your best on the big day.'}
];

export const preweddingMenu = [
  { title: 'Pre-wedding Shoot', href: '/vendors/photographers', description: 'Capture your love story.'},
  { title: 'Planners', href: '/vendors/planners', description: 'Plan your engagement and other events.'},
  { title: 'Rental Cars', href: '/vendors/cars', description: 'Arrive in style for your shoot.'}
];

export const planningTools = [
    { name: 'Checklist', href: '/checklist', icon: LayoutGrid, description: 'Stay on track with our ultimate checklist.' },
    { name: 'Guests', href: '/guests', icon: Users, description: 'Manage your guest list and RSVPs.' },
    { name: 'Budget', href: '/budget', icon: Wallet, description: 'Keep your wedding expenses in check.' },
    { name: 'My Team', href: '/my-team', icon: HeartHandshake, description: 'View your selected vendor team.' },
    { name: 'Favorites', href: '/favorites', icon: BookOpen, description: 'Manage your shortlisted vendors.' },
    { name: 'Website', href: '/website', icon: Globe, description: 'Create your free wedding website.' },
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
  { name: "Rental Bridal Wear", icon: Shirt, slug: 'rental-bridal-wear', hidden: true },
  { name: "Rental Groom Wear", icon: PersonStanding, slug: 'rental-groom-wear', hidden: true },
];
