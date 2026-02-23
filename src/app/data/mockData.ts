// Mock data for the food waste reduction platform

export interface FoodDeal {
  id: string;
  businessId: string;
  businessName: string;
  businessType: 'restaurant' | 'bakery' | 'grocery' | 'cafe' | 'other';
  title: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  quantity: number;
  available: number;
  category: string;
  image: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  distance: number; // in km
  rating: number;
  reviewCount: number;
  verified: boolean;
  status: 'available' | 'limited' | 'sold-out';
  address: string;
  coordinates: { lat: number; lng: number };
}

export interface Business {
  id: string;
  name: string;
  type: string;
  email: string;
  phone: string;
  address: string;
  image: string;
  verified: boolean;
  rating: number;
  totalListings: number;
  totalSales: number;
  wasteReduced: number; // in kg
  joinedDate: string;
}

export interface Order {
  id: string;
  userId: string;
  dealId: string;
  businessId: string;
  businessName: string;
  itemName: string;
  quantity: number;
  price: number;
  pickupTime: string;
  status: 'pending' | 'confirmed' | 'ready' | 'completed' | 'cancelled';
  orderDate: string;
  image: string;
  paymentMethod: 'online' | 'at-pickup';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  totalOrders: number;
  moneySaved: number;
  wasteReduced: number; // in kg
  favoriteDeals: string[];
  joinedDate: string;
}

// Mock food deals data
export const mockDeals: FoodDeal[] = [
  {
    id: '1',
    businessId: 'b1',
    businessName: 'Green Bistro',
    businessType: 'restaurant',
    title: 'Mixed Vegetable Salad Bowl',
    description: 'Fresh organic vegetables with house dressing. Perfect for a healthy lunch!',
    originalPrice: 12.99,
    discountedPrice: 4.99,
    discountPercent: 62,
    quantity: 5,
    available: 3,
    category: 'Salad',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    pickupTimeStart: '17:00',
    pickupTimeEnd: '19:00',
    distance: 0.8,
    rating: 4.8,
    reviewCount: 124,
    verified: true,
    status: 'available',
    address: '123 Green St, Downtown',
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: '2',
    businessId: 'b2',
    businessName: 'Artisan Bakery',
    businessType: 'bakery',
    title: 'Assorted Fresh Pastries',
    description: 'Selection of croissants, muffins, and danishes from today\'s batch',
    originalPrice: 18.50,
    discountedPrice: 6.99,
    discountPercent: 62,
    quantity: 4,
    available: 1,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80',
    pickupTimeStart: '18:30',
    pickupTimeEnd: '20:00',
    distance: 1.2,
    rating: 4.9,
    reviewCount: 203,
    verified: true,
    status: 'limited',
    address: '456 Baker Ave, Midtown',
    coordinates: { lat: 40.7589, lng: -73.9851 }
  },
  {
    id: '3',
    businessId: 'b3',
    businessName: 'FreshMart Grocery',
    businessType: 'grocery',
    title: 'Organic Fruit & Veggie Box',
    description: 'Slightly imperfect but delicious organic produce',
    originalPrice: 25.00,
    discountedPrice: 9.99,
    discountPercent: 60,
    quantity: 8,
    available: 6,
    category: 'Produce',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80',
    pickupTimeStart: '16:00',
    pickupTimeEnd: '21:00',
    distance: 2.1,
    rating: 4.6,
    reviewCount: 89,
    verified: true,
    status: 'available',
    address: '789 Market Rd, Uptown',
    coordinates: { lat: 40.7829, lng: -73.9654 }
  },
  {
    id: '4',
    businessId: 'b4',
    businessName: 'Sunrise Cafe',
    businessType: 'cafe',
    title: 'Breakfast Sandwich & Coffee',
    description: 'Egg sandwich with your choice of coffee',
    originalPrice: 10.50,
    discountedPrice: 4.50,
    discountPercent: 57,
    quantity: 3,
    available: 3,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80',
    pickupTimeStart: '14:00',
    pickupTimeEnd: '15:30',
    distance: 0.5,
    rating: 4.7,
    reviewCount: 156,
    verified: true,
    status: 'available',
    address: '234 Sunrise Blvd, Downtown',
    coordinates: { lat: 40.7380, lng: -74.0020 }
  },
  {
    id: '5',
    businessId: 'b5',
    businessName: 'Pizza Paradise',
    businessType: 'restaurant',
    title: 'Large Pizza Surprise',
    description: 'Chef\'s choice pizza with premium toppings',
    originalPrice: 22.00,
    discountedPrice: 8.99,
    discountPercent: 59,
    quantity: 2,
    available: 0,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    pickupTimeStart: '20:00',
    pickupTimeEnd: '21:30',
    distance: 1.5,
    rating: 4.5,
    reviewCount: 178,
    verified: false,
    status: 'sold-out',
    address: '567 Pizza Lane, Westside',
    coordinates: { lat: 40.7489, lng: -73.9680 }
  },
  {
    id: '6',
    businessId: 'b6',
    businessName: 'Sushi Express',
    businessType: 'restaurant',
    title: 'Mixed Sushi Platter',
    description: 'Assorted fresh sushi rolls and nigiri',
    originalPrice: 28.00,
    discountedPrice: 10.99,
    discountPercent: 61,
    quantity: 4,
    available: 4,
    category: 'Sushi',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80',
    pickupTimeStart: '19:00',
    pickupTimeEnd: '20:30',
    distance: 1.8,
    rating: 4.9,
    reviewCount: 245,
    verified: true,
    status: 'available',
    address: '890 Sushi St, Eastside',
    coordinates: { lat: 40.7282, lng: -73.9942 }
  },
  {
    id: '7',
    businessId: 'b7',
    businessName: 'Healthy Haven',
    businessType: 'restaurant',
    title: 'Smoothie Bowl & Juice',
    description: 'Acai bowl topped with fresh fruits and granola, plus green juice',
    originalPrice: 15.50,
    discountedPrice: 5.99,
    discountPercent: 61,
    quantity: 6,
    available: 5,
    category: 'Healthy',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&q=80',
    pickupTimeStart: '15:00',
    pickupTimeEnd: '17:00',
    distance: 1.1,
    rating: 4.8,
    reviewCount: 132,
    verified: true,
    status: 'available',
    address: '321 Health Ave, Downtown',
    coordinates: { lat: 40.7505, lng: -73.9934 }
  },
  {
    id: '8',
    businessId: 'b8',
    businessName: 'Sweet Treats',
    businessType: 'bakery',
    title: 'Gourmet Cupcake Box',
    description: 'Box of 6 assorted gourmet cupcakes',
    originalPrice: 20.00,
    discountedPrice: 7.99,
    discountPercent: 60,
    quantity: 3,
    available: 2,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800&q=80',
    pickupTimeStart: '17:30',
    pickupTimeEnd: '19:30',
    distance: 0.9,
    rating: 4.7,
    reviewCount: 98,
    verified: true,
    status: 'limited',
    address: '654 Sweet St, Midtown',
    coordinates: { lat: 40.7614, lng: -73.9776 }
  }
];

// Mock businesses
export const mockBusinesses: Business[] = [
  {
    id: 'b1',
    name: 'Green Bistro',
    type: 'Restaurant',
    email: 'contact@greenbistro.com',
    phone: '(555) 123-4567',
    address: '123 Green St, Downtown',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80',
    verified: true,
    rating: 4.8,
    totalListings: 145,
    totalSales: 1250,
    wasteReduced: 875,
    joinedDate: '2023-06-15'
  },
  {
    id: 'b2',
    name: 'Artisan Bakery',
    type: 'Bakery',
    email: 'hello@artisanbakery.com',
    phone: '(555) 234-5678',
    address: '456 Baker Ave, Midtown',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
    verified: true,
    rating: 4.9,
    totalListings: 203,
    totalSales: 1890,
    wasteReduced: 1120,
    joinedDate: '2023-04-20'
  }
];

// Mock orders
export const mockOrders: Order[] = [
  {
    id: 'o1',
    userId: 'u1',
    dealId: '1',
    businessId: 'b1',
    businessName: 'Green Bistro',
    itemName: 'Mixed Vegetable Salad Bowl',
    quantity: 1,
    price: 4.99,
    pickupTime: '17:30',
    status: 'confirmed',
    orderDate: '2026-02-21T10:30:00',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
    paymentMethod: 'online'
  },
  {
    id: 'o2',
    userId: 'u1',
    dealId: '4',
    businessId: 'b4',
    businessName: 'Sunrise Cafe',
    itemName: 'Breakfast Sandwich & Coffee',
    quantity: 1,
    price: 4.50,
    pickupTime: '14:30',
    status: 'ready',
    orderDate: '2026-02-21T08:15:00',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80',
    paymentMethod: 'online'
  },
  {
    id: 'o3',
    userId: 'u1',
    dealId: '2',
    businessId: 'b2',
    businessName: 'Artisan Bakery',
    itemName: 'Assorted Fresh Pastries',
    quantity: 1,
    price: 6.99,
    pickupTime: '19:00',
    status: 'completed',
    orderDate: '2026-02-20T16:45:00',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
    paymentMethod: 'at-pickup'
  }
];

// Mock user
export const mockUser: User = {
  id: 'u1',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@email.com',
  phone: '(555) 987-6543',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
  totalOrders: 47,
  moneySaved: 342.50,
  wasteReduced: 28.5,
  favoriteDeals: ['1', '2', '4', '6'],
  joinedDate: '2025-08-10'
};

// Filter options
export const categories = [
  'All',
  'Salad',
  'Bakery',
  'Produce',
  'Breakfast',
  'Pizza',
  'Sushi',
  'Healthy',
  'Dessert'
];

export const distanceOptions = [
  { label: 'Within 1 km', value: 1 },
  { label: 'Within 2 km', value: 2 },
  { label: 'Within 5 km', value: 5 },
  { label: 'Within 10 km', value: 10 }
];

export const priceRanges = [
  { label: 'Under $5', min: 0, max: 5 },
  { label: '$5 - $10', min: 5, max: 10 },
  { label: '$10 - $15', min: 10, max: 15 },
  { label: 'Over $15', min: 15, max: 999 }
];

export const timeSlots = [
  '12:00 - 14:00',
  '14:00 - 16:00',
  '16:00 - 18:00',
  '18:00 - 20:00',
  '20:00 - 22:00'
];
