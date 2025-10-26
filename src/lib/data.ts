
import {
  Building,
  Users,
  Palette,
  Utensils,
  Camera,
  MicVocal,
  Gem,
  Shirt,
  Sparkles,
  Cake,
  Mail,
  Car,
  Music,
  Hand,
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

export interface Vendor {
  id: string;
  name: string;
  service: string;
  categorySlug: string;
  priceRange: string;
  contact: string;
  whatsapp: string;
  instagram?: string;
  imageId: string;
  bookedDays: Date[];
  // New detailed fields
  rating: number;
  reviews: number;
  location: string;
  experience: string;
  about: string;
  galleryImageIds: string[];
  plans: {
    name: string;
    price: string;
    features: string[];
  }[];
  reviewsData: {
    name: string;
    rating: number;
    review: string;
    avatarId: string;
  }[];
}


const today = new Date();
const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
const twoMonths = new Date(today.getFullYear(), today.getMonth() + 2, 1);

export const vendors: Vendor[] = [
  // Photographers
  {
    id: 'vendor-1',
    name: 'Pixel Perfect Snaps',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹50,000 - ₹1,50,000',
    contact: 'contact@pixelperfect.com',
    whatsapp: '919876543210',
    instagram: 'pixelperfectsnaps',
    imageId: 'vendor-photographer-1',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18),
    ],
    rating: 4.9,
    reviews: 120,
    location: 'Kochi, Kerala',
    experience: '8+ years',
    about: 'Pixel Perfect Snaps specializes in capturing the essence of your special day with a blend of traditional and candid photography. Our team is passionate about telling your love story through breathtaking visuals. We use top-of-the-line equipment to ensure every shot is crisp, vibrant, and full of emotion. From the grandest ceremonies to the quietest, most intimate moments, we are dedicated to preserving the memories you will cherish for a lifetime.',
    galleryImageIds: ['vendor-photographer-1', 'vendor-photographer-2', 'vendor-photographer-3', 'category-pre-wedding', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
    plans: [
      {
        name: 'Essential',
        price: '75,000',
        features: [
          '1 Day Coverage (Up to 8 hours)',
          'Candid Photography',
          'Traditional Photography',
          '100-150 Edited Photos',
          'Online Gallery',
        ],
      },
      {
        name: 'Premium',
        price: '1,25,000',
        features: [
          '2 Days Coverage (Up to 12 hours/day)',
          'All Essential features',
          'Traditional Videography (5-7 min highlight)',
          '1 Luxury Photo Album (30 pages)',
          'Pre-wedding Shoot included',
        ],
      },
    ],
    reviewsData: [
      { name: 'Anjali & Rohan', rating: 5, review: 'Absolutely stunning photos! They captured our day perfectly. Highly recommend!', avatarId: 'avatar-1' },
      { name: 'Priya V.', rating: 5, review: 'The team was so professional and made us feel comfortable. The pictures are better than we could have ever imagined.', avatarId: 'avatar-2' },
      { name: 'Sameer K.', rating: 4, review: 'Great work and very professional. There was a slight delay in getting the final album, but the quality was worth the wait.', avatarId: 'avatar-3' },
      { name: 'Deepa & Arjun', rating: 5, review: 'Their candid shots are magical. They have a real eye for capturing emotion. Thank you, Pixel Perfect!', avatarId: 'avatar-4' },
    ]
  },
  {
    id: 'vendor-7',
    name: 'Lens Queen',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹80,000 - ₹2,00,000',
    contact: 'contact@lensqueen.com',
    whatsapp: '919876543216',
    instagram: 'lensqueen_anjali',
    imageId: 'category-photographers',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 5)],
    rating: 4.8,
    reviews: 95,
    location: 'Thiruvananthapuram, Kerala',
    experience: '10+ years',
    about: 'Led by award-winning photographer Anjali Menon, Lens Queen offers a cinematic and artistic approach to wedding photography, creating timeless memories you will cherish forever. Our vision is to craft a visual narrative that is both epic and deeply personal. We believe in quality over quantity, focusing on creating art pieces from your wedding day that you will be proud to display.',
    galleryImageIds: ['category-photographers', 'popular-photographers', 'vendor-photographer-1', 'vendor-photographer-2', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
     plans: [
      {
        name: 'Artistic Candid',
        price: '90,000',
        features: [
          '1 Day Full Coverage',
          'Lead by Anjali Menon',
          '200+ Artistically Edited Photos',
          'Designer Online Gallery',
          'Consultation on theme & style'
        ],
      },
      {
        name: 'Cinematic Story',
        price: '1,80,000',
        features: [
          '2 Day Full Coverage',
          'All Artistic Candid features',
          'Cinematic Wedding Film (10-15 mins)',
          'Drone Videography',
          'Premium Lay-flat Album'
        ],
      },
    ],
    reviewsData: [
      { name: 'Nisha R.', rating: 5, review: 'Anjali is a true artist! Our wedding photos look like they are from a magazine. We are so happy we chose her.', avatarId: 'avatar-5' },
      { name: 'Rahul & Meera', rating: 5, review: 'Working with Lens Queen was a dream. The team is incredibly talented and professional. The final film brought tears to our eyes.', avatarId: 'avatar-6' },
      { name: 'Karthik P.', rating: 4, review: 'Beautiful, artistic photos. Communication was a bit slow at times, but the final product was excellent.', avatarId: 'avatar-7' },
    ]
  },
  {
    id: 'vendor-ph-3',
    name: 'Creative Clicks',
    service: 'Candid Photography',
    categorySlug: 'photographers',
    priceRange: '₹75,000 - ₹1,80,000',
    contact: 'hello@creativeclicks.co',
    whatsapp: '919123456781',
    instagram: 'creativeclicks.co',
    imageId: 'vendor-photographer-2',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 20),
    ],
    rating: 4.7,
    reviews: 80,
    location: 'Kozhikode, Kerala',
    experience: '6+ years',
    about: 'We focus on capturing the unseen moments and raw emotions of your wedding day. Our style is modern, vibrant, and full of life. We love to play with light and angles to create unique and dynamic shots that reflect the energy of your celebration.',
    galleryImageIds: ['vendor-photographer-2', 'category-pre-wedding', 'vendor-photographer-3', 'popular-photographers', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
     plans: [
      {
        name: 'Candid Moments',
        price: '80,000',
        features: [
          '1 Day Coverage (Candid only)',
          '150 High-Res Edited Images',
          'Photo Slideshow (3-4 mins)',
          'Online Gallery with Print Store',
        ],
      },
      {
        name: 'The Full Story',
        price: '1,50,000',
        features: [
          '2 Days Coverage (Candid + Traditional)',
          '400+ Edited Images',
          'Short Film (5-8 mins)',
          'Hardcover Photo Book',
        ],
      },
    ],
    reviewsData: [
        { name: 'Fatima S.', rating: 5, review: 'So much fun to work with! They captured the fun and laughter of our wedding perfectly. The photos are so vibrant!', avatarId: 'avatar-1' },
        { name: 'Aditya Nair', rating: 5, review: 'Creative Clicks delivered exactly what they promised. The candid photos are our absolute favorite. Highly recommended!', avatarId: 'avatar-2' },
    ]
  },
  {
    id: 'vendor-ph-4',
    name: 'Moments Captured',
    service: 'Videography & Drone',
    categorySlug: 'photographers',
    priceRange: '₹90,000 - ₹2,50,000',
    contact: 'bookings@moments.com',
    whatsapp: '919123456782',
    imageId: 'vendor-photographer-3',
    bookedDays: [
      new Date(twoMonths.getFullYear(), twoMonths.getMonth(), 1),
      new Date(twoMonths.getFullYear(), twoMonths.getMonth(), 2),
    ],
    rating: 4.9,
    reviews: 110,
    location: 'Kochi, Kerala',
    experience: '7+ years',
    about: 'Specializing in cinematic wedding films and breathtaking aerial shots, we bring a movie-like quality to your wedding story. Our state-of-the-art equipment, including 4K cameras and professional drones, ensures stunning visuals that will stand the test of time.',
    galleryImageIds: ['vendor-photographer-3', 'gallery-drone-1', 'gallery-drone-2', 'gallery-video-1', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
     plans: [
      {
        name: 'Highlight Reel',
        price: '95,000',
        features: [
          '1 Day Videography Coverage',
          '5-7 Minute Cinematic Highlight Film',
          'Drone Shots for key moments',
          'Delivered in 4K Resolution',
        ],
      },
      {
        name: 'Feature Film',
        price: '2,20,000',
        features: [
          '2 Days Full Videography Coverage',
          '20-25 Minute Feature Film',
          'Extensive Drone Usage',
          'Teaser Trailer (1-min)',
          'Raw footage provided on request',
        ],
      },
    ],
    reviewsData: [
        { name: 'George & Maria', rating: 5, review: 'The wedding film is just like a movie! The drone shots are incredible. Worth every penny.', avatarId: 'avatar-3' },
        { name: 'Vikram Menon', rating: 5, review: 'Absolutely professional and incredibly talented videographers. They exceeded all our expectations.', avatarId: 'avatar-4' },
    ]
  },
  {
    id: 'vendor-ph-5',
    name: 'Shutter Stories',
    service: 'Pre-Wedding Shoot',
    categorySlug: 'photographers',
    priceRange: '₹40,000 - ₹1,00,000',
    contact: 'stories@shutter.com',
    whatsapp: '919123456783',
    imageId: 'category-pre-wedding',
    bookedDays: [],
    rating: 4.8,
    reviews: 75,
    location: 'Munnar, Kerala',
    experience: '5+ years',
    about: 'Let\'s create a beautiful visual prologue to your wedding. We specialize in creative and romantic pre-wedding shoots in stunning locations across Kerala, from the tea gardens of Munnar to the beaches of Varkala.',
    galleryImageIds: ['category-pre-wedding', 'gallery-prewed-1', 'gallery-prewed-2', 'gallery-prewed-3', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
     plans: [
      {
        name: 'Half-Day Romance',
        price: '45,000',
        features: [
          '4-5 Hours Photoshoot',
          '1 Location',
          '2 Outfit Changes',
          '50 Edited Digital Photos',
        ],
      },
      {
        name: 'Full-Day Epic',
        price: '85,000',
        features: [
          '8-10 Hours Photoshoot',
          'Up to 3 Locations',
          'Multiple Outfit Changes',
          '120 Edited Digital Photos',
          'Save-the-Date Video (30s)',
        ],
      },
    ],
    reviewsData: [
      { name: 'Sneha & Jay', rating: 5, review: 'Our pre-wedding shoot in Munnar was magical. The team at Shutter Stories made it so easy and fun!', avatarId: 'avatar-5' },
    ]
  },
  {
    id: 'vendor-ph-6',
    name: 'Focus Point',
    service: 'Traditional Photography',
    categorySlug: 'photographers',
    priceRange: '₹45,000 - ₹90,000',
    contact: 'fp@email.com',
    whatsapp: '919123456784',
    imageId: 'vendor-photographer-1',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 28),
    ],
    rating: 4.6,
    reviews: 150,
    location: 'Thrissur, Kerala',
    experience: '15+ years',
    about: 'With decades of experience, we master the art of traditional wedding photography, ensuring every ritual and family portrait is perfectly captured. We understand the importance of documenting family history and create timeless, classic portraits.',
    galleryImageIds: ['vendor-photographer-1', 'theme-traditional', 'popular-bridal-wear', 'popular-groom-wear', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
     plans: [
      {
        name: 'Ceremony Special',
        price: '50,000',
        features: [
          'Full coverage of the main wedding ceremony',
          'Group Photos & Family Portraits',
          'All high-res digital images (lightly edited)',
          '200 Fully Edited Photos',
        ],
      },
      {
        name: 'Complete Traditional',
        price: '85,000',
        features: [
          'Coverage of all wedding-day functions',
          'All Ceremony Special features',
          'Traditional Photo Album (40 pages)',
          'Online gallery for sharing',
        ],
      },
    ],
    reviewsData: [
       { name: 'Mr. & Mrs. Nair', rating: 5, review: 'Very reliable and professional. They captured all the important family moments perfectly. The album is beautiful.', avatarId: 'avatar-6' },
    ]
  },
  
  // Catering
  {
    id: 'vendor-2',
    name: 'Sadhya Delights',
    service: 'Catering',
    categorySlug: 'catering',
    priceRange: '₹800 - ₹2,500 per plate',
    contact: 'info@sadhyadelights.in',
    whatsapp: '919876543211',
    instagram: 'sadhyadelights',
    imageId: 'vendor-caterer-1',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 10),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 11),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 25),
    ],
    rating: 4.9,
    reviews: 250,
    location: 'All Kerala',
    experience: '20+ years',
    about: 'Sadhya Delights is renowned for providing the most authentic and delicious Kerala Sadhya. We use traditional recipes passed down through generations to give your guests an unforgettable culinary experience. Our service includes full setup with banana leaves, water, and all necessary arrangements to ensure a hassle-free feast.',
    galleryImageIds: ['vendor-caterer-1', 'theme-traditional', 'popular-catering-service', 'gallery-sadhya-1', 'gallery-catering-1', 'gallery-catering-2', 'gallery-catering-3', 'gallery-catering-4', 'gallery-catering-5', 'gallery-catering-6'],
    plans: [
      {
        name: 'Classic Sadhya',
        price: '950 /plate',
        features: [
          '20-24 vegetarian dishes',
          'Served on banana leaves',
          'Includes 2 varieties of Payasam',
          'Professional serving staff',
        ],
      },
      {
        name: 'Royal Sadhya',
        price: '1,500 /plate',
        features: [
          '28-32 vegetarian dishes',
          'Includes 4 varieties of Payasam',
          'Live snack counters (e.g., Banana Fritters)',
          'Welcome drink included',
        ],
      },
    ],
    reviewsData: [
        { name: 'Suresh Kumar', rating: 5, review: 'The best sadhya I have ever had at a wedding. Every single dish was perfect. Our guests are still talking about it!', avatarId: 'avatar-7' },
        { name: 'Lakshmi & Anand', rating: 5, review: 'Sadhya Delights was the highlight of our wedding. Incredibly professional service and absolutely divine food.', avatarId: 'avatar-1' },
    ]
  },
  {
    id: 'vendor-ca-2',
    name: 'Malabar Feasts',
    service: 'Multi-Cuisine Catering',
    categorySlug: 'catering',
    priceRange: '₹1,200 - ₹3,000 per plate',
    contact: 'malabar@feasts.com',
    whatsapp: '918765432109',
    instagram: 'malabarfeasts',
    imageId: 'category-catering',
    bookedDays: [
        new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15),
    ],
    rating: 4.7,
    reviews: 180,
    location: 'Kozhikode, Kerala',
    experience: '12+ years',
    about: 'From authentic Malabar Biryani to Continental delights, we offer a wide range of cuisines to satisfy every palate at your wedding. Our executive chef works with you to create a custom menu that reflects your tastes and preferences. We also specialize in live cooking stations and interactive dessert bars.',
    galleryImageIds: ['category-catering', 'popular-catering-service', 'vendor-caterer-1', 'gallery-sadhya-1', 'gallery-catering-1', 'gallery-catering-2', 'gallery-catering-3', 'gallery-catering-4', 'gallery-catering-5', 'gallery-catering-6'],
     plans: [
      {
        name: 'Malabar Special',
        price: '1,300 /plate',
        features: ['Welcome Drink', '3 Starters (2 Non-Veg, 1 Veg)', 'Mutton Biryani', '2 Veg Curries, Breads', '2 Desserts'],
      },
      {
        name: 'Global Fusion',
        price: '2,500 /plate',
        features: ['5 Starters (Live Counter)', 'Choice of 2 Main Courses (Indian/Continental)', 'Salad Bar', 'Assorted Breads', 'Dessert Buffet with 5 options'],
      },
    ],
    reviewsData: [
        { name: 'Imran & Ayesha', rating: 5, review: 'The biryani was phenomenal! Malabar Feasts handled our large reception with ease. Excellent service and food.', avatarId: 'avatar-2' },
    ]
  },
  
  // Venues
  {
    id: 'vendor-venue-1',
    name: 'Backwater Bliss Resort',
    service: 'Resort & Spa',
    categorySlug: 'venues',
    priceRange: '₹3,00,000 - ₹10,00,000',
    contact: 'bookings@backwaterbliss.com',
    whatsapp: '919988776655',
    instagram: 'backwaterbliss',
    imageId: 'category-venues',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 16)],
    rating: 4.8,
    reviews: 85,
    location: 'Kumarakom, Kerala',
    experience: '10+ years',
    about: 'Host your dream wedding on the serene backwaters of Kumarakom. Our resort offers stunning views, luxurious accommodations, and world-class amenities for an unforgettable celebration. We offer both indoor and outdoor spaces, allowing for beautiful ceremonies by the water and grand receptions in our banquet halls.',
    galleryImageIds: ['category-venues', 'gallery-venue-1', 'gallery-venue-2', 'theme-modern', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [
      {
        name: 'Intimate Ceremony',
        price: '3,50,000',
        features: [
          'Lakeside mandap setup for up to 50 guests',
          'One-night stay for the couple in a luxury villa',
          'Welcome drinks and snacks for guests',
          'Basic floral decoration',
        ],
      },
      {
        name: 'Grand Celebration',
        price: '8,00,000',
        features: [
          'Full-day access to banquet hall & lawns (300+ guests)',
          'Customized multi-cuisine buffet',
          'Two-night stay for the couple and family (2 rooms)',
          'Complete themed decoration',
        ],
      },
    ],
    reviewsData: [
        { name: 'Thomas & Grace', rating: 5, review: 'The most beautiful place to get married in Kerala. The staff at Backwater Bliss were incredible and took care of everything.', avatarId: 'avatar-3' },
        { name: 'Dr. Aparna', rating: 5, review: 'Our wedding was like a fairy tale. The location is breathtaking and the service is five-star. Highly recommended.', avatarId: 'avatar-4' },
    ]
  },
  {
    id: 'vendor-venue-2',
    name: 'The Grand Palace Hall',
    service: 'Convention Center',
    categorySlug: 'venues',
    priceRange: '₹1,50,000 - ₹5,00,000',
    contact: 'contact@grandpalace.com',
    whatsapp: '919988776654',
    imageId: 'popular-venues',
    bookedDays: [],
    rating: 4.6,
    reviews: 150,
    location: 'Thrissur, Kerala',
    experience: '15+ years',
    about: 'A magnificent, fully air-conditioned hall in the heart of Thrissur, perfect for large traditional weddings. We offer ample parking, customizable stage setups, and a list of preferred vendors to make your planning easier. Our hall can comfortably accommodate over 1000 guests.',
    galleryImageIds: ['popular-venues', 'gallery-venue-3', 'gallery-venue-4', 'category-decor', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [
      {
        name: 'Hall Rental - Half Day',
        price: '1,75,000',
        features: [
          '5-hour hall access',
          'Seating for up to 800 guests',
          'Basic stage and lighting setup',
          'Use of green rooms',
        ],
      },
      {
        name: 'Hall Rental - Full Day',
        price: '3,00,000',
        features: [
          '12-hour hall access',
          'All Half Day features included',
          'Generator backup',
          'Support staff for coordination',
        ],
      },
    ],
    reviewsData: [
        { name: 'Varun Menon', rating: 4, review: 'A very spacious and convenient hall for a large wedding. The management was helpful. The included decor is very basic, so budget for your own.', avatarId: 'avatar-5' },
    ]
  },

  // Makeup Artists
  {
    id: 'vendor-mua-1',
    name: 'Gloss & Glam by Lekha',
    service: 'Bridal Makeup Artist',
    categorySlug: 'makeup',
    priceRange: '₹25,000 - ₹75,000',
    contact: 'lekha.mua@gmail.com',
    whatsapp: '919112233445',
    instagram: 'glossandglamlekha',
    imageId: 'category-makeup',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18)],
    rating: 4.9,
    reviews: 210,
    location: 'Kochi, Kerala',
    experience: '7+ years',
    about: 'Celebrity makeup artist Lekha specializes in creating flawless, long-lasting bridal looks. From traditional to contemporary, she customizes the makeup to suit your style and personality. She only uses internationally acclaimed brands to ensure you look your best on your special day without any skin concerns.',
    galleryImageIds: ['category-makeup', 'popular-bridal-makeup', 'gallery-mua-1', 'gallery-mua-2', 'gallery-mua-4', 'gallery-mua-5', 'gallery-mua-6', 'gallery-mua-7', 'gallery-mua-8', 'gallery-mua-9'],
    plans: [
      {
        name: 'Bridal Makeup HD',
        price: '30,000',
        features: [
          'HD Makeup for the Bride',
          'Hair Styling & Saree Draping',
          'High-quality products (MAC, Huda Beauty)',
          'At-venue service',
        ],
      },
      {
        name: 'Complete Bridal Package',
        price: '65,000',
        features: [
          'HD Makeup for Wedding and Reception',
          'Includes trial makeup session',
          'Makeup for 2 family members (e.g., mother, sister)',
          'Advanced hair styling & accessories',
        ],
      },
    ],
    reviewsData: [
        { name: 'Ananya S.', rating: 5, review: 'Lekha is a magician! She made me look and feel like a princess on my wedding day. Her work is flawless.', avatarId: 'avatar-6' },
        { name: 'Swathi Pillai', rating: 5, review: 'Couldn\'t have asked for a better makeup artist. She is so friendly and professional. The makeup lasted all day perfectly.', avatarId: 'avatar-7' },
    ]
  },
  {
    id: 'vendor-mua-2',
    name: 'Timeless Beauty',
    service: 'Groom & Family Makeup',
    categorySlug: 'makeup',
    priceRange: '₹15,000 - ₹50,000',
    contact: 'info@timelessbeauty.com',
    whatsapp: '919112233446',
    imageId: 'popular-groom-makeup',
    bookedDays: [],
    rating: 4.7,
    reviews: 90,
    location: 'Thiruvananthapuram, Kerala',
    experience: '10+ years',
    about: 'We ensure the entire family looks their best. Specializing in natural-looking makeup for grooms and elegant looks for family members. We believe in enhancing natural features rather than covering them up, ensuring everyone looks polished and camera-ready.',
    galleryImageIds: ['popular-groom-makeup', 'gallery-mua-3', 'popular-groom-wear', 'vendor-photographer-1', 'gallery-mua-4', 'gallery-mua-5', 'gallery-mua-6', 'gallery-mua-7', 'gallery-mua-8', 'gallery-mua-9'],
    plans: [
      {
        name: 'Groom Styling',
        price: '15,000',
        features: [
          'Natural Makeup for the Groom',
          'Hair Styling and Beard Grooming',
          'Touch-ups before ceremony',
          'Skincare prep',
        ],
      },
      {
        name: 'Family Package',
        price: '40,000',
        features: [
          'Groom Styling included',
          'Light makeup and hair for up to 4 family members',
          'Coordinated looks',
          'At-venue service for all',
        ],
      },
    ],
    reviewsData: [
        { name: 'The Varma Family', rating: 5, review: 'Excellent service for our son\'s wedding. The team was punctual and did a great job on everyone, from the groom to the grandmothers.', avatarId: 'avatar-1' },
    ]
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
    href: '/vendors/venues',
    description: 'Banquet Halls, Resorts, and more.',
  },
  {
    title: 'Photographers',
    href: '/vendors/photographers',
    description: 'Photographers, Videographers, Pre-Wedding Shoot',
  },
  {
    title: 'Makeup & Henna',
    href: '/vendors/makeup',
    description: 'Bridal Makeup, Family Makeup, Henna Artists',
  },
  {
    title: 'Planning & Decor',
    href: '/vendors/planners',
    description: 'Wedding Planners and Decorators',
  },
  {
    title: 'Bridal Wear',
    href: '/vendors/fashion',
    description: 'Lehengas, Kanjeevaram Sarees, Gowns',
  },
  {
    title: 'Groom Wear',
    href: '/vendors/fashion',
    description: 'Sherwanis, Wedding Suits, Tuxedos',
  },
  {
    title: 'Food & Catering',
    href: '/vendors/catering',
    description: 'Catering Services, Wedding Cakes, Bartenders',
  },
  {
    title: 'Invites & Gifts',
    href: '/vendors/cards',
    description: 'Invitation Cards and Wedding Favors',
  },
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
];

export const vendorCategories = [
  { name: 'Wedding Venues / Auditoriums', icon: Building, slug: 'venues' },
  { name: 'Wedding Planner / Manager or choreography', icon: Users, slug: 'planners' },
  { name: 'Decoration & stage design', icon: Palette, slug: 'decorators' },
  { name: 'Food & Caterings', icon: Utensils, slug: 'catering' },
  { name: 'Photo & Videography', icon: Camera, slug: 'photographers' },
  { name: 'Beauty & Grooming', icon: MicVocal, slug: 'makeup' },
  { name: 'Gold & Diamonds', icon: Gem, slug: 'jewellery' },
  { name: 'Fashion & Jewellers', icon: Shirt, slug: 'fashion' },
  { name: 'Rental Jewellers', icon: Sparkles, slug: 'rental-jewellery' },
  { name: 'Rental wedding dress', icon: Shirt, slug: 'rental-dress' },
  { name: 'Wedding Cakes', icon: Cake, slug: 'cakes' },
  { name: 'Wedding cards', icon: Mail, slug: 'cards' },
  { name: 'Rental Cars', icon: Car, slug: 'cars' },
  { name: 'Entertainment', icon: Music, slug: 'entertainment' },
  { name: 'Mehndi / Henna Artists', icon: Hand, slug: 'henna' },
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

// Add placeholder data for vendors that are not fully detailed
vendors.forEach((vendor) => {
  if (!vendor.rating) {
    vendor.rating = 4.5 + Math.random() * 0.5;
    vendor.reviews = Math.floor(Math.random() * 100) + 20;
    vendor.location = keralaCities[Math.floor(Math.random() * keralaCities.length)];
    vendor.experience = `${Math.floor(Math.random() * 10) + 2}+ years`;
    vendor.about = `Providing excellent ${vendor.service.toLowerCase()} services in ${vendor.location}. We are committed to making your special day unforgettable. Contact us for more details about our packages.`;
    vendor.galleryImageIds = [vendor.imageId, 'popular-venues', 'theme-modern', 'theme-beach', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'];
    vendor.plans = [
      {
        name: 'Standard',
        price: 'Contact for price',
        features: ['Basic service package', 'Covers main event', 'High-quality service'],
      },
      {
        name: 'Premium',
        price: 'Contact for price',
        features: ['Extended service package', 'Covers multiple events', 'Premium add-ons', 'Dedicated support'],
      },
    ];
    vendor.reviewsData = [
        { name: 'Test User', rating: 5, review: 'A wonderful experience from start to finish. Highly professional and delivered beyond our expectations!', avatarId: 'avatar-1' },
        { name: 'Another Customer', rating: 4, review: 'Good service and friendly staff. Would recommend to others looking for reliable vendors.', avatarId: 'avatar-2' },
    ]
  }
});
