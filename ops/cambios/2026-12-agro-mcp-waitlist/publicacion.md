# Publicación — Agro Commodity MCP con lista de espera

- PR: pendiente (sin commit: el cambio vive en el árbol de trabajo junto al rediseño, que tampoco tiene commit)
- Preview: local (`npm run build && npm run start`, abrir `/agro`)

Pre-checklist hecho en la sesión desatendida; la revisión del preview y la aprobación son de quien revisa el PR.

## Bloqueos antes del merge
- [ ] Almacenamiento en producción: variables `KV_REST_API_URL` + `KV_REST_API_TOKEN` (o las `UPSTASH_REDIS_REST_*`) como secretos del Worker de Cloudflare (`npx wrangler secret put …`). Sin ellas el formulario responde con error.
- [ ] Probar un registro real contra Redis en el preview.
- [ ] `CONTACT_EMAIL` real (hoy es un placeholder y la autorización de datos lo usa para pedir el borrado).
- [ ] Política de tratamiento de datos publicada (Ley 1581 de 2012) y enlazada desde la casilla de autorización.
- [x] Nombre público: **AgroIndex MCP** (decidido 2026-12-02). Ruta `/agro` sin cambios.

## Checklist

### Toda página nueva
- [x] `export const metadata` propio: `title` con la plantilla (`AgroIndex MCP: precios de alimentos para tu IA · Kaelux`), `description` (151 caracteres), `alternates.canonical: /agro`.
- [x] Open Graph y Twitter con título y descripción propios. Imagen OG: usa la del layout global (`/opengraph-image`, la marca Kaelux). Una imagen propia del producto queda como mejora.
- [x] Agregada a `src/app/sitemap.ts`.
- [x] Un solo `<h1>` (verificado en el navegador); `h2` por sección, `h3` en tarjetas y pasos.
- [x] JSON-LD `SoftwareApplication` con `provider` Kaelux, además del `Organization` global.
- [x] Enlazada desde `/`: Header (desde 1024 px) y Footer (todas las pantallas).
- [x] Navegación con `/#ancla` en el Footer; el Header de `/agro` usa sus propias anclas `#…` (están en la misma página) y el logo lleva a `/`.

### Todo cambio de contenido
- [x] `public/llms.txt`: sección "Productos propios".
- [ ] Afirmaciones de fondo: las del producto están marcadas `[NUEVA]` en `copy.md`; al aprobarse pasan a `posicionamiento.md`. El JSON-LD global no cambia (habla de Kaelux, no del producto).
- [x] `src/app/robots.ts` permite todo (`/agro` incluido).
- [x] Sin imágenes raster; el gráfico SVG tiene `aria-label` con los valores y una tabla. Enlaces externos (WhatsApp) con `rel="noopener noreferrer"`.

### Técnico
- [x] `npm run lint` y `npm run build` pasan.
- [ ] Revisado en móvil y escritorio en el preview. *Hecho con Chromium headless a 1440/1024/768/390 px; falta un navegador real y Safari.*
- [x] Sin errores en la consola del navegador (headless).
