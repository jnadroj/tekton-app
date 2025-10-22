import { useMutation, useQueryClient } from '@tanstack/react-query';
import { localApiClient } from '@/lib/api/local-client';
import type { LoginCredentials, LoginResponse } from '@/types/auth';

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      credentials: LoginCredentials
    ): Promise<LoginResponse> => {
      const response = await localApiClient.post(
        '/api/auth/login',
        credentials
      );
      return response.data;
    },
    onSuccess: (data) => {
      localStorage.setItem('tenpo_auth_token', data.token);
      localStorage.setItem('tenpo_user', JSON.stringify(data.user));
      document.cookie = `tenpo_auth_token=${data.token}; path=/; max-age=86400`;
      queryClient.setQueryData(['auth'], {
        user: data.user,
        token: data.token,
        isAuthenticated: true,
      });
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });
}
