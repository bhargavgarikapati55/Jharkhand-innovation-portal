/**
 * Supabase Client Re-export
 * 
 * Re-exports the authoritative client and configuration from src/lib/supabase.js
 * to maintain complete backward compatibility across all services.
 */
export { supabase, isSupabaseConfigured, useMockAuth } from '../lib/supabase';
export { default } from '../lib/supabase';
