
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
    location: 'Kochi',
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
    location: 'Thiruvananthapuram',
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
    location: 'Kozhikode',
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
    location: 'Thrissur',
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
    location: 'Malappuram',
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
    location: 'Kannur',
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
  {
    id: 'vendor-ph-7',
    name: 'Kannur Frames',
    service: 'Photography & Videography',
    categorySlug: 'photographers',
    priceRange: '₹60,000 - ₹1,60,000',
    contact: 'kannurframes@email.com',
    whatsapp: '919123456785',
    imageId: 'vendor-photographer-2',
    bookedDays: [],
    rating: 4.7,
    reviews: 65,
    location: 'Kannur',
    experience: '5+ years',
    about: 'Based in Kannur, we provide comprehensive photography and videography packages. Our team is known for its friendly approach and ability to capture the unique traditions of North Kerala weddings.',
    galleryImageIds: ['vendor-photographer-2', 'vendor-photographer-3', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
    plans: [
      {
        name: 'Basic Photo + Video',
        price: '70,000',
        features: ['1 Day Coverage', 'Candid & Traditional Photos', 'Highlight Video (3-5 min)', '200 Edited Photos'],
      },
      {
        name: 'Premium Combo',
        price: '1,40,000',
        features: ['2 Day Coverage', 'All Basic features', 'Cinematic Film (8-10 min)', 'Photo Album', 'Drone Shots'],
      },
    ],
    reviewsData: [
       { name: 'Fathima & Asif', rating: 5, review: 'They did a fantastic job at our wedding in Kannur. The photos are beautiful and the video is amazing!', avatarId: 'avatar-1' },
    ]
  },
  {
    id: 'vendor-ph-8',
    name: 'Kollam Captures',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹40,000 - ₹1,20,000',
    contact: 'kollamcaptures@email.com',
    whatsapp: '919123456786',
    imageId: 'vendor-photographer-1',
    bookedDays: [],
    rating: 4.6,
    reviews: 82,
    location: 'Kollam',
    experience: '6+ years',
    about: 'We are a team of passionate photographers from Kollam dedicated to making your wedding memories last a lifetime. Our style is a mix of photojournalism and fine art, creating a story of your day as it unfolds naturally.',
    galleryImageIds: ['vendor-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
    plans: [
      {
        name: 'Candid Photography',
        price: '55,000',
        features: ['1 Day Coverage', '150 Edited Candid Photos', 'Online Gallery'],
      },
      {
        name: 'Full Package',
        price: '1,10,000',
        features: ['1 Day Coverage', 'Candid & Traditional Photos', 'Highlight Video', 'Photo Album'],
      },
    ],
    reviewsData: [
       { name: 'Aswathy & Bipin', rating: 5, review: 'The photographers were so patient and creative. We love our wedding photos so much. Thank you, Kollam Captures!', avatarId: 'avatar-2' },
    ]
  },
  {
    id: 'vendor-ph-9',
    name: 'Palakkad Pictures',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹50,000 - ₹1,30,000',
    contact: 'palakkadpics@email.com',
    whatsapp: '919123456787',
    imageId: 'vendor-photographer-3',
    bookedDays: [],
    rating: 4.8,
    reviews: 91,
    location: 'Palakkad',
    experience: '7+ years',
    about: 'We capture the rustic charm and traditions of Palakkad weddings with a modern touch. Our team specializes in outdoor photography, making the most of the beautiful landscapes the region has to offer.',
    galleryImageIds: ['vendor-photographer-3', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7'],
    plans: [
      {
        name: 'Outdoor Special',
        price: '65,000',
        features: ['1 Day Outdoor Coverage', '200 Edited Photos', 'Drone Shots', 'Online Gallery'],
      },
      {
        name: 'Complete Wedding',
        price: '1,20,000',
        features: ['Coverage of all events', 'Photo & Video', 'Album', 'Pre-wedding consultation'],
      },
    ],
    reviewsData: [
       { name: 'Iyer Family', rating: 5, review: 'They perfectly captured the essence of our traditional Palakkad wedding. The photos against the green fields are stunning.', avatarId: 'avatar-3' },
    ]
  },
  {
    id: 'vendor-ph-10',
    name: 'Alappuzha Arts',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹55,000 - ₹1,50,000',
    contact: 'alappuzhaarts@email.com',
    whatsapp: '919123456788',
    imageId: 'vendor-photographer-2',
    bookedDays: [],
    rating: 4.9,
    reviews: 105,
    location: 'Alappuzha',
    experience: '8+ years',
    about: 'Specializing in backwater and houseboat weddings, we create stunning visual stories in the Venice of the East. Our team is expert in managing the unique lighting and logistics of a backwater wedding.',
    galleryImageIds: ['vendor-photographer-2', 'gallery-photographer-1', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
    plans: [
      {
        name: 'Backwater Dreams',
        price: '75,000',
        features: ['1 Day Photo & Video', 'Houseboat Wedding Specialists', 'Drone Included', '200 Edited Images'],
      },
      {
        name: 'The Alleppey Story',
        price: '1,40,000',
        features: ['2 Day Coverage', 'All Backwater Dreams features', 'Cinematic Film', 'Luxury Album'],
      },
    ],
    reviewsData: [
       { name: 'Sarah & Tom', rating: 5, review: 'Our houseboat wedding photos are like a dream. Alappuzha Arts did an incredible job!', avatarId: 'avatar-4' },
    ]
  },
   {
    id: 'vendor-ph-11',
    name: 'Kottayam Kreatives',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹45,000 - ₹1,20,000',
    contact: 'kottayamkreatives@email.com',
    whatsapp: '919123456789',
    imageId: 'vendor-photographer-1',
    bookedDays: [],
    rating: 4.7,
    reviews: 89,
    location: 'Kottayam',
    experience: '6+ years',
    about: 'We capture the elegance and grace of Kottayam weddings. Specializing in Christian wedding photography, we create timeless images that you and your family will cherish.',
    galleryImageIds: ['vendor-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
    plans: [
      {
        name: 'Church & Reception',
        price: '60,000',
        features: ['Photo coverage of ceremony and reception', 'Family Portraits', '150 Edited Photos', 'Online Gallery'],
      },
      {
        name: 'The Kottayam Tale',
        price: '1,15,000',
        features: ['Full Day Photo & Video', 'All previous features', 'Highlight Film (5 mins)', 'Premium Album'],
      },
    ],
    reviewsData: [
       { name: 'Jincy & Kevin', rating: 5, review: 'They beautifully captured our wedding. The photos are so elegant and classy. Thank you!', avatarId: 'avatar-5' },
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
    location: 'Kozhikode',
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
    location: 'Kottayam',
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
    location: 'Thrissur',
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
  {
    id: 'vendor-venue-3',
    name: 'Marina Convention Center',
    service: 'Convention Center',
    categorySlug: 'venues',
    priceRange: '₹2,00,000 - ₹6,00,000',
    contact: 'bookings@marinacc.com',
    whatsapp: '919988776653',
    imageId: 'venue-kochi-1',
    bookedDays: [],
    rating: 4.7,
    reviews: 120,
    location: 'Kochi',
    experience: '8+ years',
    about: 'Located in the heart of Kochi, Marina Convention Center is a state-of-the-art facility perfect for grand weddings. With multiple halls and ample parking, we can host events of any scale.',
    galleryImageIds: ['venue-kochi-1', 'venue-kochi-2', 'gallery-venue-3', 'gallery-venue-4', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [{ name: 'Main Auditorium', price: '2,50,000', features: ['Full day rental', 'Capacity 1200 guests', 'Fully Air-Conditioned', 'Valet Parking'] }],
    reviewsData: [{ name: 'Sandeep', rating: 5, review: 'Huge hall and great service. Perfect for our grand reception in Kochi.', avatarId: 'avatar-1' }]
  },
  {
    id: 'vendor-venue-4',
    name: 'Le Meridien Trivandrum',
    service: '5-Star Hotel',
    categorySlug: 'venues',
    priceRange: '₹4,00,000 - ₹15,00,000',
    contact: 'events@meridientvm.com',
    whatsapp: '919988776652',
    imageId: 'venue-tvm-1',
    bookedDays: [],
    rating: 4.9,
    reviews: 95,
    location: 'Thiruvananthapuram',
    experience: '12+ years',
    about: 'Experience luxury at Le Meridien. Our elegant ballrooms and poolside lawns offer a perfect backdrop for a sophisticated wedding in the capital city.',
    galleryImageIds: ['venue-tvm-1', 'venue-tvm-2', 'gallery-venue-1', 'gallery-venue-2', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [{ name: 'Grand Ballroom', price: '5,00,000', features: ['Full day rental', 'In-house catering packages', 'Accommodates 500 guests', 'Valet service and rooms'] }],
    reviewsData: [{ name: 'Priya', rating: 5, review: 'Flawless service and stunning venue. Made our wedding truly special.', avatarId: 'avatar-2' }]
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
    location: 'Kochi',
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
    location: 'Thiruvananthapuram',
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
  {
    id: 'vendor-planner-1',
    name: 'Dream Weavers',
    service: 'Wedding Planner',
    categorySlug: 'planners',
    priceRange: '₹1,00,000 onwards',
    contact: 'contact@dreamweavers.com',
    whatsapp: '919898989898',
    instagram: 'dreamweavers_ker',
    imageId: 'category-planners',
    bookedDays: [],
    rating: 4.9,
    reviews: 75,
    location: 'Kochi',
    experience: '12+ years',
    about: 'From concept to execution, we take care of every detail to create a seamless and stress-free wedding experience. Our team of experienced planners specializes in crafting personalized weddings that reflect your unique style and story. We manage vendors, budgets, timelines, and all the logistics, so you can enjoy your special day.',
    galleryImageIds: ['category-planners', 'gallery-planner-1', 'gallery-planner-2', 'gallery-planner-3', 'gallery-planner-4', 'gallery-planner-5', 'gallery-planner-6', 'gallery-planner-7', 'gallery-planner-8', 'gallery-planner-9'],
    plans: [
      {
        name: 'Day-of Coordination',
        price: '1,20,000',
        features: ['On-the-day event management', 'Vendor coordination', 'Timeline management', 'Point of contact for all guests'],
      },
      {
        name: 'Full Service Planning',
        price: '3,50,000',
        features: ['End-to-end wedding planning', 'Vendor selection and negotiation', 'Budget management', 'Theme and design creation', 'Guest management'],
      },
    ],
    reviewsData: [
      { name: 'Aparna & Sidharth', rating: 5, review: 'Hiring Dream Weavers was the best decision we made! Our wedding was flawless, and we didn\'t have to worry about a thing.', avatarId: 'avatar-1' },
    ],
  },
  {
    id: 'vendor-decor-1',
    name: 'Floral Fantasies',
    service: 'Decorator',
    categorySlug: 'decorators',
    priceRange: '₹80,000 - ₹5,00,000',
    contact: 'designs@floralfantasies.com',
    whatsapp: '919797979797',
    instagram: 'floralfantasies_in',
    imageId: 'category-decor',
    bookedDays: [],
    rating: 4.8,
    reviews: 130,
    location: 'Thrissur',
    experience: '15+ years',
    about: 'We transform venues into magical spaces with our stunning floral and thematic decorations. Specializing in both traditional and modern designs, our team works with you to bring your vision to life. From grand stage setups to intricate table centerpieces, we use the freshest flowers and highest quality materials.',
    galleryImageIds: ['category-decor', 'gallery-decor-1', 'gallery-decor-2', 'gallery-decor-3', 'gallery-decor-4', 'gallery-decor-5', 'gallery-decor-6', 'gallery-decor-7', 'gallery-decor-8', 'gallery-decor-9'],
    plans: [
      {
        name: 'Mandap & Stage Decor',
        price: '1,00,000',
        features: ['Custom mandap design', 'Stage backdrop and lighting', 'Aisle decoration', 'Welcome gate floral arrangement'],
      },
      {
        name: 'Complete Venue Styling',
        price: '2,50,000',
        features: ['All mandap & stage features', 'Reception hall decoration', 'Table centerpieces', 'Lighting design for the entire venue', 'Thematic props and elements'],
      },
    ],
    reviewsData: [
      { name: 'Megha & Ben', rating: 5, review: 'The decorations were breathtaking! It was more beautiful than we ever imagined. Thank you, Floral Fantasies!', avatarId: 'avatar-2' },
    ],
  },
  {
    id: 'vendor-fashion-1',
    name: 'Kalyani Silks',
    service: 'Bridal Wear',
    categorySlug: 'bridal-wear',
    priceRange: '₹20,000 - ₹2,00,000',
    contact: 'support@kalyanisilks.com',
    whatsapp: '919696969696',
    instagram: 'kalyanisilks',
    imageId: 'category-bridal-wear',
    bookedDays: [],
    rating: 4.7,
    reviews: 500,
    location: 'Kottayam',
    experience: '40+ years',
    about: 'A trusted name in bridal fashion for generations. We offer an exquisite collection of Kanjeevaram sarees, lehengas, and gowns for the bride and her family. Our experienced staff provide personalized service to help you find the perfect outfit for every ceremony.',
    galleryImageIds: ['category-bridal-wear', 'gallery-fashion-1', 'gallery-fashion-2', 'gallery-fashion-3', 'gallery-fashion-4', 'gallery-fashion-5', 'gallery-fashion-6', 'gallery-fashion-7', 'gallery-fashion-8'],
    plans: [
      {
        name: 'Bridal Kanjeevaram',
        price: 'Starts at ₹30,000',
        features: ['Pure silk sarees', 'Handwoven designs', 'Wide range of colors', 'In-house blouse tailoring'],
      },
      {
        name: 'Reception Gowns',
        price: 'Starts at ₹25,000',
        features: ['Designer gowns', 'Custom fittings', 'Variety of styles from modern to classic', 'Matching accessories available'],
      },
    ],
    reviewsData: [
      { name: 'Reshma Jacob', rating: 5, review: 'Found my dream wedding saree at Kalyani Silks. The collection is amazing, and the staff was so helpful!', avatarId: 'avatar-3' },
    ],
  },
    {
    id: 'vendor-fashion-2',
    name: 'The Groom\'s Corner',
    service: 'Groom Wear',
    categorySlug: 'groom-wear',
    priceRange: '₹15,000 - ₹1,00,000',
    contact: 'contact@groomscorner.com',
    whatsapp: '919696969697',
    instagram: 'thegroomscorner',
    imageId: 'popular-groom-wear',
    bookedDays: [],
    rating: 4.8,
    reviews: 250,
    location: 'Kochi',
    experience: '10+ years',
    about: 'Specializing in bespoke suits, classic sherwanis, and elegant kurtas for the modern groom. We believe that the groom should look just as stunning as the bride. Our expert stylists will help you curate the perfect look for all your wedding functions, with an emphasis on fit, fabric, and fine details.',
    galleryImageIds: ['popular-groom-wear', 'gallery-fashion-2', 'gallery-fashion-5', 'gallery-fashion-7', 'gallery-fashion-1', 'gallery-fashion-3', 'gallery-fashion-4', 'gallery-fashion-6', 'gallery-fashion-8'],
    plans: [
      {
        name: 'Bespoke Wedding Suit',
        price: 'Starts at ₹40,000',
        features: ['Custom-tailored 3-piece suit', 'Premium Italian fabrics', 'Multiple fitting sessions', 'Includes shirt and accessories consultation'],
      },
      {
        name: 'Royal Sherwani',
        price: 'Starts at ₹30,000',
        features: ['Hand-embroidered sherwanis', 'Rich fabrics like silk and brocade', 'Includes matching stole and footwear', 'Custom fitting and alterations'],
      },
    ],
    reviewsData: [
      { name: 'Arjun Nair', rating: 5, review: 'The best place for groom\'s wear in Kochi! They made a fantastic suit for my reception. The fit was perfect.', avatarId: 'avatar-4' },
    ],
  },
  {
    id: 'vendor-jewel-1',
    name: 'Golden Treasures',
    service: 'Gold & Diamonds',
    categorySlug: 'jewellery',
    priceRange: 'As per market rate',
    contact: 'sales@goldentreasures.com',
    whatsapp: '919595959595',
    instagram: 'goldentreasures',
    imageId: 'category-gold-diamonds',
    bookedDays: [],
    rating: 4.8,
    reviews: 350,
    location: 'Thrissur',
    experience: '25+ years',
    about: 'Crafting timeless pieces of art in gold and diamonds. We specialize in traditional Kerala wedding jewellery as well as modern diamond collections. All our jewellery is BIS hallmarked and IGI certified, ensuring purity and trust. We also offer custom design services to create your dream wedding set.',
    galleryImageIds: ['category-gold-diamonds', 'gallery-jewel-1', 'gallery-jewel-2', 'gallery-jewel-3', 'gallery-jewel-4', 'gallery-jewel-5', 'gallery-jewel-6', 'gallery-jewel-7', 'gallery-jewel-8'],
    plans: [
      {
        name: 'Traditional Gold Set',
        price: 'Based on weight + making charges',
        features: ['Includes Manga Mala, Kasu Mala, etc.', '916 Purity Gold', 'Intricate craftsmanship', 'Lifetime maintenance'],
      },
      {
        name: 'Modern Diamond Set',
        price: 'Starts at ₹2,00,000',
        features: ['VVS-EF quality diamonds', 'Certified by IGI', 'Contemporary designs', 'Matching earrings, necklace, and bracelet'],
      },
    ],
    reviewsData: [
      { name: 'The Menon Family', rating: 5, review: 'We have been customers for years. Their designs and quality are unmatched. Purchased my daughter\'s entire wedding set from here.', avatarId: 'avatar-4' },
    ],
  },
  {
    id: 'vendor-rent-jewel-1',
    name: 'Sparkle Rentals',
    service: 'Rental Jewellery',
    categorySlug: 'rental-jewellery',
    priceRange: '₹5,000 - ₹30,000',
    contact: 'rent@sparkle.com',
    whatsapp: '919494949494',
    instagram: 'sparklerentals',
    imageId: 'category-rental-jewellery',
    bookedDays: [],
    rating: 4.6,
    reviews: 90,
    location: 'All Kerala',
    experience: '5+ years',
    about: 'Look like a queen without spending a fortune. We provide a vast collection of stunning bridal jewellery for rent, from antique temple sets to sparkling diamond replicas. All our pieces are hygienically cleaned and polished before every use.',
    galleryImageIds: ['category-rental-jewellery', 'gallery-rental-jewel-1', 'gallery-rental-jewel-2', 'gallery-rental-jewel-3', 'gallery-rental-jewel-4', 'gallery-rental-jewel-5', 'gallery-rental-jewel-6'],
    plans: [
      {
        name: 'Temple Jewellery Set',
        price: '₹8,000 for 3 days',
        features: ['Full bridal set', 'Includes necklaces, earrings, bangles', 'Security deposit required', 'Doorstep delivery available'],
      },
      {
        name: 'Diamond Replica Set',
        price: '₹12,000 for 3 days',
        features: ['American Diamond set', 'Necklace, earrings, bracelet', 'Security deposit required', 'Perfect for receptions'],
      },
    ],
    reviewsData: [
      { name: 'Neethu', rating: 5, review: 'The jewellery was stunning and looked so real! It was the perfect solution for my wedding. Great service.', avatarId: 'avatar-5' },
    ],
  },
  {
    id: 'vendor-rent-dress-1',
    name: 'The Bridal Closet',
    service: 'Rental Bridal Wear',
    categorySlug: 'rental-bridal-wear',
    priceRange: '₹8,000 - ₹40,000',
    contact: 'hello@bridalcloset.rent',
    whatsapp: '919393939393',
    instagram: 'thebridalcloset_rent',
    imageId: 'category-rental-dress',
    bookedDays: [],
    rating: 4.7,
    reviews: 65,
    location: 'Kochi',
    experience: '4+ years',
    about: 'Wear a designer lehenga or a premium Kanjeevaram for a fraction of the price. The Bridal Closet offers a curated collection of bridal wear for rent. All outfits are dry-cleaned and altered to your size for the perfect fit.',
    galleryImageIds: ['category-rental-dress', 'gallery-rental-dress-1', 'gallery-rental-dress-2', 'gallery-rental-dress-3', 'gallery-rental-dress-4', 'gallery-rental-dress-5', 'gallery-rental-dress-6'],
    plans: [
      {
        name: 'Designer Lehenga Rental',
        price: '₹15,000 for 4 days',
        features: ['Choose from top designers', 'Includes blouse and dupatta', 'Alterations included', 'Security deposit applies'],
      },
      {
        name: 'Kanjeevaram Saree Rental',
        price: '₹10,000 for 4 days',
        features: ['Premium silk sarees', 'Includes ready-made blouse', 'Alterations included', 'Security deposit applies'],
      },
    ],
    reviewsData: [
      { name: 'Anju', rating: 5, review: 'Renting my wedding lehenga was a great decision. I got to wear an amazing designer piece without the huge cost. The process was smooth.', avatarId: 'avatar-6' },
    ],
  },
    {
    id: 'vendor-rent-groom-1',
    name: 'Dapper Gents Rentals',
    service: 'Rental Groom Wear',
    categorySlug: 'rental-groom-wear',
    priceRange: '₹5,000 - ₹20,000',
    contact: 'support@dapperents.com',
    whatsapp: '919393939394',
    instagram: 'dappergents_rentals',
    imageId: 'gallery-fashion-5',
    bookedDays: [],
    rating: 4.6,
    reviews: 55,
    location: 'Thiruvananthapuram',
    experience: '3+ years',
    about: 'Look sharp on your wedding day with our premium collection of groom wear for rent. From classic tuxedos to royal sherwanis, we have the perfect outfit for every function. All our suits and traditional wear are from top brands and maintained in pristine condition.',
    galleryImageIds: ['gallery-fashion-5', 'gallery-fashion-2', 'gallery-fashion-7', 'gallery-rental-dress-1', 'gallery-rental-dress-2', 'gallery-rental-dress-3', 'gallery-rental-dress-4', 'gallery-rental-dress-5', 'gallery-rental-dress-6'],
    plans: [
      {
        name: 'Classic Tuxedo Rental',
        price: '₹8,000 for 3 days',
        features: ['Includes jacket, trousers, shirt, and bowtie', 'Standard alterations included', 'Multiple brands available', 'Security deposit required'],
      },
      {
        name: 'Designer Sherwani Rental',
        price: '₹12,000 for 3 days',
        features: ['Choose from a range of designer sherwanis', 'Includes matching stole and churidar', 'Dry-cleaned and ready to wear', 'Security deposit required'],
      },
    ],
    reviewsData: [
      { name: 'Krish', rating: 5, review: 'The tuxedo was a perfect fit and looked brand new. Renting was so easy and affordable. Highly recommend Dapper Gents!', avatarId: 'avatar-1' },
    ],
  },
  {
    id: 'vendor-cake-1',
    name: 'Cakewalk Creations',
    service: 'Wedding Cakes',
    categorySlug: 'cakes',
    priceRange: '₹5,000 - ₹50,000',
    contact: 'orders@cakewalk.com',
    whatsapp: '919292929292',
    instagram: 'cakewalkcreations',
    imageId: 'category-cakes',
    bookedDays: [],
    rating: 4.9,
    reviews: 180,
    location: 'Kozhikode',
    experience: '8+ years',
    about: 'Your dream wedding cake, brought to life. We specialize in creating bespoke wedding cakes that are as delicious as they are beautiful. From elegant multi-tiered designs to modern dessert tables, we use only the finest ingredients to create a sweet centerpiece for your celebration.',
    galleryImageIds: ['category-cakes', 'gallery-cake-1', 'gallery-cake-2', 'gallery-cake-3', 'gallery-cake-4', 'gallery-cake-5', 'gallery-cake-6', 'gallery-cake-7', 'gallery-cake-8'],
    plans: [
      {
        name: 'Classic Tiered Cake',
        price: 'Starts at ₹8,000 (3kg)',
        features: ['Choose your flavor', 'Custom design and colors', 'Fresh flower decoration', 'Delivery and setup'],
      },
      {
        name: 'Dessert Table',
        price: 'Starts at ₹20,000',
        features: ['Includes a small cake', 'Assortment of cupcakes, macarons, etc.', 'Themed to match your wedding', 'Setup and styling included'],
      },
    ],
    reviewsData: [
      { name: 'Sonia & Raj', rating: 5, review: 'The cake was absolutely divine! It was the most beautiful and tasty wedding cake I have ever had.', avatarId: 'avatar-7' },
    ],
  },
  {
    id: 'vendor-card-1',
    name: 'The Invite Co.',
    service: 'Wedding Cards',
    categorySlug: 'cards',
    priceRange: '₹100 - ₹1,000 per card',
    contact: 'invites@theinvite.co',
    whatsapp: '919191919191',
    instagram: 'theinviteco',
    imageId: 'category-cards',
    bookedDays: [],
    rating: 4.7,
    reviews: 110,
    location: 'All Kerala',
    experience: '10+ years',
    about: 'First impressions matter. We design and print exquisite wedding invitations that set the perfect tone for your celebration. Choose from our wide range of designs or work with our designers to create a custom invitation that tells your story.',
    galleryImageIds: ['category-cards', 'gallery-card-1', 'gallery-card-2', 'gallery-card-3', 'gallery-card-4', 'gallery-card-5', 'gallery-card-6'],
    plans: [
      {
        name: 'Luxury Boxed Invites',
        price: '₹450 per invite',
        features: ['Hard-cover box', 'Includes multiple inserts for events', 'Foil and embossed printing', 'Minimum order 100 pcs'],
      },
      {
        name: 'Elegant Digital Invites',
        price: '₹10,000 for a package',
        features: ['Animated video invite', 'Image invites for WhatsApp', 'Custom Google Maps link', 'Unlimited sharing'],
      },
    ],
    reviewsData: [
      { name: 'Rahul\'s Father', rating: 5, review: 'The invitation cards were very elegant and of high quality. We received many compliments from our guests.', avatarId: 'avatar-1' },
    ],
  },
  {
    id: 'vendor-car-1',
    name: 'Royal Rides',
    service: 'Rental Cars',
    categorySlug: 'cars',
    priceRange: '₹10,000 - ₹40,000 per day',
    contact: 'booking@royalrides.com',
    whatsapp: '919090909090',
    instagram: 'royalrideskerala',
    imageId: 'category-cars',
    bookedDays: [],
    rating: 4.8,
    reviews: 50,
    location: 'Kochi',
    experience: '6+ years',
    about: 'Arrive in style on your special day. We offer a fleet of luxury and vintage cars for weddings, including Rolls Royce, Mercedes Benz, and classic Ambassadors. All cars come with a professional, uniformed chauffeur.',
    galleryImageIds: ['category-cars', 'gallery-car-1', 'gallery-car-2', 'gallery-car-3', 'gallery-car-4', 'gallery-car-5'],
    plans: [
      {
        name: 'Vintage Classic',
        price: '₹18,000 for 8 hours',
        features: ['Choose from our vintage collection', 'Includes chauffeur and fuel', 'Floral decoration for the car', '80km limit'],
      },
      {
        name: 'Modern Luxury',
        price: '₹25,000 for 8 hours',
        features: ['Mercedes S-Class or similar', 'Includes chauffeur and fuel', 'Minimalist decoration', '80km limit'],
      },
    ],
    reviewsData: [
      { name: 'John P.', rating: 5, review: 'The vintage car was a showstopper at our wedding. Excellent service from Royal Rides.', avatarId: 'avatar-2' },
    ],
  },
  {
    id: 'vendor-entertain-1',
    name: 'RhythmScapes',
    service: 'Entertainment',
    categorySlug: 'entertainment',
    priceRange: '₹40,000 - ₹1,50,000',
    contact: 'gigs@rhythmscapes.com',
    whatsapp: '918989898989',
    instagram: 'rhythmscapesband',
    imageId: 'category-entertainment',
    bookedDays: [],
    rating: 4.9,
    reviews: 88,
    location: 'All Kerala',
    experience: '9+ years',
    about: 'We bring the energy to your wedding! From soulful live bands for your reception to high-energy DJs for the after-party, we provide complete entertainment solutions. We also arrange traditional art forms like Kathakali and Mohiniyattam for a cultural touch.',
    galleryImageIds: ['category-entertainment', 'gallery-entertainment-1', 'gallery-entertainment-2', 'gallery-entertainment-3', 'gallery-entertainment-4', 'gallery-entertainment-5'],
    plans: [
      {
        name: 'Live Fusion Band',
        price: '₹75,000 for 2 hours',
        features: ['5-piece band (Vocals, Guitar, Keys, Bass, Drums)', 'Plays mix of English, Hindi, and Malayalam songs', 'Includes sound system', 'Professional sound engineer'],
      },
      {
        name: 'DJ & Dance Floor',
        price: '₹50,000 for 3 hours',
        features: ['Professional DJ playing your choice of music', 'High-quality sound system', 'LED dance floor and party lights', 'MC services on request'],
      },
    ],
    reviewsData: [
      { name: 'Team Alpha', rating: 5, review: 'RhythmScapes was the life of our sangeet party! The band was incredible, and the DJ kept everyone on the dance floor all night.', avatarId: 'avatar-3' },
    ],
  },
  {
    id: 'vendor-henna-1',
    name: 'Henna Hues by Fathima',
    service: 'Mehndi / Henna',
    categorySlug: 'henna',
    priceRange: '₹5,000 - ₹25,000',
    contact: 'fathima.henna@gmail.com',
    whatsapp: '918888888888',
    instagram: 'hennahues_fathima',
    imageId: 'category-henna',
    bookedDays: [],
    rating: 4.9,
    reviews: 250,
    location: 'Malappuram',
    experience: '10+ years',
    about: 'Intricate and beautiful mehndi designs for the bride and her family. Fathima specializes in both traditional and modern Arabic designs, using 100% natural and organic henna paste for a deep, rich stain. She is known for her speed, precision, and unique designs.',
    galleryImageIds: ['category-henna', 'gallery-henna-1', 'gallery-henna-2', 'gallery-henna-3', 'gallery-henna-4', 'gallery-henna-5', 'gallery-henna-6'],
    plans: [
      {
        name: 'Bridal Henna',
        price: 'Starts at ₹8,000',
        features: ['Intricate designs for both hands (up to elbows)', 'Designs for feet', 'Includes bride\'s and groom\'s initials', 'Uses organic henna paste'],
      },
      {
        name: 'Family & Guests Package',
        price: '₹15,000 onwards',
        features: ['Bridal henna included', 'Henna for up to 15 guests (simple designs)', 'Ideal for a Mehndi party', 'Additional artists available'],
      },
    ],
    reviewsData: [
      { name: 'Aisha', rating: 5, review: 'Fathima is an amazing artist! My bridal mehndi was so beautiful and the color was so dark. Everyone loved it.', avatarId: 'avatar-4' },
    ],
  },
  {
    id: 'vendor-honeymoon-1',
    name: 'Exotic Escapes',
    service: 'Honeymoon Packages',
    categorySlug: 'honeymoon',
    priceRange: '₹80,000 - ₹4,00,000',
    contact: 'travel@exoticescapes.com',
    whatsapp: '918787878787',
    instagram: 'exoticescapes.in',
    imageId: 'category-honeymoon',
    bookedDays: [],
    rating: 4.8,
    reviews: 150,
    location: 'All Kerala',
    experience: '10+ years',
    about: 'Crafting unforgettable honeymoon experiences tailored to you. From relaxing on a private beach in the Maldives to exploring the romantic streets of Paris, we handle all the details so you can focus on making memories. Our packages include flights, luxury accommodations, and unique experiences.',
    galleryImageIds: ['category-honeymoon', 'gallery-honeymoon-1', 'gallery-honeymoon-2', 'gallery-honeymoon-3', 'gallery-honeymoon-4', 'gallery-honeymoon-5'],
    plans: [
      {
        name: 'Maldives Bliss',
        price: '₹1,50,000 per couple',
        features: ['5 Days, 4 Nights in a Water Villa', 'All-inclusive meals and drinks', 'Return speedboat transfers', 'Snorkeling and water sports'],
      },
      {
        name: 'European Romance',
        price: '₹3,50,000 per couple',
        features: ['10 Days, 9 Nights (Paris, Rome, Venice)', '4-star hotel stays with breakfast', 'All inter-city travel', 'Guided tours and experiences'],
      },
    ],
    reviewsData: [
      { name: 'Riya & Sameer', rating: 5, review: 'Our honeymoon in Bali was perfectly planned by Exotic Escapes. It was a dream trip with no stress at all. Highly recommend!', avatarId: 'avatar-5' },
    ],
  },
];

export const featuredVendors = vendors.slice(0, 3);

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
