// Reference: Replit Auth integration blueprint
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import { supabase } from "@/lib/supabaseClient";

export function useAuth() {
  // Client-side session fallback (useful when backend is unavailable)
  const { data: sessionData } = useQuery({
    queryKey: ["supabase/session"],
    queryFn: async () => (await supabase.auth.getSession()).data.session,
    retry: false,
    staleTime: 60 * 1000,
  });

  const { data: clientUserData } = useQuery({
    queryKey: ["supabase/user"],
    queryFn: async () => (await supabase.auth.getUser()).data.user,
    retry: false,
    staleTime: 60 * 1000,
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
    staleTime: 5 * 60 * 1000,
    enabled: !!sessionData,
  });

  // Handle 401 errors - user is not authenticated
  const isUnauthorized = error && isUnauthorizedError(error as Error);
  
  // User is authenticated if backend returns a user or we have a client session
  const backendUser = (data as any)?.success ? (data as any).data : null;
  const clientUser = clientUserData
    ? {
        id: clientUserData.id,
        email: clientUserData.email,
        name: clientUserData.email?.split("@")[0] || "Student",
        firstName: (clientUserData.user_metadata as any)?.firstName ?? null,
        lastName: (clientUserData.user_metadata as any)?.lastName ?? null,
        profilePictureUrl: (clientUserData.user_metadata as any)?.avatar_url ?? null,
        grade: null,
        defaultCurriculum: null,
        profileCompleted: false,
      }
    : null;
  const user = backendUser || clientUser;
  const hasClientSession = !!sessionData;
  const isAuthenticated = (!!user && !isUnauthorized) || hasClientSession;

  if (import.meta.env.DEV) {
    console.info(`[auth] user=${!!user} hasClientSession=${hasClientSession} isUnauthorized=${!!isUnauthorized} isAuthenticated=${isAuthenticated}`);
  }

  return {
    user,
    isLoading: isLoading && !isUnauthorized, // Don't show loading if we know user is unauthorized
    isAuthenticated,
  };
}
