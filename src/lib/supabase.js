import { createClient } from '@supabase/supabase-js';

// Load public Project URL and Anon key from Vite environment
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if credentials are present
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Allow explicit demo mode toggle, but default to real Supabase if configured and VITE_USE_MOCK_AUTH !== 'true'
export const useMockAuth = import.meta.env.VITE_USE_MOCK_AUTH === 'true' || !isSupabaseConfigured;

/**
 * Single authoritative Supabase client for the entire frontend.
 * Never expose the service-role key in frontend code.
 */
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: window.localStorage
      }
    })
  : null;

export default supabase;
