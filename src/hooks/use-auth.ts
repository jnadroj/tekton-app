import { useCallback } from 'react';
import { useQueryClient, useQuery } from '@tanstack/react-query';
import type { User } from '@/types/auth';

const TOKEN_KEY = 'tenpo_auth_token';
const USER_KEY = 'tenpo_user';

export function useAuth() {
  const queryClient = useQueryClient();

  const { data: authData, isLoading } = useQuery({
    queryKey: ['auth'],
    queryFn: () => {
      const token = localStorage.getItem(TOKEN_KEY);
      const userStr = localStorage.getItem(USER_KEY);

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr) as User;
          return { user, token, isAuthenticated: true };
        } catch {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
          return { user: null, token: null, isAuthenticated: false };
        }
      }

      return { user: null, token: null, isAuthenticated: false };
    },
    staleTime: 0,
  });

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    document.cookie =
      'tenpo_auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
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
