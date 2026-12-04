# Munin: guía para agentes

- Monorepo pnpm + Turborepo. Idioma del producto y los textos: español.
- `packages/core`: lógica pura sin dependencias de UI; importa con extensión `.ts`. Pruebas con `node --test`.
- `packages/ui`: Tamagui **v3**. Tokens sin `$` (`p: "4"`, `bg: "background"`, `color: "color-11"`) y solo shorthands (`p`, `bg`, `items`, `self`, `rounded`, `maxW`...). Tamaños de componente: `xs | sm | md | lg | xl`.
- `apps/web`: Next.js 16; lee `apps/web/AGENTS.md`. Datos y llaves sensibles solo en Server Actions / servidor.
- `apps/mobile`: Expo; lee `apps/mobile/AGENTS.md`. Instala con `npx expo install` (o la versión de `expo/bundledNativeModules.json`).
- Nunca registres identificadores completos: usa `maskIdentifier`.
- Antes de terminar: `pnpm typecheck && pnpm test && pnpm build`.
- Patrón de UI: los componentes grandes (formularios, listas de resultados, pantallas) viven en `packages/ui/src/features/` y son **solo presentación**: reciben estado y callbacks por props. Las páginas de Next (vía Server Actions) y las pantallas de Expo los envuelven y hacen las llamadas a la API. Ejemplo: `ScanForm` + `apps/web/src/app/_components/scan-form.tsx` + `apps/mobile/App.tsx`.
