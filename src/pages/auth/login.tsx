import { LoginForm } from '@/pages/auth/components/login-form';
import { useRouter } from 'next/router';

export default function LoginPage() {
  const router = useRouter();

  const handleLoginSuccess = () => {
    router.push('/dashboard/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tenpo Challenge
          </h1>
          <p className="text-gray-600">Aplicación de prueba técnica</p>
        </div>

        <LoginForm onLoginSuccess={handleLoginSuccess} />

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Usa cualquier email y contraseña para hacer login</p>
        </div>
      </div>
    </div>
  );
}
