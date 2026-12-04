# Munin

> Detecta dónde están tus datos personales en internet y solicita su eliminación.

Munin (el cuervo de Odín que recorría el mundo para traerle noticias) busca dónde aparecen tu **correo**, tu **teléfono** y tu **cédula**, y te ayuda a pedir que los borren, apoyándose en la **Ley 1581 de 2012 (Habeas Data)** de Colombia. Empieza en Colombia y luego se extenderá a LATAM.

## Estado

Base del proyecto: monorepo con la app web, la app móvil y los paquetes compartidos. Todavía no hay detectores reales; el escaneo devuelve 0 hallazgos.

Los pendientes conocidos están en el backlog de deuda técnica: [docs/TECH_DEBT.md](docs/TECH_DEBT.md).

## Estructura

```
apps/
  web/       Next.js 16 (App Router, Server Components, Server Actions)
  mobile/    Expo SDK 58 (React Native)
packages/
  core/      Tipos y lógica compartida: validación y normalización de correo,
             teléfono (+57) y cédula; modelo de fuentes, hallazgos y escaneos
  ui/        Librería de componentes compartida web + móvil (Tamagui)
docs/        Decisiones de arquitectura, notas de investigación y deuda técnica
```

## Librería de componentes: Tamagui

Se usa **Tamagui v3** en `packages/ui`, compartida por Next.js y Expo. Por qué:

- **Un solo componente para las dos plataformas.** En web genera DOM + CSS directo (no depende de react-native-web para sus componentes) y en móvil genera vistas nativas.
- **No se pierden capacidades server-side de Next.** Las páginas siguen siendo Server Components y la lógica sensible corre en Server Actions (ver `apps/web/src/app/actions.ts`). Solo los componentes interactivos son `"use client"`, que es lo mismo que pasaría con cualquier librería de UI.
- **Independiente de Tailwind.** La alternativa principal, gluestack-ui + NativeWind, hoy amarra a versiones distintas de Tailwind en web (v4) y nativo (NativeWind 4 usa Tailwind v3; NativeWind 5 sigue en RC).
- **Compilador opcional.** Funciona en runtime sin configuración extra con Turbopack y Metro; el compilador de Tamagui se puede agregar después para optimizar.

**Patrón:** no solo se comparten botones; los componentes grandes (como `ScanForm`) están en `packages/ui/src/features/` y son solo presentación, con el estado y los callbacks por props. Next los envuelve en sus páginas y llama a Server Actions; Expo los envuelve en sus pantallas y llama a la API.

Más detalle en [docs/decisiones/001-ui-compartida.md](docs/decisiones/001-ui-compartida.md).

## Requisitos y comandos

Node 22+ y pnpm 10.

```bash
pnpm install
pnpm dev:web       # http://localhost:3000
pnpm dev:mobile    # Expo (escanea el QR con Expo Go o usa un emulador)
pnpm test          # pruebas de packages/core
pnpm typecheck
pnpm build
pnpm check         # typecheck + test + build: córrelo antes de abrir o mergear un PR
```

No hay CI en GitHub Actions: es un proyecto personal y todo (verificaciones y builds de Android/iOS) se corre localmente para no tener costos.

## Plan por fases

Se priorizan **APIs y fuentes gratuitas**.

### Fase 0: Investigación de fuentes en Colombia
- Inventario de dónde aparecen datos personales: filtraciones (Have I Been Pwned), buscadores (Google, Bing), directorios y buscadores de personas, apps de identificación de llamadas, registros públicos (RUES, SECOP, Rama Judicial, Procuraduría, etc.), redes sociales y bases comerciales.
- Para cada fuente: qué datos expone, con qué identificador se consulta, si tiene API gratuita, términos de uso y cómo se pide la eliminación.
- Resultado: catálogo en `packages/core` usando el tipo `SourceDefinition`.

### Fase 1: MVP de detección (web)
- Escaneo **manual y único** por correo, teléfono y cédula.
- Detectores por fuente ejecutados en el servidor (Server Actions / route handlers), con resultados como `Finding`.
- **Éxito:** encontrar dónde están los datos de Sebastian en los tres casos (correo, teléfono, cédula).

### Fase 2: Eliminación asistida
- Generación de **solicitudes formales de Habeas Data** (Ley 1581 / Decreto 1377) dirigidas al responsable del tratamiento, con seguimiento de plazos legales.
- **Formularios de exclusión** automatizados donde existan.
- Solicitudes de **desindexación en Google** (herramienta de eliminación de resultados con información personal).
- Seguimiento del estado de cada solicitud.

### Fase 3: Cuentas, cifrado y móvil
- Cuentas de usuario y autenticación.
- Cifrado de los datos personales guardados (en reposo y en tránsito), mínima retención.
- App móvil conectada al mismo backend.

### Fase 4: Producto freemium y LATAM
- **Gratis:** escaneo y eliminación manual con límite de solicitudes.
- **Pago:** escaneos periódicos y eliminación automatizada.
- Expansión a otros países de LATAM con su marco legal de protección de datos.

## Privacidad

Este proyecto maneja datos sensibles. Reglas desde el día uno:
- Nunca registrar en logs identificadores completos; usar `maskIdentifier`.
- Las llaves de APIs y las consultas a fuentes externas viven solo en el servidor.
- No guardar datos de escaneos sin cifrar (a partir de la fase 3).
