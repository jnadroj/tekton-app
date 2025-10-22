import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AuthService } from '@/services';
import type { LoginCredentials } from '@/services';

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      AuthService.login(credentials),
    onSuccess: (data) => {
      AuthService.setAuthData(data);
      queryClient.setQueryData(['auth'], {
        user: data.user,
        token: data.token,
        isAuthenticated: true,
      });
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });
}
