<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:front-workflow -->
## Front workflow — obligatorio mientras el perfil software-eng-front esté activo

Este repo es trabajo de front. Todo cambio que toque UI (componentes, CSS,
rutas, copy renderizado) debe pasar por las skills del perfil front:

1. **Antes de construir**: `ui-ux-pro-max` (búsqueda de estilos/motion) y
   `21st` (`find` + `taste_recall`) para referencias. Ningún patrón nuevo
   sin referencia que lo respalde.
2. **Durante**: principios de `frontend-design` / `impeccable` y
   `react-best-practices` para código React. Builds UI grandes se delegan
   al subagente `frontend-expert` (.opencode/agents/frontend-expert.md).
3. **Después**: audit `unslop` sobre screenshots reales, `21st check` sobre
   los archivos cambiados, y fixes solo de findings probados.

Si las skills del perfil no están en la lista disponible de la sesión, decirlo
y parar antes de escribir UI: no se envía trabajo de front sin el workflow.
<!-- END:front-workflow -->
