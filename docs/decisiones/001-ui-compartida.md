# 001: Librería de UI compartida entre web y móvil

**Estado:** aceptada (2026-12-04)

## Contexto
Queremos una sola librería de componentes para Next.js (web) y Expo (móvil), sin perder Server Components ni Server Actions de Next. Si no fuera posible, se aceptaban UIs separadas con lógica compartida.

## Opciones evaluadas
| Opción | A favor | En contra |
|---|---|---|
| **Tamagui v3** | Componentes universales; en web genera DOM + CSS sin react-native-web; funciona con Turbopack y Metro sin plugin (el compilador es opcional); tokens y temas tipados | Convenciones propias (v3: tokens sin `$`, solo shorthands como `p`, `bg`, `items`); curva de aprendizaje |
| gluestack-ui + NativeWind | Sintaxis Tailwind, componentes copiables | NativeWind 4 requiere Tailwind v3 mientras Next 16 trae Tailwind v4; NativeWind 5 aún en RC; en web depende de react-native-web |
| UIs separadas (Tailwind en web, NativeWind en móvil) | Cada plataforma con su herramienta nativa | Duplicar cada componente |

## Decisión
Tamagui v3 en `packages/ui`. Las páginas de Next siguen siendo Server Components; los componentes de Tamagui se usan desde ellas (los interactivos viven en archivos `"use client"`). La lógica sensible corre en Server Actions.

## Consecuencias
- `apps/web/next.config.ts` transpila `@munin/*` y Tamagui, y aliasa `react-native` a `react-native-web` por si alguna dependencia lo importa.
- Para producción se puede agregar luego `@tamagui/cli` (`tamagui build`) para extraer CSS y optimizar.
- Si Tamagui diera problemas, la salida es mantener `@munin/core` compartido y separar la UI por plataforma.
