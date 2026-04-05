'use client';

import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { User, CustomerProfile, CustomerAddress } from '@/types';

interface AuthState {
  user: User | null;
  profile: CustomerProfile | null;
  addresses: CustomerAddress[];
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName: string, phone?: string, addressData?: Omit<CustomerAddress, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  checkUser: () => Promise<void>;
  updateProfile: (data: Partial<CustomerProfile>) => Promise<{ error: Error | null }>;
  addAddress: (address: Omit<CustomerAddress, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<{ error: Error | null }>;
  updateAddress: (id: string, data: Partial<CustomerAddress>) => Promise<{ error: Error | null }>;
  deleteAddress: (id: string) => Promise<{ error: Error | null }>;
  setDefaultAddress: (id: string) => Promise<{ error: Error | null }>;
  setupAdmin: (email: string, password: string) => Promise<{ error: Error | null }>;
  checkAdminSetup: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  addresses: [],
  loading: true,

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { error };
    }

    if (data.user) {
      const { data: roleData } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', data.user.id)
        .eq('role', 'admin')
        .maybeSingle();

      const { data: profileData } = await supabase
        .from('customer_profiles')
        .select('*')
        .eq('user_id', data.user.id)
        .maybeSingle();

      const { data: addressesData } = await supabase
        .from('customer_addresses')
        .select('*')
        .eq('user_id', data.user.id)
        .order('is_default', { ascending: false });

      set({
        user: {
          id: data.user.id,
          email: data.user.email!,
          isAdmin: roleData !== null,
        },
        profile: profileData,
        addresses: addressesData || [],
      });
    }

    return { error: null };
  },

  signUp: async (email: string, password: string, fullName: string, phone?: string, addressData?: Omit<CustomerAddress, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
      },
    });

    if (error) {
      return { error };
    }

    if (data.user) {
      // Create customer profile with phone
      await supabase.from('customer_profiles').insert({
        user_id: data.user.id,
        full_name: fullName,
        phone: phone || null,
      });

      // Create user role
      await supabase.from('user_roles').insert({
        user_id: data.user.id,
        role: 'user',
      });

      // Create default address if provided
      if (addressData) {
        await supabase.from('customer_addresses').insert({
          ...addressData,
          user_id: data.user.id,
        });
      }
    }

    return { error: null };
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, profile: null, addresses: [] });
  },

  checkUser: async () => {
    set({ loading: true });
    
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const { data: roleData } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .maybeSingle();

      const { data: profileData } = await supabase
        .from('customer_profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      const { data: addressesData } = await supabase
        .from('customer_addresses')
        .select('*')
        .eq('user_id', user.id)
        .order('is_default', { ascending: false });

      set({
        user: {
          id: user.id,
          email: user.email!,
          isAdmin: roleData !== null,
        },
        profile: profileData,
        addresses: addressesData || [],
        loading: false,
      });
    } else {
      set({ user: null, profile: null, addresses: [], loading: false });
    }
  },

  updateProfile: async (data: Partial<CustomerProfile>) => {
    const user = get().user;
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('customer_profiles')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('user_id', user.id);

    if (!error) {
      set({ profile: { ...get().profile!, ...data } });
    }

    return { error };
  },

  addAddress: async (address) => {
    const user = get().user;
    if (!user) return { error: new Error('Not authenticated') };

    if (address.is_default) {
      await supabase
        .from('customer_addresses')
        .update({ is_default: false })
        .eq('user_id', user.id);
    }

    const { data, error } = await supabase
      .from('customer_addresses')
      .insert({ ...address, user_id: user.id })
      .select()
      .single();

    if (!error && data) {
      set({ addresses: [data, ...get().addresses] });
    }

    return { error };
  },

  updateAddress: async (id: string, data: Partial<CustomerAddress>) => {
    const user = get().user;
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('customer_addresses')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', user.id);

    if (!error) {
      set({
        addresses: get().addresses.map(addr => 
          addr.id === id ? { ...addr, ...data } : addr
        ),
      });
    }

    return { error };
  },

  deleteAddress: async (id: string) => {
    const user = get().user;
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('customer_addresses')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (!error) {
      set({ addresses: get().addresses.filter(addr => addr.id !== id) });
    }

    return { error };
  },

  setDefaultAddress: async (id: string) => {
    const user = get().user;
    if (!user) return { error: new Error('Not authenticated') };

    await supabase
      .from('customer_addresses')
      .update({ is_default: false })
      .eq('user_id', user.id);

    const { error } = await supabase
      .from('customer_addresses')
      .update({ is_default: true })
      .eq('id', id)
      .eq('user_id', user.id);

    if (!error) {
      set({
        addresses: get().addresses.map(addr => ({
          ...addr,
          is_default: addr.id === id,
        })),
      });
    }

    return { error };
  },

  setupAdmin: async (email: string, password: string) => {
    const { data: existingAdmin } = await supabase
      .from('user_roles')
      .select('id')
      .eq('role', 'admin')
      .maybeSingle();

    if (existingAdmin) {
      return { error: new Error('Admin already set up') };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      return { error };
    }

    if (data.user) {
      await supabase.from('user_roles').insert({
        user_id: data.user.id,
        role: 'admin',
      });

      await supabase.from('customer_profiles').insert({
        user_id: data.user.id,
        full_name: 'Admin',
      });

      await supabase
        .from('admin_setup')
        .update({
          is_completed: true,
          admin_email: email,
          setup_at: new Date().toISOString(),
        })
        .eq('is_completed', false);

      set({
        user: {
          id: data.user.id,
          email: data.user.email!,
          isAdmin: true,
        },
      });
    }

    return { error: null };
  },

  checkAdminSetup: async () => {
    const { data } = await supabase
      .from('admin_setup')
      .select('is_completed')
      .single();

    return data?.is_completed ?? false;
  },
}));
