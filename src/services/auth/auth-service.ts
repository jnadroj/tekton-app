import { localApiClient } from '@/lib/api/local-client';
import type { LoginCredentials, LoginResponse } from '../types/auth';

export class AuthService {
  private static readonly ENDPOINTS = {
    LOGIN: '/api/auth/login',
  } as const;

  static async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await localApiClient.post<LoginResponse>(
        this.ENDPOINTS.LOGIN,
        credentials
      );

      return response.data;
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response: { data: { error?: string } } };
        const errorMessage =
          axiosError.response?.data?.error || 'Error al iniciar sesión';
        throw new Error(errorMessage);
      }

      const errorMessage =
        error instanceof Error ? error.message : 'Error al iniciar sesión';
      throw new Error(errorMessage);
    }
  }

  static setAuthData(data: LoginResponse): void {
    localStorage.setItem('tenpo_auth_token', data.token);
    localStorage.setItem('tenpo_user', JSON.stringify(data.user));
    document.cookie = `tenpo_auth_token=${data.token}; path=/; max-age=86400; SameSite=Lax`;
  }

  static clearAuthData(): void {
    localStorage.removeItem('tenpo_auth_token');
    localStorage.removeItem('tenpo_user');
    document.cookie =
      'tenpo_auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
  }

  static getAuthData(): { token: string | null; user: unknown | null } {
    const token = localStorage.getItem('tenpo_auth_token');
    const userStr = localStorage.getItem('tenpo_user');

    if (!token || !userStr) {
      this.clearAuthData();
      return { token: null, user: null };
    }

    let user = null;
    try {
      user = JSON.parse(userStr);
    } catch {
      this.clearAuthData();
      return { token: null, user: null };
    }

    return { token, user };
  }

  static validateAuthConsistency(): boolean {
    const token = localStorage.getItem('tenpo_auth_token');
    const cookieToken = document.cookie
      .split('; ')
      .find((row) => row.startsWith('tenpo_auth_token='))
      ?.split('=')[1];

    if (!token && !cookieToken) {
      return true;
    }

    if (token && cookieToken && token === cookieToken) {
      return true;
    }

    this.clearAuthData();
    return false;
  }
}
