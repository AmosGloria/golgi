import { supabaseAdmin } from "../config/supabase.js";

async function testSupabaseConnection() {
  console.log("Testing Supabase connection...");

  try {
    const { error } = await supabaseAdmin.auth.admin.listUsers({
      page: 1,
      perPage: 1,
    });

    if (error) {
      throw error;
    }

    console.log("Supabase connection successful!");
  } catch (error) {
    console.error("Supabase connection failed:", error);
    process.exitCode = 1;
  }
}

testSupabaseConnection();