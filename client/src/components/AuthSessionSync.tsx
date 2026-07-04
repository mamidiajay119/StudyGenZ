import { useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useQueryClient } from "@tanstack/react-query";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";

// Listens for Supabase auth changes and keeps the `/api/auth/user` query in sync
export function AuthSessionSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event: AuthChangeEvent, _session: Session | null) => {
        // Invalidate on sign-in/out; skip token refresh to avoid UI flicker
        if (event === "SIGNED_IN" || event === "SIGNED_OUT") {
          if (import.meta.env.DEV) {
            console.info(`[auth] event=${event}`);
          }
          queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
        }
      },
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, [queryClient]);

  return null;
}