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
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

// Product with relations
export interface ProductWithDetails extends Product {
  categories: Category | null;
  product_variants: ProductVariant[];
}

// User Types
export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: 'admin' | 'user';
  created_at: string;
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

// Order Types
export interface Order {
  id: string;
  user_id: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  total_amount: number;
  shipping_address: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_variant_id: string;
  quantity: number;
  price: number;
  created_at: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Request Types
export interface CreateProductRequest {
  name: string;
  description?: string;
  base_price: number;
  category_id?: string;
  is_active?: boolean;
  is_bestseller?: boolean;
}

export interface CreateVariantRequest {
  product_id: string;
  name: string;
  weight: string;
  price: number;
  mrp?: number;
  sku?: string;
  stock_quantity: number;
  is_active?: boolean;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
}
