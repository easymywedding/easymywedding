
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

const baseVendors: Omit<Vendor, 'id' | 'location' | 'imageId'>[] = [
  // Base Photographers
  {
    name: 'Pixel Perfect Snaps',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹50,000 - ₹1,50,000',
    contact: 'contact@pixelperfect.com',
    whatsapp: '919876543210',
    instagram: 'pixelperfectsnaps',
    bookedDays: [
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 8),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9),
      new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18),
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
    name: 'Lens Queen',
    service: 'Photography',
    categorySlug: 'photographers',
    priceRange: '₹80,000 - ₹2,00,000',
    contact: 'contact@lensqueen.com',
    whatsapp: '919876543216',
    instagram: 'lensqueen_anjali',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 5)],
    rating: 4.8,
    reviews: 95,
    experience: '10+ years',
    about: 'Led by award-winning photographer Anjali Menon, Lens Queen offers a cinematic and artistic approach to wedding photography, creating timeless memories you will cherish forever. Our vision is to craft a visual narrative that is both epic and deeply personal. We believe in quality over quantity, focusing on creating art pieces from your wedding day that you will be proud to display.',
    galleryImageIds: ['category-photographers', 'popular-photographers', 'vendor-photographer-1', 'vendor-photographer-2', 'gallery-photographer-1', 'gallery-photographer-2', 'gallery-photographer-3', 'gallery-photographer-4', 'gallery-photographer-5', 'gallery-photographer-6', 'gallery-photographer-7', 'gallery-photographer-8'],
     plans: [ { name: 'Artistic Candid', price: '90,000', features: ['1 Day Full Coverage','Lead by Anjali Menon','200+ Artistically Edited Photos','Designer Online Gallery','Consultation on theme & style'],}, { name: 'Cinematic Story', price: '1,80,000', features: ['2 Day Full Coverage','All Artistic Candid features','Cinematic Wedding Film (10-15 mins)','Drone Videography','Premium Lay-flat Album'],},],
    reviewsData: [ { name: 'Nisha R.', rating: 5, review: 'Anjali is a true artist! Our wedding photos look like they are from a magazine. We are so happy we chose her.', avatarId: 'avatar-5' }, { name: 'Rahul & Meera', rating: 5, review: 'Working with Lens Queen was a dream. The team is incredibly talented and professional. The final film brought tears to our eyes.', avatarId: 'avatar-6' }, { name: 'Karthik P.', rating: 4, review: 'Beautiful, artistic photos. Communication was a bit slow at times, but the final product was excellent.', avatarId: 'avatar-7' },]
  },
   // Base Catering
  {
    name: 'Sadhya Delights',
    service: 'Catering',
    categorySlug: 'catering',
    priceRange: '₹800 - ₹2,500 per plate',
    contact: 'info@sadhyadelights.in',
    whatsapp: '919876543211',
    instagram: 'sadhyadelights',
    bookedDays: [ new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 10), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 11), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 25),],
    rating: 4.9,
    reviews: 250,
    experience: '20+ years',
    about: 'Sadhya Delights is renowned for providing the most authentic and delicious Kerala Sadhya. We use traditional recipes passed down through generations to give your guests an unforgettable culinary experience. Our service includes full setup with banana leaves, water, and all necessary arrangements to ensure a hassle-free feast.',
    galleryImageIds: ['vendor-caterer-1', 'theme-traditional', 'popular-catering-service', 'gallery-sadhya-1', 'gallery-catering-1', 'gallery-catering-2', 'gallery-catering-3', 'gallery-catering-4', 'gallery-catering-5', 'gallery-catering-6'],
    plans: [ { name: 'Classic Sadhya', price: '950 /plate', features: ['20-24 vegetarian dishes','Served on banana leaves','Includes 2 varieties of Payasam','Professional serving staff',],}, { name: 'Royal Sadhya', price: '1,500 /plate', features: ['28-32 vegetarian dishes','Includes 4 varieties of Payasam','Live snack counters (e.g., Banana Fritters)','Welcome drink included',],},],
    reviewsData: [ { name: 'Suresh Kumar', rating: 5, review: 'The best sadhya I have ever had at a wedding. Every single dish was perfect. Our guests are still talking about it!', avatarId: 'avatar-7' }, { name: 'Lakshmi & Anand', rating: 5, review: 'Sadhya Delights was the highlight of our wedding. Incredibly professional service and absolutely divine food.', avatarId: 'avatar-1' },]
  },
  {
    name: 'Malabar Feasts',
    service: 'Multi-Cuisine Catering',
    categorySlug: 'catering',
    priceRange: '₹1,200 - ₹3,000 per plate',
    contact: 'malabar@feasts.com',
    whatsapp: '918765432109',
    instagram: 'malabarfeasts',
    bookedDays: [ new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15),],
    rating: 4.7,
    reviews: 180,
    experience: '12+ years',
    about: 'From authentic Malabar Biryani to Continental delights, we offer a wide range of cuisines to satisfy every palate at your wedding. Our executive chef works with you to create a custom menu that reflects your tastes and preferences. We also specialize in live cooking stations and interactive dessert bars.',
    galleryImageIds: ['category-catering', 'popular-catering-service', 'vendor-caterer-1', 'gallery-sadhya-1', 'gallery-catering-1', 'gallery-catering-2', 'gallery-catering-3', 'gallery-catering-4', 'gallery-catering-5', 'gallery-catering-6'],
    plans: [ { name: 'Malabar Special', price: '1,300 /plate', features: ['Welcome Drink', '3 Starters (2 Non-Veg, 1 Veg)', 'Mutton Biryani', '2 Veg Curries, Breads', '2 Desserts'],}, { name: 'Global Fusion', price: '2,500 /plate', features: ['5 Starters (Live Counter)', 'Choice of 2 Main Courses (Indian/Continental)', 'Salad Bar', 'Assorted Breads', 'Dessert Buffet with 5 options'],},],
    reviewsData: [ { name: 'Imran & Ayesha', rating: 5, review: 'The biryani was phenomenal! Malabar Feasts handled our large reception with ease. Excellent service and food.', avatarId: 'avatar-2' },]
  },
   // Base Venues
  {
    name: 'Backwater Bliss Resort',
    service: 'Resort & Spa',
    categorySlug: 'venues',
    priceRange: '₹3,00,000 - ₹10,00,000',
    contact: 'bookings@backwaterbliss.com',
    whatsapp: '919988776655',
    instagram: 'backwaterbliss',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 15), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 16)],
    rating: 4.8,
    reviews: 85,
    experience: '10+ years',
    about: 'Host your dream wedding on the serene backwaters of Kumarakom. Our resort offers stunning views, luxurious accommodations, and world-class amenities for an unforgettable celebration. We offer both indoor and outdoor spaces, allowing for beautiful ceremonies by the water and grand receptions in our banquet halls.',
    galleryImageIds: ['category-venues', 'gallery-venue-1', 'gallery-venue-2', 'theme-modern', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [ { name: 'Intimate Ceremony', price: '3,50,000', features: ['Lakeside mandap setup for up to 50 guests','One-night stay for the couple in a luxury villa','Welcome drinks and snacks for guests','Basic floral decoration',],},{ name: 'Grand Celebration', price: '8,00,000', features: ['Full-day access to banquet hall & lawns (300+ guests)','Customized multi-cuisine buffet','Two-night stay for the couple and family (2 rooms)','Complete themed decoration',],},],
    reviewsData: [ { name: 'Thomas & Grace', rating: 5, review: 'The most beautiful place to get married in Kerala. The staff at Backwater Bliss were incredible and took care of everything.', avatarId: 'avatar-3' }, { name: 'Dr. Aparna', rating: 5, review: 'Our wedding was like a fairy tale. The location is breathtaking and the service is five-star. Highly recommended.', avatarId: 'avatar-4' },]
  },
  {
    name: 'The Grand Palace Hall',
    service: 'Convention Center',
    categorySlug: 'venues',
    priceRange: '₹1,50,000 - ₹5,00,000',
    contact: 'contact@grandpalace.com',
    whatsapp: '919988776654',
    bookedDays: [],
    rating: 4.6,
    reviews: 150,
    experience: '15+ years',
    about: 'A magnificent, fully air-conditioned hall in the heart of Thrissur, perfect for large traditional weddings. We offer ample parking, customizable stage setups, and a list of preferred vendors to make your planning easier. Our hall can comfortably accommodate over 1000 guests.',
    galleryImageIds: ['popular-venues', 'gallery-venue-3', 'gallery-venue-4', 'category-decor', 'gallery-venue-5', 'gallery-venue-6', 'gallery-venue-7', 'gallery-venue-8', 'gallery-venue-9', 'gallery-venue-10'],
    plans: [ { name: 'Hall Rental - Half Day', price: '1,75,000', features: ['5-hour hall access','Seating for up to 800 guests','Basic stage and lighting setup','Use of green rooms',],},{ name: 'Hall Rental - Full Day', price: '3,00,000', features: ['12-hour hall access','All Half Day features included','Generator backup','Support staff for coordination',],},],
    reviewsData: [ { name: 'Varun Menon', rating: 4, review: 'A very spacious and convenient hall for a large wedding. The management was helpful. The included decor is very basic, so budget for your own.', avatarId: 'avatar-5' },]
  },
  // Base Makeup
  {
    name: 'Gloss & Glam by Lekha',
    service: 'Bridal Makeup Artist',
    categorySlug: 'makeup',
    priceRange: '₹25,000 - ₹75,000',
    contact: 'lekha.mua@gmail.com',
    whatsapp: '919112233445',
    instagram: 'glossandglamlekha',
    bookedDays: [new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 9), new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 18)],
    rating: 4.9,
    reviews: 210,
    experience: '7+ years',
    about: 'Celebrity makeup artist Lekha specializes in creating flawless, long-lasting bridal looks. From traditional to contemporary, she customizes the makeup to suit your style and personality. She only uses internationally acclaimed brands to ensure you look your best on your special day without any skin concerns.',
    galleryImageIds: ['category-makeup', 'popular-bridal-makeup', 'gallery-mua-1', 'gallery-mua-2', 'gallery-mua-4', 'gallery-mua-5', 'gallery-mua-6', 'gallery-mua-7', 'gallery-mua-8', 'gallery-mua-9'],
    plans: [ { name: 'Bridal Makeup HD', price: '30,000', features: ['HD Makeup for the Bride','Hair Styling & Saree Draping','High-quality products (MAC, Huda Beauty)','At-venue service',],},{ name: 'Complete Bridal Package', price: '65,000', features: ['HD Makeup for Wedding and Reception','Includes trial makeup session','Makeup for 2 family members (e.g., mother, sister)','Advanced hair styling & accessories',],},],
    reviewsData: [ { name: 'Ananya S.', rating: 5, review: 'Lekha is a magician! She made me look and feel like a princess on my wedding day. Her work is flawless.', avatarId: 'avatar-6' }, { name: 'Swathi Pillai', rating: 5, review: 'Couldn\'t have asked for a better makeup artist. She is so friendly and professional. The makeup lasted all day perfectly.', avatarId: 'avatar-7' },]
  },
  {
    name: 'Timeless Beauty',
    service: 'Groom & Family Makeup',
    categorySlug: 'makeup',
    priceRange: '₹15,000 - ₹50,000',
    contact: 'info@timelessbeauty.com',
    whatsapp: '919112233446',
    bookedDays: [],
    rating: 4.7,
    reviews: 90,
    experience: '10+ years',
    about: 'We ensure the entire family looks their best. Specializing in natural-looking makeup for grooms and elegant looks for family members. We believe in enhancing natural features rather than covering them up, ensuring everyone looks polished and camera-ready.',
    galleryImageIds: ['popular-groom-makeup', 'gallery-mua-3', 'popular-groom-wear', 'vendor-photographer-1', 'gallery-mua-4', 'gallery-mua-5', 'gallery-mua-6', 'gallery-mua-7', 'gallery-mua-8', 'gallery-mua-9'],
    plans: [ { name: 'Groom Styling', price: '15,000', features: ['Natural Makeup for the Groom','Hair Styling and Beard Grooming','Touch-ups before ceremony','Skincare prep',],},{ name: 'Family Package', price: '40,000', features: ['Groom Styling included','Light makeup and hair for up to 4 family members','Coordinated looks','At-venue service for all',],},],
    reviewsData: [ { name: 'The Varma Family', rating: 5, review: 'Excellent service for our son\'s wedding. The team was punctual and did a great job on everyone, from the groom to the grandmothers.', avatarId: 'avatar-1' },]
  },
  // Base planners
  {
    name: 'Dream Weavers',
    service: 'Wedding Planner',
    categorySlug: 'planners',
    priceRange: '₹1,00,000 onwards',
    contact: 'contact@dreamweavers.com',
    whatsapp: '919898989898',
    instagram: 'dreamweavers_ker',
    bookedDays: [],
    rating: 4.9,
    reviews: 75,
    experience: '12+ years',
    about: 'From concept to execution, we take care of every detail to create a seamless and stress-free wedding experience. Our team of experienced planners specializes in crafting personalized weddings that reflect your unique style and story. We manage vendors, budgets, timelines, and all the logistics, so you can enjoy your special day.',
    galleryImageIds: ['category-planners', 'gallery-planner-1', 'gallery-planner-2', 'gallery-planner-3', 'gallery-planner-4', 'gallery-planner-5', 'gallery-planner-6', 'gallery-planner-7', 'gallery-planner-8', 'gallery-planner-9'],
    plans: [ { name: 'Day-of Coordination', price: '1,20,000', features: ['On-the-day event management','Vendor coordination','Timeline management','Point of contact for all guests'],},{ name: 'Full Service Planning', price: '3,50,000', features: ['End-to-end wedding planning','Vendor selection and negotiation','Budget management','Theme and design creation','Guest management'],},],
    reviewsData: [ { name: 'Aparna & Sidharth', rating: 5, review: 'Hiring Dream Weavers was the best decision we made! Our wedding was flawless, and we didn\'t have to worry about a thing.', avatarId: 'avatar-1' },],
  },
  {
    name: 'Marigold Events',
    service: 'Wedding Planner',
    categorySlug: 'planners',
    priceRange: '₹80,000 onwards',
    contact: 'marigold@events.com',
    whatsapp: '919898989897',
    instagram: 'marigoldevents_kerala',
    bookedDays: [],
    rating: 4.8,
    reviews: 60,
    experience: '8+ years',
    about: 'Specializing in authentic Kerala weddings with a modern twist. We are experts in planning traditional ceremonies, sourcing local elements, and creating a beautiful cultural experience.',
    galleryImageIds: ['planner-kochi-1', 'gallery-planner-1', 'gallery-planner-2', 'gallery-planner-3', 'gallery-planner-4', 'gallery-planner-5', 'gallery-planner-6', 'gallery-planner-7', 'gallery-planner-8', 'gallery-planner-9'],
    plans: [ { name: 'Traditional Wedding Package', price: '2,00,000', features: ['Full planning for traditional ceremonies','Sourcing of all ritual items','Sadhya vendor management','Decor consultation'],},],
    reviewsData: [ { name: 'The Pillai Family', rating: 5, review: 'Marigold Events perfectly understood our vision for a traditional wedding. They were incredibly organized.', avatarId: 'avatar-2' },],
  },
  // Base Decorators
  {
    name: 'Floral Fantasies',
    service: 'Decorator',
    categorySlug: 'decorators',
    priceRange: '₹80,000 - ₹5,00,000',
    contact: 'designs@floralfantasies.com',
    whatsapp: '919797979797',
    instagram: 'floralfantasies_in',
    bookedDays: [],
    rating: 4.8,
    reviews: 130,
    experience: '15+ years',
    about: 'We transform venues into magical spaces with our stunning floral and thematic decorations. Specializing in both traditional and modern designs, our team works with you to bring your vision to life. From grand stage setups to intricate table centerpieces, we use the freshest flowers and highest quality materials.',
    galleryImageIds: ['category-decor', 'gallery-decor-1', 'gallery-decor-2', 'gallery-decor-3', 'gallery-decor-4', 'gallery-decor-5', 'gallery-decor-6', 'gallery-decor-7', 'gallery-decor-8', 'gallery-decor-9'],
    plans: [ { name: 'Mandap & Stage Decor', price: '1,00,000', features: ['Custom mandap design','Stage backdrop and lighting','Aisle decoration','Welcome gate floral arrangement'],},{ name: 'Complete Venue Styling', price: '2,50,000', features: ['All mandap & stage features','Reception hall decoration','Table centerpieces','Lighting design for the entire venue','Thematic props and elements'],},],
    reviewsData: [ { name: 'Megha & Ben', rating: 5, review: 'The decorations were breathtaking! It was more beautiful than we ever imagined. Thank you, Floral Fantasies!', avatarId: 'avatar-2' },],
  },
  {
    name: 'Aura Designs',
    service: 'Decorator',
    categorySlug: 'decorators',
    priceRange: '₹1,00,000 - ₹7,00,000',
    contact: 'aura@designs.com',
    whatsapp: '919797979796',
    instagram: 'auradesigns_kerala',
    bookedDays: [],
    rating: 4.9,
    reviews: 90,
    experience: '10+ years',
    about: 'Aura Designs is a luxury wedding decorator in Kochi, known for creating glamorous and sophisticated event designs. We specialize in modern themes, lighting design, and custom structures.',
    galleryImageIds: ['decor-kochi-1', 'gallery-decor-1', 'gallery-decor-2', 'gallery-decor-3', 'gallery-decor-4', 'gallery-decor-5', 'gallery-decor-6', 'gallery-decor-7', 'gallery-decor-8', 'gallery-decor-9'],
    plans: [ { name: 'Luxury Reception Decor', price: '3,00,000', features: ['Elaborate stage design','Customized lighting','Premium floral arrangements','Elegant table scapes'],},],
    reviewsData: [ { name: 'Rohan', rating: 5, review: 'Aura turned our reception hall into a dreamscape. Absolutely stunning work and very professional team.', avatarId: 'avatar-3' },],
  },
  // Base Bridal Wear
  {
    name: 'Kalyani Silks',
    service: 'Bridal Wear',
    categorySlug: 'bridal-wear',
    priceRange: '₹20,000 - ₹2,00,000',
    contact: 'support@kalyanisilks.com',
    whatsapp: '919696969696',
    instagram: 'kalyanisilks',
    bookedDays: [],
    rating: 4.7,
    reviews: 500,
    experience: '40+ years',
    about: 'A trusted name in bridal fashion for generations. We offer an exquisite collection of Kanjeevaram sarees, lehengas, and gowns for the bride and her family. Our experienced staff provide personalized service to help you find the perfect outfit for every ceremony.',
    galleryImageIds: ['category-bridal-wear', 'gallery-fashion-1', 'gallery-fashion-2', 'gallery-fashion-3', 'gallery-fashion-4', 'gallery-fashion-5', 'gallery-fashion-6', 'gallery-fashion-7', 'gallery-fashion-8'],
    plans: [ { name: 'Bridal Kanjeevaram', price: 'Starts at ₹30,000', features: ['Pure silk sarees','Handwoven designs','Wide range of colors','In-house blouse tailoring'],},{ name: 'Reception Gowns', price: 'Starts at ₹25,000', features: ['Designer gowns','Custom fittings','Variety of styles from modern to classic','Matching accessories available'],},],
    reviewsData: [ { name: 'Reshma Jacob', rating: 5, review: 'Found my dream wedding saree at Kalyani Silks. The collection is amazing, and the staff was so helpful!', avatarId: 'avatar-3' },],
  },
  {
    name: 'Label\'M',
    service: 'Bridal Wear',
    categorySlug: 'bridal-wear',
    priceRange: '₹50,000 - ₹5,00,000',
    contact: 'contact@labelm.com',
    whatsapp: '919696969695',
    instagram: 'labelmdesigners',
    bookedDays: [],
    rating: 4.9,
    reviews: 120,
    experience: '15+ years',
    about: 'A high-end designer boutique in Kochi, offering bespoke bridal gowns, lehengas, and sarees. We are known for our unique designs, intricate embroidery, and luxurious fabrics.',
    galleryImageIds: ['fashion-kochi-1', 'gallery-fashion-1', 'gallery-fashion-2', 'gallery-fashion-3', 'gallery-fashion-4', 'gallery-fashion-5', 'gallery-fashion-6', 'gallery-fashion-7', 'gallery-fashion-8'],
    plans: [ { name: 'Bespoke Bridal Gown', price: 'Starts at ₹80,000', features: ['Custom designed from sketch','Imported fabrics','Hand embroidery','Multiple fitting sessions'],},],
    reviewsData: [ { name: 'Anjali Menon', rating: 5, review: 'My wedding gown from Label\'M was a dream come true. The craftsmanship is exquisite.', avatarId: 'avatar-4' },],
  },
  // Base Groom Wear
  {
    name: 'The Groom\'s Corner',
    service: 'Groom Wear',
    categorySlug: 'groom-wear',
    priceRange: '₹15,000 - ₹1,00,000',
    contact: 'contact@groomscorner.com',
    whatsapp: '919696969697',
    instagram: 'thegroomscorner',
    bookedDays: [],
    rating: 4.8,
    reviews: 250,
    experience: '10+ years',
    about: 'Specializing in bespoke suits, classic sherwanis, and elegant kurtas for the modern groom. We believe that the groom should look just as stunning as the bride. Our expert stylists will help you curate the perfect look for all your wedding functions, with an emphasis on fit, fabric, and fine details.',
    galleryImageIds: ['popular-groom-wear', 'gallery-fashion-2', 'gallery-fashion-5', 'gallery-fashion-7', 'gallery-fashion-1', 'gallery-fashion-3', 'gallery-fashion-4', 'gallery-fashion-6', 'gallery-fashion-8'],
    plans: [ { name: 'Bespoke Wedding Suit', price: 'Starts at ₹40,000', features: ['Custom-tailored 3-piece suit','Premium Italian fabrics','Multiple fitting sessions','Includes shirt and accessories consultation'],},{ name: 'Royal Sherwani', price: 'Starts at ₹30,000', features: ['Hand-embroidered sherwanis','Rich fabrics like silk and brocade','Includes matching stole and footwear','Custom fitting and alterations'],},],
    reviewsData: [ { name: 'Arjun Nair', rating: 5, review: 'The best place for groom\'s wear in Kochi! They made a fantastic suit for my reception. The fit was perfect.', avatarId: 'avatar-4' },],
  },
  {
    name: 'His Attire',
    service: 'Groom Wear',
    categorySlug: 'groom-wear',
    priceRange: '₹20,000 - ₹1,50,000',
    contact: 'contact@hisattire.com',
    whatsapp: '919696969694',
    instagram: 'hisattire.tvm',
    bookedDays: [],
    rating: 4.7,
    reviews: 180,
    experience: '12+ years',
    about: 'A one-stop-shop for grooms in Trivandrum. We offer a curated collection of readymade and custom-tailored suits, sherwanis, and traditional Kerala attire.',
    galleryImageIds: ['fashion-tvm-1', 'gallery-fashion-2', 'gallery-fashion-5', 'gallery-fashion-7', 'gallery-fashion-1', 'gallery-fashion-3', 'gallery-fashion-4', 'gallery-fashion-6', 'gallery-fashion-8'],
    plans: [ { name: 'Custom Sherwani', price: 'Starts at ₹35,000', features: ['Bespoke sherwani','Fabric selection consultation','Custom embroidery','Delivered in 4 weeks'],},],
    reviewsData: [ { name: 'Vijay', rating: 5, review: 'Great collection and excellent tailoring. Got my reception suit and engagement kurta from here.', avatarId: 'avatar-5' },],
  },
  // Base Jewellery
  {
    name: 'Golden Treasures',
    service: 'Gold & Diamonds',
    categorySlug: 'jewellery',
    priceRange: 'As per market rate',
    contact: 'sales@goldentreasures.com',
    whatsapp: '919595959595',
    instagram: 'goldentreasures',
    bookedDays: [],
    rating: 4.8,
    reviews: 350,
    experience: '25+ years',
    about: 'Crafting timeless pieces of art in gold and diamonds. We specialize in traditional Kerala wedding jewellery as well as modern diamond collections. All our jewellery is BIS hallmarked and IGI certified, ensuring purity and trust. We also offer custom design services to create your dream wedding set.',
    galleryImageIds: ['category-gold-diamonds', 'gallery-jewel-1', 'gallery-jewel-2', 'gallery-jewel-3', 'gallery-jewel-4', 'gallery-jewel-5', 'gallery-jewel-6', 'gallery-jewel-7', 'gallery-jewel-8'],
    plans: [ { name: 'Traditional Gold Set', price: 'Based on weight + making charges', features: ['Includes Manga Mala, Kasu Mala, etc.','916 Purity Gold','Intricate craftsmanship','Lifetime maintenance'],},{ name: 'Modern Diamond Set', price: 'Starts at ₹2,00,000', features: ['VVS-EF quality diamonds','Certified by IGI','Contemporary designs','Matching earrings, necklace, and bracelet'],},],
    reviewsData: [ { name: 'The Menon Family', rating: 5, review: 'We have been customers for years. Their designs and quality are unmatched. Purchased my daughter\'s entire wedding set from here.', avatarId: 'avatar-4' },],
  },
  {
    name: 'Diya Diamonds',
    service: 'Gold & Diamonds',
    categorySlug: 'jewellery',
    priceRange: 'As per market rate',
    contact: 'sales@diyadiamonds.com',
    whatsapp: '919595959594',
    instagram: 'diyadiamonds',
    bookedDays: [],
    rating: 4.9,
    reviews: 200,
    experience: '15+ years',
    about: 'Diya Diamonds is a trusted name for exquisite diamond jewellery in Kochi. We focus on modern designs and certified stones, perfect for the contemporary bride.',
    galleryImageIds: ['jewel-kochi-1', 'gallery-jewel-1', 'gallery-jewel-2', 'gallery-jewel-3', 'gallery-jewel-4', 'gallery-jewel-5', 'gallery-jewel-6', 'gallery-jewel-7', 'gallery-jewel-8'],
    plans: [ { name: 'Solitaire Engagement Rings', price: 'Starts at ₹75,000', features: ['GIA certified diamonds','Choice of cut and setting','Custom design options','Lifetime buyback guarantee'],},],
    reviewsData: [ { name: 'Rohan', rating: 5, review: 'Bought my wife\'s engagement ring from Diya. The service was excellent, and the ring is stunning.', avatarId: 'avatar-6' },],
  },
  // Base Rental Jewellery
  {
    name: 'Sparkle Rentals',
    service: 'Rental Jewellery',
    categorySlug: 'rental-jewellery',
    priceRange: '₹5,000 - ₹30,000',
    contact: 'rent@sparkle.com',
    whatsapp: '919494949494',
    instagram: 'sparklerentals',
    bookedDays: [],
    rating: 4.6,
    reviews: 90,
    experience: '5+ years',
    about: 'Look like a queen without spending a fortune. We provide a vast collection of stunning bridal jewellery for rent, from antique temple sets to sparkling diamond replicas. All our pieces are hygienically cleaned and polished before every use.',
    galleryImageIds: ['category-rental-jewellery', 'gallery-rental-jewel-1', 'gallery-rental-jewel-2', 'gallery-rental-jewel-3', 'gallery-rental-jewel-4', 'gallery-rental-jewel-5', 'gallery-rental-jewel-6'],
    plans: [ { name: 'Temple Jewellery Set', price: '₹8,000 for 3 days', features: ['Full bridal set','Includes necklaces, earrings, bangles','Security deposit required','Doorstep delivery available'],},{ name: 'Diamond Replica Set', price: '₹12,000 for 3 days', features: ['American Diamond set','Necklace, earrings, bracelet','Security deposit required','Perfect for receptions'],},],
    reviewsData: [ { name: 'Neethu', rating: 5, review: 'The jewellery was stunning and looked so real! It was the perfect solution for my wedding. Great service.', avatarId: 'avatar-5' },],
  },
  {
    name: 'The Queen\'s Collection',
    service: 'Rental Jewellery',
    categorySlug: 'rental-jewellery',
    priceRange: '₹7,000 - ₹40,000',
    contact: 'contact@queenscollection.com',
    whatsapp: '919494949493',
    instagram: 'thequeenscollection_rent',
    bookedDays: [],
    rating: 4.7,
    reviews: 75,
    experience: '6+ years',
    about: 'The Queen\'s Collection in Kozhikode offers premium and designer-inspired bridal jewellery for rent. Our collection is curated for the modern bride who loves to make a statement.',
    galleryImageIds: ['jewel-rent-clt-1', 'gallery-rental-jewel-1', 'gallery-rental-jewel-2', 'gallery-rental-jewel-3', 'gallery-rental-jewel-4', 'gallery-rental-jewel-5', 'gallery-rental-jewel-6'],
    plans: [ { name: 'Kundan & Polki Set', price: '₹15,000 for 3 days', features: ['Heavy choker, long chain, earrings, matha patti','High-quality replica','Security deposit required'],},],
    reviewsData: [ { name: 'Shahina', rating: 5, review: 'The Kundan set I rented was gorgeous and looked so expensive. Everyone complimented it!', avatarId: 'avatar-1' },],
  },
  // Base Rental Bridal
  {
    name: 'The Bridal Closet',
    service: 'Rental Bridal Wear',
    categorySlug: 'rental-bridal-wear',
    priceRange: '₹8,000 - ₹40,000',
    contact: 'hello@bridalcloset.rent',
    whatsapp: '919393939393',
    instagram: 'thebridalcloset_rent',
    bookedDays: [],
    rating: 4.7,
    reviews: 65,
    experience: '4+ years',
    about: 'Wear a designer lehenga or a premium Kanjeevaram for a fraction of the price. The Bridal Closet offers a curated collection of bridal wear for rent. All outfits are dry-cleaned and altered to your size for the perfect fit.',
    galleryImageIds: ['category-rental-dress', 'gallery-rental-dress-1', 'gallery-rental-dress-2', 'gallery-rental-dress-3', 'gallery-rental-dress-4', 'gallery-rental-dress-5', 'gallery-rental-dress-6'],
    plans: [ { name: 'Designer Lehenga Rental', price: '₹15,000 for 4 days', features: ['Choose from top designers','Includes blouse and dupatta','Alterations included','Security deposit applies'],},{ name: 'Kanjeevaram Saree Rental', price: '₹10,000 for 4 days', features: ['Premium silk sarees','Includes ready-made blouse','Alterations included','Security deposit applies'],},],
    reviewsData: [ { name: 'Anju', rating: 5, review: 'Renting my wedding lehenga was a great decision. I got to wear an amazing designer piece without the huge cost. The process was smooth.', avatarId: 'avatar-6' },],
  },
  {
    name: 'Flyrobe Kerala',
    service: 'Rental Bridal Wear',
    categorySlug: 'rental-bridal-wear',
    priceRange: '₹5,000 - ₹35,000',
    contact: 'kerala@flyrobe.com',
    whatsapp: '919393939392',
    instagram: 'flyrobekerala',
    bookedDays: [],
    rating: 4.6,
    reviews: 110,
    experience: '5+ years',
    about: 'India\'s largest fashion rental service, now in Kerala. We offer a huge collection of designer wear for brides, grooms, and guests. Get the latest trends delivered to your doorstep.',
    galleryImageIds: ['fashion-rent-kochi-1', 'gallery-rental-dress-1', 'gallery-rental-dress-2', 'gallery-rental-dress-3', 'gallery-rental-dress-4', 'gallery-rental-dress-5', 'gallery-rental-dress-6'],
    plans: [ { name: 'Sabyasachi Lehenga Rental', price: '₹25,000 for 4 days', features: ['Authentic Sabyasachi lehenga','Custom fit service','Security deposit required','Pan-Kerala delivery'],},],
    reviewsData: [ { name: 'Pooja', rating: 5, review: 'I never thought I could afford to wear a Sabyasachi on my wedding day. Flyrobe made it possible! I felt like a celebrity.', avatarId: 'avatar-2' },],
  },
  // Base Rental Groom
  {
    name: 'Dapper Gents Rentals',
    service: 'Rental Groom Wear',
    categorySlug: 'rental-groom-wear',
    priceRange: '₹5,000 - ₹20,000',
    contact: 'support@dapperents.com',
    whatsapp: '919393939394',
    instagram: 'dappergents_rentals',
    bookedDays: [],
    rating: 4.6,
    reviews: 55,
    experience: '3+ years',
    about: 'Look sharp on your wedding day with our premium collection of groom wear for rent. From classic tuxedos to royal sherwanis, we have the perfect outfit for every function. All our suits and traditional wear are from top brands and maintained in pristine condition.',
    galleryImageIds: ['gallery-fashion-5', 'gallery-fashion-2', 'gallery-fashion-7', 'gallery-rental-dress-1', 'gallery-rental-dress-2', 'gallery-rental-dress-3', 'gallery-rental-dress-4', 'gallery-rental-dress-5', 'gallery-rental-dress-6'],
    plans: [ { name: 'Classic Tuxedo Rental', price: '₹8,000 for 3 days', features: ['Includes jacket, trousers, shirt, and bowtie','Standard alterations included','Multiple brands available','Security deposit required'],},{ name: 'Designer Sherwani Rental', price: '₹12,000 for 3 days', features: ['Choose from a range of designer sherwanis','Includes matching stole and churidar','Dry-cleaned and ready to wear','Security deposit required'],},],
    reviewsData: [ { name: 'Krish', rating: 5, review: 'The tuxedo was a perfect fit and looked brand new. Renting was so easy and affordable. Highly recommend Dapper Gents!', avatarId: 'avatar-1' },],
  },
  {
    name: 'The Suit Project',
    service: 'Rental Groom Wear',
    categorySlug: 'rental-groom-wear',
    priceRange: '₹6,000 - ₹25,000',
    contact: 'contact@suitproject.com',
    whatsapp: '919393939391',
    instagram: 'thesuitproject',
    bookedDays: [],
    rating: 4.8,
    reviews: 80,
    experience: '5+ years',
    about: 'The Suit Project offers a premium rental service for high-end suits and tuxedos in Kochi. Perfect for receptions and cocktail parties. We carry international brands and offer expert fitting services.',
    galleryImageIds: ['fashion-rent-kochi-2', 'gallery-fashion-5', 'gallery-fashion-2', 'gallery-fashion-7', 'gallery-rental-dress-1', 'gallery-rental-dress-2', 'gallery-rental-dress-3', 'gallery-rental-dress-4', 'gallery-rental-dress-5', 'gallery-rental-dress-6'],
    plans: [ { name: 'Designer Tuxedo Rental', price: '₹10,000 for 3 days', features: ['Brands like Armani, Hugo Boss','Includes all accessories','Expert tailoring for perfect fit','Security deposit required'],},],
    reviewsData: [ { name: 'Alex', rating: 5, review: 'Felt like a million bucks in the Armani tux I rented. The service and fit were impeccable.', avatarId: 'avatar-3' },],
  },
  // Base Cakes
  {
    name: 'Cakewalk Creations',
    service: 'Wedding Cakes',
    categorySlug: 'cakes',
    priceRange: '₹5,000 - ₹50,000',
    contact: 'orders@cakewalk.com',
    whatsapp: '919292929292',
    instagram: 'cakewalkcreations',
    bookedDays: [],
    rating: 4.9,
    reviews: 180,
    experience: '8+ years',
    about: 'Your dream wedding cake, brought to life. We specialize in creating bespoke wedding cakes that are as delicious as they are beautiful. From elegant multi-tiered designs to modern dessert tables, we use only the finest ingredients to create a sweet centerpiece for your celebration.',
    galleryImageIds: ['category-cakes', 'gallery-cake-1', 'gallery-cake-2', 'gallery-cake-3', 'gallery-cake-4', 'gallery-cake-5', 'gallery-cake-6', 'gallery-cake-7', 'gallery-cake-8'],
    plans: [ { name: 'Classic Tiered Cake', price: 'Starts at ₹8,000 (3kg)', features: ['Choose your flavor','Custom design and colors','Fresh flower decoration','Delivery and setup'],},{ name: 'Dessert Table', price: 'Starts at ₹20,000', features: ['Includes a small cake','Assortment of cupcakes, macarons, etc.','Themed to match your wedding','Setup and styling included'],},],
    reviewsData: [ { name: 'Sonia & Raj', rating: 5, review: 'The cake was absolutely divine! It was the most beautiful and tasty wedding cake I have ever had.', avatarId: 'avatar-7' },],
  },
  {
    name: 'The Cake Studio',
    service: 'Wedding Cakes',
    categorySlug: 'cakes',
    priceRange: '₹6,000 - ₹60,000',
    contact: 'orders@thecakestudio.com',
    whatsapp: '919292929291',
    instagram: 'thecakestudiokochi',
    bookedDays: [],
    rating: 4.8,
    reviews: 150,
    experience: '7+ years',
    about: 'The Cake Studio in Kochi is famous for its artistic and modern wedding cakes. We love experimenting with new flavors and designs to create a unique masterpiece for you.',
    galleryImageIds: ['cake-kochi-1', 'gallery-cake-1', 'gallery-cake-2', 'gallery-cake-3', 'gallery-cake-4', 'gallery-cake-5', 'gallery-cake-6', 'gallery-cake-7', 'gallery-cake-8'],
    plans: [ { name: 'Modern Geometric Cake', price: 'Starts at ₹12,000 (3kg)', features: ['Contemporary design','Edible gold leaf details','Premium flavors like Belgian Chocolate Truffle','Delivery and setup'],},],
    reviewsData: [ { name: 'Ria', rating: 5, review: 'The cake was a work of art! Too beautiful to eat, but so delicious. The Cake Studio is the best in Kochi.', avatarId: 'avatar-1' },],
  },
  // Base Cards
  {
    name: 'The Invite Co.',
    service: 'Wedding Cards',
    categorySlug: 'cards',
    priceRange: '₹100 - ₹1,000 per card',
    contact: 'invites@theinvite.co',
    whatsapp: '919191919191',
    instagram: 'theinviteco',
    bookedDays: [],
    rating: 4.7,
    reviews: 110,
    experience: '10+ years',
    about: 'First impressions matter. We design and print exquisite wedding invitations that set the perfect tone for your celebration. Choose from our wide range of designs or work with our designers to create a custom invitation that tells your story.',
    galleryImageIds: ['category-cards', 'gallery-card-1', 'gallery-card-2', 'gallery-card-3', 'gallery-card-4', 'gallery-card-5', 'gallery-card-6'],
    plans: [ { name: 'Luxury Boxed Invites', price: '₹450 per invite', features: ['Hard-cover box','Includes multiple inserts for events','Foil and embossed printing','Minimum order 100 pcs'],},{ name: 'Elegant Digital Invites', price: '₹10,000 for a package', features: ['Animated video invite','Image invites for WhatsApp','Custom Google Maps link','Unlimited sharing'],},],
    reviewsData: [ { name: 'Rahul\'s Father', rating: 5, review: 'The invitation cards were very elegant and of high quality. We received many compliments from our guests.', avatarId: 'avatar-1' },],
  },
  {
    name: 'Paperless Weddings',
    service: 'Wedding Cards',
    categorySlug: 'cards',
    priceRange: '₹5,000 - ₹20,000',
    contact: 'hello@paperless.com',
    whatsapp: '919191919190',
    instagram: 'paperlessweddings',
    bookedDays: [],
    rating: 4.9,
    reviews: 80,
    experience: '6+ years',
    about: 'Go green with our beautiful and interactive digital wedding invitations. We create stunning wedding websites, video invites, and e-cards that are easy to share and manage.',
    galleryImageIds: ['card-kochi-1', 'gallery-card-1', 'gallery-card-2', 'gallery-card-3', 'gallery-card-4', 'gallery-card-5', 'gallery-card-6'],
    plans: [ { name: 'Wedding Website & Invite', price: '₹15,000', features: ['Personalized wedding website with gallery, story, event details','Matching video invite','Online RSVP management','1 year hosting'],},],
    reviewsData: [ { name: 'Nina & Sid', rating: 5, review: 'The wedding website was so convenient for our guests, especially those from abroad. The design was beautiful!', avatarId: 'avatar-2' },],
  },
  // Base Cars
  {
    name: 'Royal Rides',
    service: 'Rental Cars',
    categorySlug: 'cars',
    priceRange: '₹10,000 - ₹40,000 per day',
    contact: 'booking@royalrides.com',
    whatsapp: '919090909090',
    instagram: 'royalrideskerala',
    bookedDays: [],
    rating: 4.8,
    reviews: 50,
    experience: '6+ years',
    about: 'Arrive in style on your special day. We offer a fleet of luxury and vintage cars for weddings, including Rolls Royce, Mercedes Benz, and classic Ambassadors. All cars come with a professional, uniformed chauffeur.',
    galleryImageIds: ['category-cars', 'gallery-car-1', 'gallery-car-2', 'gallery-car-3', 'gallery-car-4', 'gallery-car-5'],
    plans: [ { name: 'Vintage Classic', price: '₹18,000 for 8 hours', features: ['Choose from our vintage collection','Includes chauffeur and fuel','Floral decoration for the car','80km limit'],},{ name: 'Modern Luxury', price: '₹25,000 for 8 hours', features: ['Mercedes S-Class or similar','Includes chauffeur and fuel','Minimalist decoration','80km limit'],},],
    reviewsData: [ { name: 'John P.', rating: 5, review: 'The vintage car was a showstopper at our wedding. Excellent service from Royal Rides.', avatarId: 'avatar-2' },],
  },
  {
    name: 'Kochi Luxury Cars',
    service: 'Rental Cars',
    categorySlug: 'cars',
    priceRange: '₹12,000 - ₹50,000 per day',
    contact: 'booking@kochiluxury.com',
    whatsapp: '919090909089',
    instagram: 'kochiluxurycars',
    bookedDays: [],
    rating: 4.9,
    reviews: 65,
    experience: '8+ years',
    about: 'Kochi\'s premier luxury car rental service for weddings. We have the latest models from brands like BMW, Audi, and Jaguar. All our cars are meticulously maintained.',
    galleryImageIds: ['car-kochi-1', 'gallery-car-1', 'gallery-car-2', 'gallery-car-3', 'gallery-car-4', 'gallery-car-5'],
    plans: [ { name: 'BMW 5 Series', price: '₹20,000 for 8 hours', features: ['Latest model','Chauffeur included','Complimentary decoration','100km limit'],},],
    reviewsData: [ { name: 'Varun', rating: 5, review: 'Rented a BMW for my wedding day. The car was spotless and the chauffeur was very professional. Made my entry grand!', avatarId: 'avatar-3' },],
  },
  // Base Entertainment
  {
    name: 'RhythmScapes',
    service: 'Entertainment',
    categorySlug: 'entertainment',
    priceRange: '₹40,000 - ₹1,50,000',
    contact: 'gigs@rhythmscapes.com',
    whatsapp: '918989898989',
    instagram: 'rhythmscapesband',
    bookedDays: [],
    rating: 4.9,
    reviews: 88,
    experience: '9+ years',
    about: 'We bring the energy to your wedding! From soulful live bands for your reception to high-energy DJs for the after-party, we provide complete entertainment solutions. We also arrange traditional art forms like Kathakali and Mohiniyattam for a cultural touch.',
    galleryImageIds: ['category-entertainment', 'gallery-entertainment-1', 'gallery-entertainment-2', 'gallery-entertainment-3', 'gallery-entertainment-4', 'gallery-entertainment-5'],
    plans: [ { name: 'Live Fusion Band', price: '₹75,000 for 2 hours', features: ['5-piece band (Vocals, Guitar, Keys, Bass, Drums)','Plays mix of English, Hindi, and Malayalam songs','Includes sound system','Professional sound engineer'],},{ name: 'DJ & Dance Floor', price: '₹50,000 for 3 hours', features: ['Professional DJ playing your choice of music','High-quality sound system','LED dance floor and party lights','MC services on request'],},],
    reviewsData: [ { name: 'Team Alpha', rating: 5, review: 'RhythmScapes was the life of our sangeet party! The band was incredible, and the DJ kept everyone on the dance floor all night.', avatarId: 'avatar-3' },],
  },
  {
    name: 'Cochin Strings',
    service: 'Entertainment',
    categorySlug: 'entertainment',
    priceRange: '₹30,000 - ₹1,00,000',
    contact: 'cochinstrings@email.com',
    whatsapp: '918989898988',
    instagram: 'cochinstrings',
    bookedDays: [],
    rating: 4.8,
    reviews: 70,
    experience: '10+ years',
    about: 'Add a touch of class to your event with Cochin Strings, a professional string quartet. We perform classical, contemporary, and film music, perfect for ceremonies and cocktail hours.',
    galleryImageIds: ['entertainment-kochi-1', 'gallery-entertainment-1', 'gallery-entertainment-2', 'gallery-entertainment-3', 'gallery-entertainment-4', 'gallery-entertainment-5'],
    plans: [ { name: 'String Quartet for Ceremony', price: '₹40,000 for 90 minutes', features: ['4 professional musicians (2 Violins, Viola, Cello)','Custom song requests for bridal entry','Adds an elegant atmosphere'],},],
    reviewsData: [ { name: 'Dr. Elizabeth', rating: 5, review: 'Cochin Strings played at our church ceremony. It was absolutely beautiful and made the moment so much more special.', avatarId: 'avatar-4' },],
  },
  // Base Henna
  {
    name: 'Henna Hues by Fathima',
    service: 'Mehndi / Henna',
    categorySlug: 'henna',
    priceRange: '₹5,000 - ₹25,000',
    contact: 'fathima.henna@gmail.com',
    whatsapp: '918888888888',
    instagram: 'hennahues_fathima',
    bookedDays: [],
    rating: 4.9,
    reviews: 250,
    experience: '10+ years',
    about: 'Intricate and beautiful mehndi designs for the bride and her family. Fathima specializes in both traditional and modern Arabic designs, using 100% natural and organic henna paste for a deep, rich stain. She is known for her speed, precision, and unique designs.',
    galleryImageIds: ['category-henna', 'gallery-henna-1', 'gallery-henna-2', 'gallery-henna-3', 'gallery-henna-4', 'gallery-henna-5', 'gallery-henna-6'],
    plans: [ { name: 'Bridal Henna', price: 'Starts at ₹8,000', features: ['Intricate designs for both hands (up to elbows)','Designs for feet','Includes bride\'s and groom\'s initials','Uses organic henna paste'],},{ name: 'Family & Guests Package', price: '₹15,000 onwards', features: ['Bridal henna included','Henna for up to 15 guests (simple designs)','Ideal for a Mehndi party','Additional artists available'],},],
    reviewsData: [ { name: 'Aisha', rating: 5, review: 'Fathima is an amazing artist! My bridal mehndi was so beautiful and the color was so dark. Everyone loved it.', avatarId: 'avatar-4' },],
  },
  {
    name: 'Kochi Mehndi Arts',
    service: 'Mehndi / Henna',
    categorySlug: 'henna',
    priceRange: '₹6,000 - ₹30,000',
    contact: 'kochimehndi@arts.com',
    whatsapp: '918888888887',
    instagram: 'kochimehndiarts',
    bookedDays: [],
    rating: 4.8,
    reviews: 180,
    experience: '8+ years',
    about: 'A team of talented mehndi artists in Kochi catering to all your bridal needs. We are known for our portrait and personalized story-telling mehndi designs.',
    galleryImageIds: ['henna-kochi-1', 'gallery-henna-1', 'gallery-henna-2', 'gallery-henna-3', 'gallery-henna-4', 'gallery-henna-5', 'gallery-henna-6'],
    plans: [ { name: 'Portrait Henna', price: 'Starts at ₹15,000', features: ['Detailed portraits of the bride and groom','Telling your love story through henna','Organic henna for best results'],},],
    reviewsData: [ { name: 'Smrithi', rating: 5, review: 'I got my love story done on my hands! The artists were so talented and patient. It was the most unique mehndi ever.', avatarId: 'avatar-5' },],
  },
  // Base Honeymoon
  {
    name: 'Exotic Escapes',
    service: 'Honeymoon Packages',
    categorySlug: 'honeymoon',
    priceRange: '₹80,000 - ₹4,00,000',
    contact: 'travel@exoticescapes.com',
    whatsapp: '918787878787',
    instagram: 'exoticescapes.in',
    bookedDays: [],
    rating: 4.8,
    reviews: 150,
    experience: '10+ years',
    about: 'Crafting unforgettable honeymoon experiences tailored to you. From relaxing on a private beach in the Maldives to exploring the romantic streets of Paris, we handle all the details so you can focus on making memories. Our packages include flights, luxury accommodations, and unique experiences.',
    galleryImageIds: ['category-honeymoon', 'gallery-honeymoon-1', 'gallery-honeymoon-2', 'gallery-honeymoon-3', 'gallery-honeymoon-4', 'gallery-honeymoon-5'],
    plans: [ { name: 'Maldives Bliss', price: '₹1,50,000 per couple', features: ['5 Days, 4 Nights in a Water Villa','All-inclusive meals and drinks','Return speedboat transfers','Snorkeling and water sports'],},{ name: 'European Romance', price: '₹3,50,000 per couple', features: ['10 Days, 9 Nights (Paris, Rome, Venice)','4-star hotel stays with breakfast','All inter-city travel','Guided tours and experiences'],},],
    reviewsData: [ { name: 'Riya & Sameer', rating: 5, review: 'Our honeymoon in Bali was perfectly planned by Exotic Escapes. It was a dream trip with no stress at all. Highly recommend!', avatarId: 'avatar-5' },],
  },
  {
    name: 'Kerala Trails',
    service: 'Honeymoon Packages',
    categorySlug: 'honeymoon',
    priceRange: '₹40,000 - ₹1,50,000',
    contact: 'info@keralatrails.com',
    whatsapp: '918787878786',
    instagram: 'keralatrails',
    bookedDays: [],
    rating: 4.7,
    reviews: 200,
    experience: '15+ years',
    about: 'Discover the magic of God\'s Own Country for your honeymoon. We specialize in creating romantic getaways within Kerala, from the misty hills of Munnar to the tranquil backwaters of Alleppey.',
    galleryImageIds: ['honeymoon-kerala-1', 'gallery-honeymoon-1', 'gallery-honeymoon-2', 'gallery-honeymoon-3', 'gallery-honeymoon-4', 'gallery-honeymoon-5'],
    plans: [ { name: 'Munnar & Thekkady Magic', price: '₹60,000 per couple', features: ['6 Days, 5 Nights','Stays in luxury resorts','Private cab for sightseeing','Boating in Periyar Lake, Tea plantation visit'],},],
    reviewsData: [ { name: 'Prakash', rating: 5, review: 'A beautifully organized trip. We didn\'t have to worry about a thing. Kerala is truly a paradise.', avatarId: 'avatar-6' },],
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

const imageIds: Record<string, string[]> = {
    photographers: ['vendor-photographer-1', 'vendor-photographer-2', 'vendor-photographer-3', 'category-photographers'],
    catering: ['vendor-caterer-1', 'vendor-caterer-2', 'category-catering', 'popular-catering-service'],
    venues: ['vendor-venue-1', 'vendor-venue-2', 'category-venues', 'popular-venues'],
    makeup: ['vendor-makeup-1', 'vendor-makeup-2', 'category-makeup', 'popular-bridal-makeup'],
    planners: ['category-planners', 'planner-kochi-1'],
    decorators: ['category-decor', 'decor-kochi-1'],
    'bridal-wear': ['category-bridal-wear', 'fashion-kochi-1'],
    'groom-wear': ['popular-groom-wear', 'fashion-tvm-1'],
    jewellery: ['category-gold-diamonds', 'jewel-kochi-1'],
    'rental-jewellery': ['category-rental-jewellery', 'jewel-rent-clt-1'],
    'rental-bridal-wear': ['category-rental-dress', 'fashion-rent-kochi-1'],
    'rental-groom-wear': ['gallery-fashion-5', 'fashion-rent-kochi-2'],
    cakes: ['category-cakes', 'cake-kochi-1'],
    cards: ['category-cards', 'card-kochi-1'],
    cars: ['category-cars', 'car-kochi-1'],
    entertainment: ['category-entertainment', 'entertainment-kochi-1'],
    henna: ['category-henna', 'henna-kochi-1'],
    honeymoon: ['category-honeymoon', 'honeymoon-kerala-1'],
};


export const vendors: Vendor[] = [];
let vendorIdCounter = 1;

baseVendors.forEach((baseVendor, index) => {
    const categoryImages = imageIds[baseVendor.categorySlug] || ['hero-hindu-wedding'];
    
    // Create a vendor for each city
    keralaCities.forEach((city, cityIndex) => {
        vendors.push({
            ...baseVendor,
            id: `vendor-${baseVendor.categorySlug}-${vendorIdCounter++}`,
            location: city,
            imageId: categoryImages[(cityIndex % categoryImages.length)],
        });
    });

    // Create a second vendor for each city
    keralaCities.forEach((city, cityIndex) => {
        // Use the second base vendor of the category if it exists
        const secondBaseVendor = baseVendors[index + 1] && baseVendors[index + 1].categorySlug === baseVendor.categorySlug 
            ? baseVendors[index + 1]
            : baseVendor;

        vendors.push({
            ...secondBaseVendor,
            id: `vendor-${secondBaseVendor.categorySlug}-${vendorIdCounter++}`,
            name: `${secondBaseVendor.name} (${city})`,
            location: city,
            imageId: categoryImages[((cityIndex + 1) % categoryImages.length)],
        });
    });
});


// Add "All Kerala" vendors to ensure coverage
baseVendors.forEach((baseVendor, index) => {
    const categoryImages = imageIds[baseVendor.categorySlug] || ['hero-hindu-wedding'];
    vendors.push({
        ...baseVendor,
        id: `vendor-${baseVendor.categorySlug}-${vendorIdCounter++}`,
        location: 'All Kerala',
        imageId: categoryImages[0],
        name: `${baseVendor.name} (All Kerala)`
    });

    const secondBaseVendor = baseVendors[index + 1] && baseVendors[index + 1].categorySlug === baseVendor.categorySlug 
        ? baseVendors[index + 1]
        : null;

    if (secondBaseVendor) {
         vendors.push({
            ...secondBaseVendor,
            id: `vendor-${secondBaseVendor.categorySlug}-${vendorIdCounter++}`,
            location: 'All Kerala',
            imageId: categoryImages[1] || categoryImages[0],
            name: `${secondBaseVendor.name} (All Kerala)`
        });
    }
});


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
