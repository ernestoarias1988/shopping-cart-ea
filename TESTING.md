# Testing Guide

Este proyecto utiliza Jest y React Testing Library para las pruebas unitarias e integración.

## Configuración

### Dependencias Instaladas
- `jest`: Framework de testing
- `jest-environment-jsdom`: Entorno DOM para Jest
- `@testing-library/react`: Utilidades para testing de React
- `@testing-library/jest-dom`: Matchers adicionales para Jest
- `@testing-library/user-event`: Simulación de eventos de usuario
- `@types/jest`: Tipos de TypeScript para Jest

### Archivos de Configuración
- `jest.config.js`: Configuración principal de Jest
- `jest.setup.js`: Setup inicial para todos los tests
- `src/types/jest.d.ts`: Tipos de TypeScript para Jest matchers

## Scripts Disponibles

```bash
# Ejecutar todos los tests una vez
npm run test

# Ejecutar tests en modo watch (se re-ejecutan al cambiar archivos)
npm run test:watch

# Ejecutar tests con reporte de cobertura
npm run test:coverage

# Ejecutar tests en modo CI (para integración continua)
npm run test:ci
```

## Estructura de Tests

```
src/
├── components/
│   └── __tests__/
│       └── ProductCard.test.tsx
├── contexts/
│   └── __tests__/
│       └── CartContext.test.tsx
├── services/
│   └── __tests__/
│       └── productService.test.ts
├── utils/
│   └── __tests__/
│       └── starUtils.test.tsx
└── app/
    └── __tests__/
        └── page.test.tsx
```

## Tipos de Tests Incluidos

### 1. Tests de Servicios (`productService.test.ts`)
- Tests de las funciones de API
- Manejo de errores de red
- Mocking de fetch API

### 2. Tests de Componentes (`ProductCard.test.tsx`)
- Renderizado de componentes
- Props y estado
- Eventos de usuario
- Mocking de Next.js components

### 3. Tests de Context (`CartContext.test.tsx`)
- Funcionalidad del carrito
- Estado global
- Hooks personalizados

### 4. Tests de Utilidades (`starUtils.test.tsx`)
- Funciones puras
- Lógica de negocio
- Rendering de componentes pequeños

### 5. Tests de Integración (`page.test.tsx`)
- Componentes completos con providers
- Flujos de usuario
- Interacción entre componentes

## Mocks Configurados

### Next.js
- `next/image`: Componente de imagen mockeado
- `next/link`: Componente de link mockeado
- `next/navigation`: Router y hooks de navegación

### Browser APIs
- `window.matchMedia`: Para tests de responsive design
- `IntersectionObserver`: Para tests de lazy loading

### External APIs
- `fetch`: Mockeado globalmente para tests de servicios

## Patrones de Testing

### 1. Setup de Tests con Providers
```typescript
const AllProviders = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>
    <SearchProvider>
      {children}
    </SearchProvider>
  </CartProvider>
)
```

### 2. Mocking de Módulos
```typescript
jest.mock('@/services/productService', () => ({
  getAllProducts: jest.fn(),
  getCategories: jest.fn(),
}))
```

### 3. Tests Asíncronos
```typescript
await waitFor(() => {
  expect(screen.getByText('Test Product')).toBeInTheDocument()
})
```

### 4. Tests de Hooks
```typescript
const { result } = renderHook(() => useCart(), { wrapper })

act(() => {
  result.current.addToCart(mockProduct)
})
```

## Cobertura de Código

El proyecto está configurado para generar reportes de cobertura que incluyen:
- Líneas de código cubiertas
- Funciones testadas
- Branches cubiertos
- Statements ejecutados

Los archivos de cobertura se excluyen automáticamente:
- Archivos de tipos (`.d.ts`)
- Layout de Next.js
- Archivos de estilos CSS

## Consejos para Escribir Tests

1. **Nombrado descriptivo**: Los nombres de tests deben describir claramente qué funcionalidad testean
2. **Arrange-Act-Assert**: Organiza los tests en estas tres secciones
3. **Un concepto por test**: Cada test debe verificar una sola funcionalidad
4. **Mocks mínimos**: Solo mockea lo necesario para el test
5. **Tests independientes**: Cada test debe poder ejecutarse independientemente

## Debugging Tests

Para debuggear tests:
```bash
# Ejecutar un test específico
npm test -- ProductCard.test.tsx

# Ejecutar tests con verbose output
npm test -- --verbose

# Ejecutar tests sin cache
npm test -- --no-cache
```
