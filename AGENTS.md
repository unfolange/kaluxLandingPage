<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Kaelux — sitio web (kaelux-ai.com)

Landing de Kaelux en Next.js. Todo cambio o página nueva pasa por el flujo de trabajo en `ops/` y sale como un PR.

## Dónde vive cada cosa

| Carpeta | Qué contiene |
|---|---|
| `src/` | el código del sitio (Next.js, App Router) |
| `public/` | archivos estáticos, incluido `llms.txt` |
| `ops/` | el flujo de cambios: [ops/CONTEXT.md](ops/CONTEXT.md) |
| `ops/_shared/` | referencia estable: marca, redacción, posicionamiento, diseño, contacto, mapa del sitio, SEO |
| `ops/cambios/` | un registro por cambio o página nueva; índice en `ops/cambios/_index.md` |
| `design-reference/` | tablero de marca original (imagen) |

## Qué hacer según la tarea

| Si | Ve a | Detente en |
|---|---|---|
| llega un cambio o una página nueva | [01_brief](ops/stages/01_brief/CONTEXT.md) | aprobación del brief |
| un cambio ya está en curso | el `CONTEXT.md` del cambio en `ops/cambios/` → la etapa de su `status` | la revisión de esa etapa |
| piden el estado | `python -I ops/_tools/index.py ops/cambios`, luego lee `ops/cambios/_index.md` | informar lo que existe |
| escribir o tocar texto visible | [ops/_shared/redaccion.md](ops/_shared/redaccion.md) antes de escribir | `grep` de rayas limpio |
| arreglo trivial (un typo, un link) | edita directo, `npm run lint` y PR; sin registro | revisión del PR |

## La regla

Nada pasa a la siguiente etapa hasta que la anterior tenga su aprobación anotada en el registro del cambio.
