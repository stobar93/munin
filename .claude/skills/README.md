# Skills de diseño frontend

Skills recomendadas en el "kit de diseño" de tododeia.com, revisadas y copiadas aquí para que
cualquier sesión de Claude Code en este repo las tenga. Son contenido de terceros: se revisó
cada `SKILL.md` y los scripts antes de agregarlos.

| Skill | Para qué | Origen (commit) | Licencia |
|---|---|---|---|
| `frontend-design` | Decidir dirección visual, tipografía y paleta antes de escribir código | [anthropics/skills](https://github.com/anthropics/skills) `6e83444` | Apache 2.0 |
| `ui-ux-pro-max` | Base de datos local de estilos, paletas, fuentes y reglas UX. `python3 scripts/search.py "<consulta>" --design-system` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) `0cc7527` | MIT |
| `emil-design-eng` | Criterio de Emil Kowalski para pulir interacciones | [emilkowalski/skills](https://github.com/emilkowalski/skills) `f2a50de` | MIT |
| `animate` | Construir animaciones en web | ídem | MIT |
| `animate-expo` | Construir animaciones en Expo con Reanimated | ídem | MIT |
| `review-animations` | Revisar animaciones existentes | ídem | MIT |
| `web-design-guidelines` | Auditoría de accesibilidad, foco, formularios y movimiento (reglas incluidas, sin red) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) `5a37a63` | MIT |
| `react-native-skills` | Buenas prácticas de React Native (listas, animaciones, monorepo) | ídem | MIT |

## Qué se dejó fuera
- **huashu-design**: hace prototipos HTML, presentaciones y videos MP4, y su propia descripción
  dice que no aplica a apps web de producción. Pesa 89 MB (audio, demos) y trae scripts que
  llaman APIs de ByteDance. No aporta a la UI de Munin.
- De `ui-ux-pro-max` se quitaron `scripts/tests/` y `scripts/validate_data.py` (solo sirven
  para mantener la skill). Los scripts que quedan usan solo la librería estándar de Python y
  leen los CSV locales.
- De las 20 skills de Emil Kowalski se tomaron las 4 que aplican a este stack.

## Actualizar
Clona el repo de origen, revisa el diff de la carpeta de la skill y cópiala encima. Anota el
nuevo commit en esta tabla.
