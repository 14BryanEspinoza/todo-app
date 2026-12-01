# Todo App

[![CI](https://github.com/14BryanEspinoza/todo-app/actions/workflows/ci.yml/badge.svg)](https://github.com/14BryanEspinoza/todo-app/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://todo-app-seven-mu-97.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> Gestor de tareas moderno construido con **React 19**, **TypeScript** y **Tailwind CSS v4**: filtros inteligentes, búsqueda sin acentos, prioridades, fechas de vencimiento, tema claro/oscuro, respaldos JSON y persistencia en `localStorage` validada con **Zod**.

![Preview](public/og-image.png)

---

## 🌐 Demo en vivo

**<https://todo-app-seven-mu-97.vercel.app/>**

---

## 🚀 Inicio rápido

```bash
pnpm install   # instalar dependencias
pnpm dev       # desarrollo local → http://localhost:5173
pnpm preview   # previsualizar el build
```

**Verificación** — los checks de CI deben pasar en `0`:

```bash
pnpm exec tsc -b               # Type check (TypeScript)
pnpm lint --max-warnings=0     # ESLint
pnpm exec prettier --check .   # Prettier
pnpm build                     # Build de producción
```

> **Entorno requerido:** Node 22 y pnpm 12 (`packageManager` en `package.json`).

---

## ✨ Características

- **Gestión completa de tareas** — creación con prioridad (`low`, `medium`, `high`) y fecha de vencimiento opcional, edición inline (`Enter` guarda, `Escape` cancela) y botón dedicado de edición.
- **Deshacer eliminaciones** — toast de 5 segundos (pausable con hover o foco) para revertir tanto el borrado individual como la limpieza de completadas.
- **Filtros, búsqueda y ordenamiento** — vistas por `todas`, `activas`, `completadas` y `vencidas`; búsqueda insensible a acentos y mayúsculas; orden por recientes, prioridad o fecha de vencimiento.
- **Estadísticas y barra de progreso** — contadores en tiempo real (totales, completadas, pendientes) y progreso porcentual visual en el panel lateral.
- **Persistencia segura y migración** — almacenamiento versionado en `localStorage` (`todo-app/tasks:v2`) con migración automática `v1 → v2` y validación estricta con **Zod**.
- **Sincronización entre pestañas** — actualización en tiempo real mediante el evento `storage` del navegador.
- **Respaldos JSON y datos de ejemplo** — exportación e importación de archivos `.json` validados con Zod, más cargador de tareas de ejemplo en el estado vacío inicial.
- **Atajos de teclado** — `/` o `Ctrl/Cmd + K` para enfocar la búsqueda y `n` para ir directo al campo de nueva tarea.
- **Tema claro y oscuro** — detección automática de preferencia del sistema (`prefers-color-scheme`) y aplicación antes del primer render para evitar parpadeos.

---

## 📁 Estructura del proyecto

```text
src/
├── components/
│   ├── Atoms/          # Button, Input, Time, Badged, Link
│   ├── Molecules/      # AddTask, BackupActions, Filters, SearchBar, Statistics, TaskItem, UndoToast...
│   └── Organisms/      # Aside, Header, TaskList, Footer
├── context/            # ThemeContext, ThemeProvider y useTheme en archivos separados (Fast Refresh)
├── hooks/              # useTasks: reducer, persistencia y sincronización entre pestañas
├── models/             # Tipos TypeScript y esquemas Zod (taskSchema, storedTasksSchema)
├── reducers/           # tasksReducer: función pura y exhaustiva con acciones tipadas
├── utils/              # Storage, migración, ordenamiento, búsqueda, formato de fechas y datos demo
├── App.tsx             # Estado de filtros, búsqueda, atajos de teclado y undo
├── main.tsx            # Punto de entrada
└── style.css           # Tokens de Tailwind CSS v4, gradientes y micro-animaciones
public/
├── favicon.png
└── og-image.png        # Imagen Open Graph / Twitter Card
```

---

## 🛠️ Comandos

```bash
# Instalar dependencias (pnpm)
pnpm install

# Desarrollo local
pnpm dev

# Build de producción (tsc -b + vite build)
pnpm build

# Preview del build local
pnpm preview

# Linter
pnpm lint

# Formateo completo
pnpm format
```

---

## 🌐 Despliegue y CI

- **CI** (`.github/workflows/ci.yml`) — ejecuta `tsc -b`, `eslint --max-warnings=0`, `prettier --check .` y `pnpm build` en cada push y PR a `main`.
- **Vercel** — despliegue continuo conectado al repositorio con `vercel.json` configurado para headers de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) y caché inmutable para `/assets/*`.

URL final: **<https://todo-app-seven-mu-97.vercel.app/>**

---

## 🧠 Decisiones de diseño

- **Estado en reducer puro (`tasksReducer`)**: maneja `task/add`, `task/toggle`, `task/update`, `task/remove`, `task/restore`, `task/clear-completed` y `task/replace` con verificación exhaustiva en TypeScript.
- **Sin sobrescritura accidental en mount**: `useTasks` no escribe en `localStorage` durante el primer render, evitando destruir datos corruptos o pendientes de migración antes de una acción real del usuario.
- **Validación compartida con Zod**: formularios (`taskSchema`) y almacenamiento (`storedTasksSchema`) validan de forma estricta la estructura de las tareas.
- **Tokens CSS-first**: colores, sombras y brillos ambientales viven en `@theme` y `[data-theme='light']` dentro de `src/style.css`.

---

## ♿ Accesibilidad

- **Anillos de enfoque visibles** (`:focus-visible`) en toda la interfaz y retorno automático del foco a la lista al eliminar tareas.
- **Lectores de pantalla**: avisos con `role="status"` y `aria-live="polite"`, etiquetas `sr-only` para tareas vencidas (`"Vencida"`) y botones con `aria-label` descriptivo.
- **`prefers-reduced-motion`**: animaciones y transiciones se reducen automáticamente si el sistema lo solicita.
- **Responsive desde 375 px**: diseño fluido en móvil y panel lateral colapsable en escritorio.

---

## 🔧 Stack técnico

| Herramienta         | Versión | Uso                                                         |
| ------------------- | ------- | ----------------------------------------------------------- |
| React               | 19.x    | Interfaz de usuario y estado                                |
| TypeScript          | 5.8     | Tipado estricto                                             |
| Vite                | 8.x     | Servidor de desarrollo y bundler                            |
| Tailwind CSS        | 4.x     | Estilos utility-first y design tokens (`@tailwindcss/vite`) |
| Zod                 | 4.x     | Validación de formularios, backups y `localStorage`         |
| react-icons         | 5.x     | Iconografía                                                 |
| ESLint + Prettier   | 10 / 3  | Linting y formateo automático                               |
| Husky / lint-staged | 9 / 17  | Hooks de pre-commit                                         |

---

## 📝 Licencia

MIT — libre para uso personal y educativo. Autor: [14BryanEspinoza](https://github.com/14BryanEspinoza).
