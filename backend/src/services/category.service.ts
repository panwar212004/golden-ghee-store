import { supabase, isSupabaseConfigured } from '../utils/supabase';
import { Category } from '../types';

// Mock data for when Supabase is not configured
const mockCategories: Category[] = [
  { id: '1', name: 'A2 Cow Ghee', description: 'Traditional ghee from indigenous A2 cow milk', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '2', name: 'Buffalo Ghee', description: 'Rich and aromatic ghee from buffalo milk', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '3', name: 'Flavored Ghee', description: 'Ghee infused with herbs and spices', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

export class CategoryService {
  async getAllCategories(): Promise<Category[]> {
    if (!isSupabaseConfigured()) {
      return mockCategories;
    }

    const { data, error } = await supabase!
      .from('categories')
      .select('*')
      .order('name');

    if (error) throw error;
    return data as Category[];
  }

  async getCategoryById(id: string): Promise<Category | null> {
    if (!isSupabaseConfigured()) {
      return mockCategories.find(c => c.id === id) || null;
    }

    const { data, error } = await supabase!
      .from('categories')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data as Category;
  }

  async createCategory(categoryData: Partial<Category>): Promise<Category> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot create category.');
    }

    const { data, error } = await supabase!
      .from('categories')
      .insert({
        name: categoryData.name,
        description: categoryData.description || null,
      })
      .select()
      .single();

    if (error) throw error;
    return data as Category;
  }

  async updateCategory(id: string, categoryData: Partial<Category>): Promise<Category> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot update category.');
    }

    const { data, error } = await supabase!
      .from('categories')
      .update({
        ...categoryData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Category;
  }

  async deleteCategory(id: string): Promise<void> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase not configured. Cannot delete category.');
    }

    const { error } = await supabase!
      .from('categories')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}

export const categoryService = new CategoryService();
