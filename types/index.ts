export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  phone?: string;
  address?: string;
  bio?: string;
  preferences: UserPreferences;
  role: 'user' | 'admin';
  isActive?: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt?: Date;
}

export interface UserPreferences {
  favoriteCategories: string[];
  size: string;
  style: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'electronics' | 'clothing' | 'shoes' | 'accessories' | 'home' | 'sports' | 'beauty' | 'books';
  subcategory?: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  sizes?: string[];
  colors?: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Keep Shoe interface for backward compatibility
export interface Shoe extends Product {
  category: 'shoes';
  sizes: string[];
  colors: string[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  productId: string;
  rating: number;
  comment: string;
  images?: string[];
  createdAt: Date;
  helpful: number;
}

export interface CartItem {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  size?: string;
  color?: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
  trackingNumber?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
}

