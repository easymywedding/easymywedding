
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
