import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';

export interface Review {
  id: string;
  product_id: string | null;
  user_id: string;
  customer_name: string;
  customer_email: string | null;
  rating: number;
  title: string | null;
  comment: string | null;
  is_approved: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  product?: {
    name: string;
  };
}

interface ReviewsState {
  reviews: Review[];
  pendingReviews: Review[];
  approvedReviews: Review[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchAllReviews: () => Promise<void>;
  fetchPendingReviews: () => Promise<void>;
  fetchApprovedReviews: (productId?: string) => Promise<void>;
  fetchProductReviews: (productId: string) => Promise<void>;
  addReview: (review: Partial<Review>) => Promise<void>;
  approveReview: (reviewId: string) => Promise<void>;
  rejectReview: (reviewId: string) => Promise<void>;
  deleteReview: (reviewId: string) => Promise<void>;
  toggleFeatured: (reviewId: string, isFeatured: boolean) => Promise<void>;
}

export const useReviewsStore = create<ReviewsState>((set, get) => ({
  reviews: [],
  pendingReviews: [],
  approvedReviews: [],
  isLoading: false,
  error: null,

  fetchAllReviews: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          product:products(name)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ reviews: data || [] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchPendingReviews: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          product:products(name)
        `)
        .eq('is_approved', false)
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ pendingReviews: data || [] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchApprovedReviews: async (productId?: string) => {
    set({ isLoading: true, error: null });
    try {
      let query = supabase
        .from('reviews')
        .select(`
          *,
          product:products(name)
        `)
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

      if (productId) {
        query = query.eq('product_id', productId);
      }

      const { data, error } = await query;
      if (error) throw error;
      set({ approvedReviews: data || [] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchProductReviews: async (productId: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('product_id', productId)
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ approvedReviews: data || [] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  addReview: async (review: Partial<Review>) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase.from('reviews').insert([{
        ...review,
        is_approved: false,
        is_featured: false,
      }]);

      if (error) throw error;
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  approveReview: async (reviewId: string) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ is_approved: true, updated_at: new Date().toISOString() })
        .eq('id', reviewId);

      if (error) throw error;
      
      // Refresh pending reviews
      await get().fetchPendingReviews();
      await get().fetchAllReviews();
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  rejectReview: async (reviewId: string) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', reviewId);

      if (error) throw error;
      
      await get().fetchPendingReviews();
      await get().fetchAllReviews();
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  deleteReview: async (reviewId: string) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', reviewId);

      if (error) throw error;
      
      await get().fetchAllReviews();
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  toggleFeatured: async (reviewId: string, isFeatured: boolean) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ is_featured: isFeatured, updated_at: new Date().toISOString() })
        .eq('id', reviewId);

      if (error) throw error;
      
      await get().fetchAllReviews();
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },
}));
