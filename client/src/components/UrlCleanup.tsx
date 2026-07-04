import { useEffect } from "react";

// Normalizes stray OAuth callback hashes and cleans up the URL after auth
export function UrlCleanup() {
  useEffect(() => {
    const { pathname, search, hash } = window.location;

    // If Supabase/Google left a bare '#' or access token hash, strip it
    if (hash === "#" || hash.startsWith("#access_token") || hash.startsWith("#id_token")) {
      try {
        window.history.replaceState(null, "", pathname + search);
      } catch {
        // Fallback to direct navigation if history replace fails
        window.location.replace(pathname + search);
      }
    }
  }, []);

  return null;
}