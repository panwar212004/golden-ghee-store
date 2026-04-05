import { supabase, isSupabaseConfigured } from '../utils/supabase';
import { Product, ProductVariant, ProductWithDetails, CreateProductRequest, CreateVariantRequest } from '../types';

// Mock data for when Supabase is not configured
const mockProducts = [
  {
    id: '1',
    name: 'Classic A2 Ghee',
    description: 'Traditional Bilona method ghee from A2 cow milk. Pure, aromatic, and perfect for everyday cooking.',
    base_price: 599,
    image_url: '/hero-ghee.jpg',
    is_active: true,
    is_bestseller: true,
    category_id: '1',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: { id: '1', name: 'A2 Cow Ghee', description: 'Traditional ghee from indigenous A2 cow milk' },
    product_variants: [
      { id: 'v1', product_id: '1', name: 'Small', weight: '250ml', price: 349, mrp: 449, sku: 'A2-250', stock_quantity: 100, is_active: true },
      { id: 'v2', product_id: '1', name: 'Regular', weight: '500ml', price: 599, mrp: 799, sku: 'A2-500', stock_quantity: 75, is_active: true },
      { id: 'v3', product_id: '1', name: 'Large', weight: '1L', price: 1099, mrp: 1399, sku: 'A2-1000', stock_quantity: 50, is_active: true },
    ],
  },
  {
    id: '2',
    name: 'Premium Buffalo Ghee',
    description: 'Rich & aromatic ghee from pure buffalo milk. Ideal for sweets and traditional recipes.',
    base_price: 699,
    image_url: null,
    is_active: true,
    is_bestseller: false,
    category_id: '2',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: { id: '2', name: 'Buffalo Ghee', description: 'Rich and aromatic ghee from buffalo milk' },
    product_variants: [
      { id: 'v4', product_id: '2', name: 'Regular', weight: '500ml', price: 699, mrp: 899, sku: 'BF-500', stock_quantity: 60, is_active: true },
      { id: 'v5', product_id: '2', name: 'Large', weight: '1L', price: 1299, mrp: 1599, sku: 'BF-1000', stock_quantity: 40, is_active: true },
    ],
  },
  {
    id: '3',
    name: 'Herbal Infused Ghee',
    description: 'Classic ghee infused with 21 Ayurvedic herbs for enhanced wellness benefits.',
    base_price: 449,
    image_url: null,
    is_active: true,
    is_bestseller: false,
    category_id: '3',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: { id: '3', name: 'Flavored Ghee', description: 'Ghee infused with herbs and spices' },
    product_variants: [
      { id: 'v6', product_id: '3', name: 'Small', weight: '250ml', price: 449, mrp: 549, sku: 'HB-250', stock_quantity: 30, is_active: true },
      { id: 'v7', product_id: '3', name: 'Regular', weight: '500ml', price: 799, mrp: 999, sku: 'HB-500', stock_quantity: 25, is_active: true },
    ],
  },
  {
    id: '4',
    name: 'Family Pack A2 Ghee',
    description: 'Value pack of our classic A2 Ghee for families. Same quality, better value.',
    base_price: 1999,
    image_url: null,
    is_active: true,
    is_bestseller: false,
    category_id: '1',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: { id: '1', name: 'A2 Cow Ghee', description: 'Traditional ghee from indigenous A2 cow milk' },
    product_variants: [
      { id: 'v8', product_id: '4', name: 'Family', weight: '2L', price: 1999, mrp: 2499, sku: 'A2-2000', stock_quantity: 20, is_active: true },
    ],
  },
];

const mockVariants = mockProducts.flatMap(p => p.product_variants);

export class ProductService {
  async getAllProducts(): Promise<ProductWithDetails[]> {
    if (!isSupabaseConfigured()) {
      return mockProducts as ProductWithDetails[];
    }

    const { data, error } = await supabase!
      .from('products')
      .select(`
        *,
        categories(id, name, description),
        product_variants(*)
      `)
      .eq('is_active', true)
      .order('is_bestseller', { ascending: false });

    if (error) throw error;
    return data as ProductWithDetails[];
  }

  async getProductById(id: string): Promise<ProductWithDetails | null> {
    if (!isSupabaseConfigured()) {
      return mockProducts.find(p => p.id === id) as ProductWithDetails || null;
    }

    const { data, error } = await supabase!
      .from('products')
      .select(`
        *,
        categories(id, name, description),
        product_variants(*)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data as ProductWithDetails;
  }

  async createProduct(productData: CreateProductRequest): Promise<ProductWithDetails> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot create product.');
    }

    const { data, error } = await supabase!
      .from('products')
      .insert({
        name: productData.name,
        description: productData.description || null,
        base_price: productData.base_price,
        category_id: productData.category_id || null,
        is_active: productData.is_active ?? true,
        is_bestseller: productData.is_bestseller ?? false,
      })
      .select(`
        *,
        categories(id, name, description),
        product_variants(*)
      `)
      .single();

    if (error) throw error;
    return data as ProductWithDetails;
  }

  async updateProduct(id: string, productData: Partial<CreateProductRequest>): Promise<ProductWithDetails> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot update product.');
    }

    const { data, error } = await supabase!
      .from('products')
      .update({
        ...productData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select(`
        *,
        categories(id, name, description),
        product_variants(*)
      `)
      .single();

    if (error) throw error;
    return data as ProductWithDetails;
  }

  async deleteProduct(id: string): Promise<void> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot delete product.');
    }

    const { error } = await supabase!
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }

  async createVariant(variantData: CreateVariantRequest) {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot create variant.');
    }

    const { data, error } = await supabase!
      .from('product_variants')
      .insert({
        product_id: variantData.product_id,
        name: variantData.name,
        weight: variantData.weight,
        price: variantData.price,
        mrp: variantData.mrp || null,
        sku: variantData.sku || null,
        stock_quantity: variantData.stock_quantity,
        is_active: variantData.is_active ?? true,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async updateVariant(id: string, variantData: Partial<CreateVariantRequest>) {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot update variant.');
    }

    const { data, error } = await supabase!
      .from('product_variants')
      .update({
        ...variantData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteVariant(id: string): Promise<void> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot delete variant.');
    }

    const { error } = await supabase!
      .from('product_variants')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }

  async getVariantsByProductId(productId: string) {
    if (!isSupabaseConfigured()) {
      return mockVariants.filter(v => v.product_id === productId);
    }

    const { data, error } = await supabase!
      .from('product_variants')
      .select('*')
      .eq('product_id', productId)
      .order('price');

    if (error) throw error;
    return data;
  }
}

export const productService = new ProductService();
