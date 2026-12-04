# Munin: guía para agentes

- Monorepo pnpm + Turborepo. Idioma del producto y los textos: español.
- `packages/core`: lógica pura sin dependencias de UI; importa con extensión `.ts`. Pruebas con `node --test`.
- `packages/ui`: Tamagui **v3**. Tokens sin `$` (`p: "4"`, `bg: "background"`, `color: "color-11"`) y solo shorthands (`p`, `bg`, `items`, `self`, `rounded`, `maxW`...). Tamaños de componente: `xs | sm | md | lg | xl`.
  - Estados y breakpoints van **por propiedad** (no existen `hoverStyle`, `pressStyle`, `enterStyle` ni `$md`): `bg={{ default: "iris-9", hover: "iris-10" }}`, `scale={{ default: 1, press: 0.97 }}`, `opacity={{ default: 1, enter: 0 }}`, `p={{ default: "5", md: "7" }}`.
  - `lineHeight` siempre en px (`"24px"`): un número sin unidad en web es un multiplicador.
  - Las vistas no son `position: relative` por defecto en web: ponlo en el padre de cualquier hijo `absolute`.
  - Colores de marca en `src/theme.ts` (escalas `iris-1..12`, `brillo-*`, `alerta-*`). Movimiento en `src/motion.ts` (presets `press`, `quick`, `move`, `enter`); web usa CSS y móvil Reanimated (`animations.ts` / `animations.native.ts`).
- Diseño: usa las skills de `.claude/skills` (ver su README). Antes de entregar UI, audita con `web-design-guidelines` y revisa el movimiento con `review-animations`.
- `apps/web`: Next.js 16; lee `apps/web/AGENTS.md`. Datos y llaves sensibles solo en Server Actions / servidor.
- `apps/mobile`: Expo; lee `apps/mobile/AGENTS.md`. Instala con `npx expo install` (o la versión de `expo/bundledNativeModules.json`).
- Nunca registres identificadores completos: usa `maskIdentifier`.
- Antes de terminar: `pnpm typecheck && pnpm test && pnpm build`.
- Deuda técnica: el backlog está en `docs/TECH_DEBT.md`. Al terminar un trabajo, agrega lo que quede pendiente y marca como `Hecha` (con el PR) lo que cierres.
- Patrón de UI: los componentes grandes (formularios, listas de resultados, pantallas) viven en `packages/ui/src/features/` y son **solo presentación**: reciben estado y callbacks por props. Las páginas de Next (vía Server Actions) y las pantallas de Expo los envuelven y hacen las llamadas a la API. Ejemplo: `ScanForm` + `apps/web/src/app/_components/scan-form.tsx` + `apps/mobile/App.tsx`.
