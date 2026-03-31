// src/supabaseAuth.js
// Handles login and fetching the user's role from the `profiles` table.
// Assumes your Supabase `profiles` table has columns:
//   id (uuid, FK → auth.users.id), full_name (text), role (text), student_id (text, nullable)
//
// Role values expected: 'student' | 'advisor' | 'admin' | 'hof'

import { supabase } from "./supabaseClient"; // adjust path if needed

/**
 * Sign in with email + password, then fetch the user's profile (including role).
 * Returns { profile, error }
 */
export async function loginAndFetchProfile(email, password) {
  // 1. Authenticate
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (authError) return { profile: null, error: authError.message };

  const userId = authData.user?.id;
  if (!userId) return { profile: null, error: "No user returned after login." };

  // 2. Fetch profile row (role lives here)
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, role, student_id")
    .eq("id", userId)
    .single();

  if (profileError) return { profile: null, error: profileError.message };

  return { profile, error: null };
}

/**
 * Sign out the current user.
 */
export async function logout() {
  await supabase.auth.signOut();
}

/**
 * Re-hydrate an existing session on app load.
 * Returns { profile } or { profile: null } if not logged in.
 */
export async function getSessionProfile() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return { profile: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, role, student_id")
    .eq("id", session.user.id)
    .single();

  return { profile: profile || null };
}