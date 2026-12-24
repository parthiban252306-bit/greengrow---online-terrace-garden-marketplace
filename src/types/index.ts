export type ProductCategory = 'Vegetables' | 'Fruits' | 'Leafy Greens' | 'Plants' | 'Seeds & Kits' | 'Organic Compost';

export type ProductUnit = 'kg' | 'gram' | 'bunch';

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface UserLocation {
  id: string;
  name: string; // e.g., "Anna Nagar, Madurai"
  city: string;
  state: string;
  pincode: string;
  lat: number;
  lng: number;
}

export interface SellerGarden {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  avatar: string;
  gardenName: string;
  gardenDescription: string;
  gardenPhotos: string[];
  city: string;
  address: string;
  pincode: string;
  lat: number;
  lng: number;
  terraceSizeSqFt: number;
  farmingType: '100% Organic Terrace' | 'Hydroponic & Soil' | 'Natural Raised Beds';
  deliveryRadiusKm: number; // Configurable between 5 KM and 30 KM
  allowsPickup: boolean;
  pickupTimings?: string;
  pickupAddress?: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  joinedYear: number;
}

export interface Product {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerCity: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number; // in INR (₹)
  unit: ProductUnit;
  unitAmount: string; // e.g. "1 kg", "500 gram", "1 bunch"
  stockQuantity: number;
  harvestDate: string; // e.g. "Harvested Today, 6:00 AM" or "Pluck-on-order"
  organicCertified: boolean;
  imageUrl: string;
  isAvailable: boolean;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  seller: SellerGarden;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  unitAmount: string;
  imageUrl: string;
}

export type OrderStatus =
  | 'Order Placed'
  | 'Seller Confirmed'
  | 'Harvesting & Packing'
  | 'Out for Delivery'
  | 'Ready for Pickup'
  | 'Delivered'
  | 'Completed'
  | 'Cancelled';

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  sellerId: string;
  sellerGardenName: string;
  items: OrderItem[];
  fulfillmentType: 'Delivery' | 'Pickup';
  deliveryAddress?: string;
  deliveryCity?: string;
  deliveryPincode?: string;
  distanceKm: number;
  deliveryFee: number;
  subtotal: number;
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: 'Cash on Delivery' | 'UPI on Delivery' | 'Online Payment' | 'Online (Demo)';
  createdAt: string;
  estimatedDeliveryTime?: string;
  pickupInstructions?: string;
}

export type UserRole = 'customer' | 'seller' | 'admin';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
  sellerGardenId?: string; // If role is seller
}
