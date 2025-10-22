import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Rutas públicas que no requieren autenticación
  const publicRoutes = ['/auth/login'];

  // Rutas protegidas que requieren autenticación
  const protectedRoutes = ['/dashboard'];

  // Obtener token del localStorage (simulado con cookie)
  const token = request.cookies.get('tenpo_auth_token')?.value;

  // Si está en una ruta pública y tiene token, redirigir al dashboard
  if (publicRoutes.some((route) => pathname.startsWith(route)) && token) {
    return NextResponse.redirect(new URL('/dashboard/home', request.url));
  }

  // Si está en una ruta protegida y no tiene token, redirigir al login
  if (protectedRoutes.some((route) => pathname.startsWith(route)) && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // Si está en la raíz, redirigir según autenticación
  if (pathname === '/') {
    if (token) {
      return NextResponse.redirect(new URL('/dashboard/home', request.url));
    } else {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/auth/:path*', '/dashboard/:path*'],
};
