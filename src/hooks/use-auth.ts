import { useCallback } from 'react';
import { useQueryClient, useQuery } from '@tanstack/react-query';
import { AuthService } from '@/services';
import type { User } from '@/services';

export function useAuth() {
  const queryClient = useQueryClient();

  const { data: authData, isLoading } = useQuery({
    queryKey: ['auth'],
    queryFn: () => {
      const isConsistent = AuthService.validateAuthConsistency();

      if (!isConsistent) {
        return { user: null, token: null, isAuthenticated: false };
      }

      const { token, user } = AuthService.getAuthData();

      if (token && user) {
        return { user: user as User, token, isAuthenticated: true };
      }

      return { user: null, token: null, isAuthenticated: false };
    },
    staleTime: 0,
  });

  const logout = useCallback(() => {
    AuthService.clearAuthData();
    queryClient.clear();
  }, [queryClient]);

  return {
    user: authData?.user || null,
    token: authData?.token || null,
    isAuthenticated: authData?.isAuthenticated || false,
    isLoading,
    logout,
  };
}
