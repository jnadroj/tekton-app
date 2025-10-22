import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';

interface HomeHeaderProps {
  onLogout: () => void;
}

export function HomeHeader({ onLogout }: HomeHeaderProps) {
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-gray-900">
              Tenpo Challenge
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Hola, {user?.name || user?.email}
            </span>
            <Button variant="outline" size="sm" onClick={onLogout}>
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
