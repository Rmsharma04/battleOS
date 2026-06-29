import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

/**
 * Live Supabase connection probe.
 *
 * Returns a status string:
 *   - "idle"           : initial
 *   - "missing_env"    : env vars not set
 *   - "checking"       : in-flight
 *   - "connected"      : reachable + schema present (battles table responds)
 *   - "schema_missing" : reachable, but no `battles` table yet (run migration)
 *   - "unreachable"    : network / auth failure
 */
export function useSupabaseStatus() {
  const [status, setStatus] = useState("idle");
  const [detail, setDetail] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function probe() {
      if (!isSupabaseConfigured || !supabase) {
        setStatus("missing_env");
        return;
      }
      setStatus("checking");

      const { error } = await supabase
        .from("battles")
        .select("id")
        .limit(1);

      if (cancelled) return;

      if (!error) {
        setStatus("connected");
        setDetail("battles · ok");
        return;
      }

      // PGRST205 = schema cache miss (table doesn't exist yet)
      if (error.code === "PGRST205" || /Could not find the table/i.test(error.message || "")) {
        setStatus("schema_missing");
        setDetail("run migration");
        return;
      }

      setStatus("unreachable");
      setDetail(error.message || "unknown error");
    }

    probe();
    return () => {
      cancelled = true;
    };
  }, []);

  return { status, detail };
}
