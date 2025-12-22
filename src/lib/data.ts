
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

const tempVendors: Omit<Vendor, 'registrationNumber' | 'businessLogo' | 'galleryImages'>[] = [];

export const vendors: Vendor[] = [];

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
