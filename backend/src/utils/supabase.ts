import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { config } from '../config';

let supabase: SupabaseClient | null = null;

// Only create Supabase client if credentials are provided
if (config.supabase.url && config.supabase.url.startsWith('http')) {
  supabase = createClient(config.supabase.url, config.supabase.serviceRoleKey);
}

export { supabase };

// Check if Supabase is configured
export const isSupabaseConfigured = (): boolean => {
  return supabase !== null;
};
