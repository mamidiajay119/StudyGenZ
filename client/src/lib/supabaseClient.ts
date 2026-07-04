import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

function notConfiguredError(): never {
  throw new Error(
    "Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local."
  );
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : {
      auth: {
        signInWithPassword: async () => notConfiguredError(),
        signUp: async () => notConfiguredError(),
        signInWithOAuth: async () => notConfiguredError(),
        getSession: async () => notConfiguredError(),
        onAuthStateChange: () => notConfiguredError(),
        signOut: async () => notConfiguredError(),
      },
    } as any;