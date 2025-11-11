// Reference: Replit Auth integration blueprint
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";

export function useAuth() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes - reduce refetch frequency
  });

  // Handle 401 errors - user is not authenticated
  const isUnauthorized = error && isUnauthorizedError(error as Error);
  
  // User is authenticated if we have data and it's successful
  const user = (data as any)?.success ? (data as any).data : null;
  const isAuthenticated = !!user && !isUnauthorized;

  return {
    user,
    isLoading: isLoading && !isUnauthorized, // Don't show loading if we know user is unauthorized
    isAuthenticated,
  };
}
