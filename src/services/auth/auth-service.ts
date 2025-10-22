import { localApiClient } from '@/lib/api/local-client';
import type { LoginCredentials, LoginResponse } from '../types/auth';
import type { ApiResponse } from '../types/api';

export class AuthService {
  private static readonly ENDPOINTS = {
    LOGIN: '/api/auth/login',
  } as const;

  static async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await localApiClient.post<ApiResponse<LoginResponse>>(
        this.ENDPOINTS.LOGIN,
        credentials
      );

      return response.data.data;
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error al iniciar sesión';
      throw new Error(errorMessage);
    }
  }

  static setAuthData(data: LoginResponse): void {
    localStorage.setItem('tenpo_auth_token', data.token);
    localStorage.setItem('tenpo_user', JSON.stringify(data.user));
    document.cookie = `tenpo_auth_token=${data.token}; path=/; max-age=86400`;
  }

  static clearAuthData(): void {
    localStorage.removeItem('tenpo_auth_token');
    localStorage.removeItem('tenpo_user');
    document.cookie =
      'tenpo_auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  }

  static getAuthData(): { token: string | null; user: unknown | null } {
    const token = localStorage.getItem('tenpo_auth_token');
    const userStr = localStorage.getItem('tenpo_user');

    let user = null;
    if (userStr) {
      try {
        user = JSON.parse(userStr);
      } catch {
        this.clearAuthData();
      }
    }

    return { token, user };
  }
}
