

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface ChecklistCategory {
  id: string;
  title: string;
  items: ChecklistItem[];
  months?: number;
}

export interface Guest {
    id: string;
    name: string;
    category: 'Bride\'s Family' | 'Groom\'s Family' | 'Bride\'s Friend' | 'Groom\'s Friend' | 'Mutual Friend' | 'Work Colleague' | 'Neighbors' | 'Papa\'s Friend' | 'Mom\'s Friends' | 'Brother\'s Friends' | 'Sister\'s Friends';
    status: 'Pending' | 'Invited';
    side: 'Bride' | 'Groom' | 'Couple';
}

export type ReviewStatus = 'approved' | 'pending' | 'rejected';

export interface Review {
  id: string;
  userId: string;
  name: string;
  rating: number;
  review: string;
  avatarId: string;
  date: string; // ISO string
  status?: ReviewStatus;
}

export type AvailabilityStatus = 'available' | 'limited' | 'booked';

export interface VendorAvailability {
    date: string; // ISO string
    status: AvailabilityStatus;
}

export interface VendorImage {
  url: string;
  status: 'pending' | 'approved' | 'rejected';
  thumbnailUrl?: string;
  uploadDate?: any; // serverTimestamp
}

export type ListingType = 'Sponsored' | 'Premium' | 'Free';

export interface VendorPlan {
    name: string;
    price: string;
    features: string[];
    materials?: string;
    addOns?: string;
}

export interface Vendor {
  id: string;
  slug: string;
  registrationNumber?: string;
  vendorName: string;
  businessName: string;
  category: string;
  contactPerson: string;
  emailId: string;
  phoneNumber: string;
  city: string;
  servicesOffered: string[];
  priceRange: string;
  description: string;
  businessLogo: VendorImage | null;
  galleryImages: VendorImage[];
  websiteUrl: string;
  whatsapp?: string;
  instagram?: string;
  dateOfRegistration: any; // serverTimestamp
  status: 'Pending' | 'Approved' | 'Rejected' | 'Suspended';
  listingType: ListingType;
  priorityRank?: number;
  featured?: boolean;
  // Fields from old Vendor type if you need to merge
  name?: string;
  service?: string;
  categorySlug?: string;
  contact?: string;
  availability?: VendorAvailability[];
  rating?: number;
  reviews?: number;
  location?: string;
  experience?: string;
  about?: string;
  plans?: VendorPlan[];
  reviewsData?: Review[];
  promotion?: string;
  allowsMultipleBookings?: boolean;
  autoSyncGoogleCalendar?: boolean;
}

export interface VendorView {
    id?: string;
    vendorId: string;
    category: string;
    timestamp: any; // serverTimestamp
    date: string; // YYYY-MM-DD
}

export interface BlogPost {
  slug: string;
  title: string;
  author: string;
  date: string; // ISO string
  imageId: string;
  excerpt: string;
  category: string;
  content: string;
}


export interface BudgetItem {
    id: string;
    name: string;
    cost: number;
}

export interface BudgetCategory {
    id: string;
    name: string;
    items: BudgetItem[];
}

export type FavoriteStatus = 'Favorited' | 'Contacted' | 'Booking Requested' | 'Booked';

export interface FavoriteVendor {
  vendorId: string;
  status: FavoriteStatus;
}

export interface WeddingWebsiteEvent {
    title: string;
    date: string;
    time: string;
    location: string;
}

export type TemplateId = 'classic-romantic' | 'modern-minimalist' | 'vibrant-traditional' | 'elegant-beige';

export interface WeddingWebsite {
    userId: string;
    slug: string;
    title: string;
    welcomeMessage: string;
    ourStory: string;
    events?: WeddingWebsiteEvent[];
    templateId: TemplateId;
}


export interface UserProfile {
    id: string;
    email?: string;
    role?: 'Customer' | 'Vendor' | 'Admin';
    vendorId?: string;
    favoriteVendorIds?: string[];
    brideName?: string;
    groomName?: string;
    weddingDate?: string;
    phone?: string;
    guestCount?: number;
    budget?: {
        totalBudget: number;
        categories: BudgetCategory[];
    };
    city?: string;
    neededVendors?: string[];
    checklist?: ChecklistCategory[];
    guests?: Guest[];
    websiteSlug?: string;
    dateOfRegistration?: any; // serverTimestamp
}

export interface SearchableItem {
  type: 'Vendor' | 'Category' | 'Tool';
  name: string;
  category?: string;
  href: string;
  icon?: React.ElementType;
}

export interface Lead {
  id: string;
  customerId: string;
  customerName?: string; // Denormalized for easy display
  vendorId: string;
  vendorName?: string; // Denormalized for easy display
  service: string;
  message: string;
  status: 'New' | 'Contacted' | 'In-progress' | 'Converted' | 'Closed';
  createdAt: any; // serverTimestamp
  history?: {
    status: string;
    date: any;
    notes?: string;
  }[];
}

export interface BookingRequest {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone?: string;
  vendorId: string;
  vendorName: string;
  vendorCategory: string;
  eventDate: string; // ISO string
  selectedPlan: string;
  amount?: number;
  message?: string;
  status: 'pending' | 'confirmed' | 'rejected';
  createdAt: any; // serverTimestamp
  customerNotified: boolean;
  vendorNotified: boolean;
}


export interface Booking {
  bookingId: string;
  vendorId: string;
  vendorName?: string;
  customerId: string;
  customerName?: string;
  customerPhone?: string;
  serviceBooked: string;
  amount: number;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  bookingDate: any; // Can be Date or serverTimestamp
  createdAt: any; // serverTimestamp
  chatHistory?: {
    senderId: string;
    message: string;
    timestamp: any;
  }[];
}

export interface VendorExpense {
    id: string;
    itemName: string;
    category: string;
    amount: number;
    date: any; // serverTimestamp
}
