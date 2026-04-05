// Product Types
export interface Product {
  id: string;
  name: string;
  description: string | null;
  base_price: number;
  image_url: string | null;
  is_active: boolean;
  is_bestseller: boolean;
  category_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  weight: string;
  price: number;
  mrp: number | null;
  sku: string | null;
  stock_quantity: number;
  is_active: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
}

export interface ProductWithDetails extends Product {
  categories: Category | null;
  product_variants: ProductVariant[];
}

// Cart Types
export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  variantName: string;
  weight: string;
  price: number;
  quantity: number;
  imageUrl: string | null;
}

// User Types
export interface User {
  id: string;
  email: string;
  isAdmin: boolean;
}

export interface CustomerProfile {
  id: string;
  user_id: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomerAddress {
  id: string;
  user_id: string;
  label: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

// Review Types
export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export interface Review {
  id: string;
  user_id: string;
  product_id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  status: ReviewStatus;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
  // Joined fields
  customer_profiles?: CustomerProfile;
  products?: Product;
}

// Order Types
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  user_id: string;
  order_number: string;
  status: OrderStatus;
  subtotal: number;
  shipping_cost: number;
  discount: number;
  total: number;
  shipping_address: CustomerAddress;
  payment_method: string | null;
  payment_status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  variant_id: string;
  product_name: string;
  variant_name: string;
  quantity: number;
  price: number;
  total: number;
}

// Admin Setup
export interface AdminSetup {
  id: string;
  is_completed: boolean;
  admin_email: string | null;
  setup_at: string | null;
}

// API Response
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
