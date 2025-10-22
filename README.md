# 🚀 Tenpo Challenge - React App

Una aplicación React con TypeScript que implementa un sistema de autenticación completo y una interfaz para mostrar elementos de una API pública. Desarrollada como parte de un desafío técnico.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Arquitectura](#-arquitectura)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [API y Servicios](#-api-y-servicios)
- [Autenticación](#-autenticación)
- [Desarrollo](#-desarrollo)
- [Scripts Disponibles](#-scripts-disponibles)
- [Convenciones](#-convenciones)
- [Mejoras Futuras](#-mejoras-futuras)

## ✨ Características

### 🔐 Autenticación

- **Login con validación** usando Zod y React Hook Form
- **Autenticación simulada** sin backend real
- **Persistencia de sesión** en localStorage y cookies
- **Validación de consistencia** entre almacenamientos
- **Middleware de protección** de rutas
- **Logout automático** en caso de inconsistencia

### 📱 Interfaz de Usuario

- **Diseño responsive** optimizado para web y móvil
- **Componentes reutilizables** con Shadcn/ui
- **Formularios validados** con feedback visual
- **Loading states** y manejo de errores
- **Navegación fluida** entre rutas públicas y privadas

### 🗂️ Gestión de Datos

- **Lista de 2000 elementos** de JSONPlaceholder API
- **React Query** para cache y sincronización
- **Servicios tipados** con SDK personalizado
- **Manejo de errores** robusto
- **Optimización de imágenes** con Next.js

### 🛠️ Desarrollo

- **TypeScript** completo con tipos estrictos
- **ESLint + Prettier** para calidad de código
- **Lefthook** para pre-commit hooks
- **Arquitectura modular** y escalable
- **Separación de responsabilidades**

## 🛠️ Tecnologías

### Frontend

- **React 19** - Biblioteca de UI
- **Next.js 15** - Framework con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de estilos
- **Shadcn/ui** - Componentes de UI

### Estado y Datos

- **TanStack Query** - Gestión de estado del servidor
- **React Hook Form** - Manejo de formularios
- **Zod** - Validación de esquemas
- **Axios** - Cliente HTTP

### Herramientas de Desarrollo

- **ESLint** - Linter de código
- **Prettier** - Formateador de código
- **Lefthook** - Git hooks
- **pnpm** - Gestor de paquetes

## 🏗️ Arquitectura

```
src/
├── components/          # Componentes globales reutilizables
│   ├── ui/             # Componentes base de Shadcn/ui
│   └── protected-route.tsx
├── hooks/              # Custom hooks
│   ├── use-auth.ts
│   ├── use-login.ts
│   ├── use-api-items.ts
│   └── use-auth-validation.ts
├── lib/                # Utilidades y configuración
│   ├── api/            # Clientes HTTP
│   ├── validations/    # Esquemas Zod
│   └── utils.ts
├── pages/              # Páginas de Next.js
│   ├── api/            # API Routes
│   ├── auth/           # Módulo de autenticación
│   └── dashboard/      # Módulo del dashboard
├── services/           # SDK de servicios
│   ├── auth/           # Servicio de autenticación
│   ├── api/            # Servicio de API externa
│   └── types/          # Tipos específicos de servicios
├── styles/             # Estilos globales
└── types/              # Tipos globales
```

## 🚀 Instalación

### Prerrequisitos

- **Node.js** 18+
- **pnpm** (recomendado) o npm/yarn

### Pasos

1. **Clonar el repositorio**

```bash
git clone <repository-url>
cd tekton-app
```

2. **Instalar dependencias**

```bash
pnpm install
```

3. **Configurar Lefthook (opcional)**

```bash
pnpm lefthook install
```

4. **Ejecutar en desarrollo**

```bash
pnpm dev
```

5. **Abrir en el navegador**

```
http://localhost:3000
```

## 🎯 Uso

### Login

- Usa cualquier **email válido** y **contraseña de 6+ caracteres**
- El sistema simula autenticación sin backend real
- La sesión se mantiene entre recargas de página

### Dashboard

- Visualiza **2000 elementos** de la API pública
- Cada elemento incluye título, descripción e imagen
- Navegación fluida con logout disponible

### Rutas

- **`/`** - Redirección automática según autenticación
- **`/auth/login`** - Página de login
- **`/dashboard/home`** - Dashboard principal

## 📁 Estructura del Proyecto

### Componentes Globales

```
src/components/
├── ui/                 # Componentes base (Button, Card, Form, etc.)
└── protected-route.tsx  # Wrapper para rutas protegidas
```

### Hooks Personalizados

```
src/hooks/
├── use-auth.ts          # Estado de autenticación
├── use-login.ts         # Mutación de login
├── use-api-items.ts     # Fetch de elementos
└── use-auth-validation.ts # Validación de consistencia
```

### Servicios (SDK)

```
src/services/
├── auth/
│   └── auth-service.ts  # Login, logout, validación
├── api/
│   └── api-items-service.ts # Fetch de elementos
└── types/              # Tipos específicos de servicios
```

### Páginas

```
src/pages/
├── api/auth/login.ts    # Endpoint de autenticación
├── auth/
│   ├── login.tsx        # Página de login
│   └── components/      # Componentes específicos de auth
└── dashboard/
    ├── home.tsx         # Dashboard principal
    └── components/      # Componentes específicos del dashboard
```

## 🔌 API y Servicios

### Servicio de Autenticación

```typescript
// Login
const response = await AuthService.login({ email, password });

// Obtener datos de auth
const { token, user } = AuthService.getAuthData();

// Validar consistencia
const isValid = AuthService.validateAuthConsistency();

// Limpiar sesión
AuthService.clearAuthData();
```

### Servicio de API Items

```typescript
// Obtener todos los elementos
const items = await ApiItemsService.getItems();

// Obtener con parámetros
const items = await ApiItemsService.getItems({
  limit: 100,
  search: 'texto',
});

// Obtener elemento específico
const item = await ApiItemsService.getItemById(1);
```

## 🔐 Autenticación

### Flujo de Autenticación

1. **Login** → Validación con Zod
2. **API Call** → Simulación de backend
3. **Storage** → localStorage + cookies
4. **Middleware** → Protección de rutas
5. **Validation** → Consistencia entre almacenamientos

### Persistencia

- **localStorage**: Token y datos de usuario
- **Cookies**: Token para middleware
- **Sincronización**: Validación automática de consistencia

### Protección de Rutas

- **Middleware**: Validación server-side
- **Hooks**: Validación client-side
- **Redirección**: Automática según estado de auth

## 🛠️ Desarrollo

### Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Servidor de desarrollo con Turbopack
pnpm build            # Build de producción
pnpm start            # Servidor de producción

# Calidad de código
pnpm lint             # Ejecutar ESLint
pnpm lint:fix         # Corregir errores automáticamente
pnpm format           # Formatear con Prettier
pnpm format:check     # Verificar formato
pnpm type-check       # Verificar tipos TypeScript
```

### Git Hooks (Lefthook)

- **Pre-commit**: ESLint, TypeScript, Prettier
- **Pre-push**: Build check

### Configuración

- **ESLint**: Configuración flat con TypeScript
- **Prettier**: Formato consistente
- **TypeScript**: Configuración estricta
- **Tailwind**: Configuración personalizada

## 📝 Convenciones

### Nomenclatura

- **Archivos**: `kebab-case`
- **Componentes**: `PascalCase`
- **Hooks**: `use-*`
- **Servicios**: `*-service`
- **Tipos**: `PascalCase`

### Estructura

- **Sin barrel exports** (excepto servicios)
- **Sin default exports**
- **Componentes co-locados** con sus vistas
- **Separación de responsabilidades**

### Código

- **TypeScript estricto**
- **Sin comentarios innecesarios**
- **Tipos reutilizables**
- **Manejo de errores consistente**

## 🚀 Mejoras Futuras

### Prioridad Alta

- [ ] **Paginación** para lista de elementos
- [ ] **Búsqueda y filtros** en tiempo real
- [ ] **Tests unitarios** y de integración
- [ ] **Loading skeletons** mejorados

### Prioridad Media

- [ ] **Modo oscuro** con toggle
- [ ] **Virtualización** para rendimiento
- [ ] **Offline support** básico
- [ ] **Notificaciones** toast

### Prioridad Baja

- [ ] **Storybook** para componentes
- [ ] **E2E tests** con Playwright
- [ ] **PWA** capabilities
- [ ] **Internacionalización**

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es parte de un desafío técnico y está bajo licencia privada.

---

**Desarrollado con ❤️ usando React, TypeScript y Next.js**
