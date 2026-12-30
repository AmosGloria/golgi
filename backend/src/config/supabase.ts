import "dotenv/config"
import { createClient } from "@supabase/supabase-js"

const nextPubicSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

if (!nextPubicSupabaseUrl) {
  throw new Error("SUPABASE_URL is required");
}

if (!supabasePublishableKey) {
  throw new Error("SUPABASE_PUBLISHABLE_KEY is required");
}

if (!supabaseSecretKey) {
  throw new Error("SUPABASE_SECRET_KEY is required");
}

const options = {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
};

export const supabase = createClient(
  nextPubicSupabaseUrl,
  supabasePublishableKey,
  options
);

export const supabaseAdmin = createClient(
  nextPubicSupabaseUrl,
  supabaseSecretKey,
  options
);