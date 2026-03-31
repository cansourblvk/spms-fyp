import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://zgbmlhaxngdohdcdljdo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_AkybeRPVbJtg30ltCwXeCA__gsJrYxv";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);