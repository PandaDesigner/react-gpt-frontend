# Configuración de Alias en Proyecto Vite + React + TypeScript

Esta guía explica cómo configurar y usar alias de rutas en un proyecto Vite con React y TypeScript para mejorar la organización y legibilidad del código.

## ¿Qué son los Alias?

Los alias son atajos que permiten importar módulos usando rutas más cortas y legibles en lugar de rutas relativas largas.

**Sin alias:**
```typescript
import { Button } from '../../../components/ui/Button';
import { utils } from '../../../../shared/utils';
```

**Con alias:**
```typescript
import { Button } from '@/presentation/components/ui/Button';
import { utils } from '@/shared/utils';
```

## Pasos de Configuración

### 1. Configurar Vite (vite.config.ts)

Edita el archivo `vite.config.ts` en la raíz del proyecto:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@/core': fileURLToPath(new URL('./src/core', import.meta.url)),
      '@/interfaces': fileURLToPath(new URL('./src/interfaces', import.meta.url)),
      '@/presentation': fileURLToPath(new URL('./src/presentation', import.meta.url)),
      '@/utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
      '@/shared': fileURLToPath(new URL('./src/shared', import.meta.url)),
    },
  },
});
```

### 2. Configurar TypeScript (tsconfig.app.json)

Edita el archivo `tsconfig.app.json` para que TypeScript reconozca los alias:

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@/core/*": ["src/core/*"],
      "@/interfaces/*": ["src/interfaces/*"],
      "@/presentation/*": ["src/presentation/*"],
      "@/shared/*": ["src/shared/*"],
      "@/utils/*": ["src/utils/*"]
    }
  },
  "include": ["src"]
}
```

**⚠️ Puntos importantes:**
- `baseUrl` y `paths` deben estar **dentro** de `compilerOptions`
- Cada alias debe tener su correspondiente path mapping
- Los paths deben apuntar a las carpetas correctas

### 3. Estructura de Carpetas Recomendada

```
src/
├── core/                 # Lógica de negocio
│   └── use-cases/
├── interfaces/           # Tipos e interfaces
├── presentation/         # Componentes UI
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   └── router/
├── shared/              # Código compartido
├── utils/               # Utilidades
└── documents/           # Documentación
```

## Uso de los Alias

### Ejemplos de Importación

```typescript
// Componente principal
import ReactGPT from '@/ReactGPT';

// Componentes de presentación
import { Button } from '@/presentation/components/Button';
import { Layout } from '@/presentation/layouts/MainLayout';

// Interfaces y tipos
import { User, ApiResponse } from '@/interfaces';

// Casos de uso
import { getUserData } from '@/core/use-cases/getUserData';

// Utilidades
import { formatDate, validateEmail } from '@/utils';

// Código compartido
import { constants } from '@/shared/constants';
```

### Reglas de Uso

1. **Siempre usar alias para imports entre carpetas diferentes**
2. **Usar rutas relativas solo para archivos en la misma carpeta**
3. **No incluir extensiones de archivo (.tsx, .ts) en los imports**
4. **Mantener consistencia en toda la aplicación**

## Verificación de la Configuración

### 1. Reiniciar el Servidor de Desarrollo

Después de cambiar la configuración:

```bash
# Detener el servidor (Ctrl+C)
# Reiniciar
npm run dev
```

### 2. Verificar que TypeScript Reconoce los Alias

- No debe haber errores de "Cannot find module"
- El autocompletado debe funcionar
- Los imports deben resolverse correctamente

### 3. Probar un Import

Crea un archivo de prueba:

```typescript
// src/test-alias.ts
import ReactGPT from '@/ReactGPT';
import { someUtil } from '@/utils';

console.log('Alias funcionando correctamente');
```

## Solución de Problemas Comunes

### Error: "Cannot find module '@/...' or its corresponding type declarations"

**Causa:** Configuración incorrecta en `tsconfig.app.json`

**Solución:**
1. Verificar que `baseUrl` y `paths` estén dentro de `compilerOptions`
2. Verificar que los paths apunten a las carpetas correctas
3. Reiniciar el servidor de desarrollo
4. Reiniciar el Language Server de TypeScript en el IDE

### Los Alias No Se Resuelven en Build

**Causa:** Configuración incorrecta en `vite.config.ts`

**Solución:**
1. Verificar que los alias estén correctamente definidos
2. Usar `fileURLToPath` y `URL` para rutas absolutas
3. Verificar que las carpetas existan

### Autocompletado No Funciona

**Solución:**
1. Reiniciar el Language Server de TypeScript
2. Verificar configuración de `tsconfig.app.json`
3. Verificar que el IDE esté usando el TypeScript del proyecto

## Beneficios de Usar Alias

✅ **Código más limpio y legible**
✅ **Imports más cortos**
✅ **Fácil refactoring**
✅ **Mejor organización del proyecto**
✅ **Menos errores de rutas**
✅ **Mejor experiencia de desarrollo**

## Comandos Útiles

```bash
# Verificar configuración de TypeScript
npx tsc --noEmit

# Limpiar caché de Vite
npm run dev -- --force

# Verificar build
npm run build
```

---

**Nota:** Esta configuración es específica para proyectos Vite + React + TypeScript. Para otros bundlers (Webpack, Parcel) la configuración puede variar.