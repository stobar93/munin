# Deuda técnica

Backlog de pendientes conocidos. Sirve para ir cerrando cosas que se dejaron para después y para que nada se pierda entre tareas.

## Cómo usarlo

- **Al terminar un trabajo**, agrega aquí lo que quedó pendiente, se aplazó o se descubrió y no se arregló.
- **Al cerrar una entrada**, cambia su estado a `Hecha` y pon el PR que la cerró. No la borres: sirve de historial.
- Los ids son consecutivos (`TD-001`, `TD-002`...) y no se reutilizan.

| Campo | Valores |
| --- | --- |
| Plataforma | `Web`, `Móvil`, `Android`, `iOS`, `Core`, `UI`, `Repo`, `Todas` |
| Prioridad | `Alta` (bloquea una fase o afecta datos sensibles), `Media` (afecta la experiencia o la calidad), `Baja` (cuando haya tiempo) |
| Estado | `Pendiente`, `En curso`, `Hecha`, `Descartada` |

## Pendientes

| Id | Descripción | Plataforma | Prioridad | Estado |
| --- | --- | --- | --- | --- |
| TD-001 | El campo de correo no muestra el placeholder `tu@correo.com` en Android (en web sí sale). Revisar `Field` en `packages/ui/src/components.tsx` y cómo llega `placeholder` / `placeholderTextColor` al `TextInput` nativo. | Android | Media | Pendiente |
| TD-002 | La app móvil valida el dato en el teléfono y devuelve 0 hallazgos sin llamar al backend (`apps/mobile/App.tsx`). Conectarla a la misma API que la web cuando exista (fase 3). | Móvil | Alta | Pendiente |
| TD-003 | La app móvil no se ha probado en un teléfono físico, solo en emulador/Expo. Probar en Android e iOS reales (fuentes, teclado, movimiento, safe area). | Móvil | Media | Pendiente |
| TD-004 | El repositorio es público y el producto manejará datos sensibles (decisión de Sebastian). Antes de guardar datos reales o llaves: revisar que nada sensible quede en el historial, activar secret scanning y reconsiderar si debe pasar a privado. | Repo | Alta | Pendiente |
| TD-006 | Las pruebas solo cubren `packages/core` (identificadores). No hay pruebas de la Server Action `scan` (`apps/web/src/app/actions.ts`) ni de los componentes de `packages/ui`. | Todas | Media | Pendiente |
| TD-007 | Solo `apps/web` tiene script `lint`; `apps/mobile`, `packages/ui` y `packages/core` no tienen linter, así que `pnpm lint` no los revisa. | Repo | Baja | Pendiente |
| TD-008 | `apps/mobile/AGENTS.md` (plantilla de Expo) pide usar Expo Router con rutas en `src/app/`, pero la app es una sola pantalla en `App.tsx`. Decidir: adoptar Expo Router cuando haya más pantallas o ajustar la guía. | Móvil | Baja | Pendiente |
| TD-009 | Hay archivos `__pycache__/*.pyc` versionados en `.claude/skills/ui-ux-pro-max/scripts/` y `.gitignore` no excluye `__pycache__/`. Quitarlos del repo e ignorarlos. | Repo | Baja | Pendiente |
| TD-010 | La Server Action `scan` no tiene límite de solicitudes. Cuando llame a detectores reales (fase 1) necesita rate limiting para no agotar cuotas de APIs gratuitas ni permitir abuso. | Web | Media | Pendiente |
| TD-011 | Verificar en local lo que la nube no pudo probar (el proxy bloqueó los hosts): campos de SECOP II en `datos.gov.co` (¿trae el documento del proveedor persona natural?), respuesta real de XposedOrNot, cuota de la API pública de LeakCheck y si Google "Resultados sobre ti" funciona en Colombia. Ver `docs/research/fuentes-colombia.md`. | Core | Media | Pendiente |

## Cerradas

| Id | Descripción | Plataforma | PR |
| --- | --- | --- | --- |
| TD-005 | Descartada: no se usará CI en GitHub Actions para evitar costos (proyecto personal, decisión de Sebastian). Las verificaciones corren localmente con `pnpm check` (`typecheck`, `test` y `build`) antes de abrir o mergear un PR. | Repo | #5 |
