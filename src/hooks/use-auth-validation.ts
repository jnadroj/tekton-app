import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { AuthService } from '@/services';

export function useAuthValidation() {
  const router = useRouter();

  useEffect(() => {
    const validateAuth = () => {
      const isConsistent = AuthService.validateAuthConsistency();

      if (!isConsistent && router.pathname.startsWith('/dashboard')) {
        router.push('/auth/login');
      }
    };

    validateAuth();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'tenpo_auth_token' || e.key === 'tenpo_user') {
        validateAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [router]);
}
