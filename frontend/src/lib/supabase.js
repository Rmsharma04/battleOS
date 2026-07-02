import { createClient } from "@supabase/supabase-js";

/**
 * BattleOS — Supabase client (foundation only).
 *
 * Reads:
 *   - REACT_APP_SUPABASE_URL
 *   - REACT_APP_SUPABASE_ANON_KEY
 *
 * Both are intentionally optional at this stage. The client is exported as
 * `null` when credentials are missing so feature code can safely guard usage
 * (e.g. `if (!supabase) return;`).
 */

const url = process.env.REACT_APP_SUPABASE_URL;
const anonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: { persistSession: true, autoRefreshToken: true },
    })
  : null;
