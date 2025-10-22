import React from 'react';
import { useAuthValidation } from '@/hooks/use-auth-validation';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  useAuthValidation();

  return <>{children}</>;
}
