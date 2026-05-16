import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

/**
 * Supabase client for client-side operations.
 * Warn: Using Anon key on client is standard for Supabase with RLS.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
