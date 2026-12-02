# Build — Rediseño del sitio principal

Revisión 2 (reemplaza la primera versión, que el dueño encontró muy parecida a la actual).

## Archivos tocados
- `src/components/journey/scene.ts` (nuevo): escena three.js: globo de puntos con atmósfera, personas (equipo y clientes) y arcos desde el polo sur; capas de modelos, Kaelux y sistemas; partículas que suben y entran al globo; pulso; cámara por etapas.
- `src/components/journey/Journey.tsx` (nuevo): hero + recorrido de cinco pantallas sobre un canvas sticky; calcula la etapa según el scroll.
- `src/components/Frame.tsx`, `CtaArrow.tsx` (nuevos); `SectionLabel.tsx` (de la primera versión).
- `src/components/Hero.tsx`, `LayerDiagram.tsx`: eliminados (su contenido pasó a `Journey`).
- `src/app/page.tsx`: `Journey` en lugar de `Hero`.
- `src/app/globals.css`: tokens, píldoras, marco y celdas con cruces, estados del recorrido, `@layer components`.
- `Header`, `Problem`, `Methodology`, `Philosophy`, `ModelAgnostic`, `IdealClient`, `Process`, `CTA`, `Footer`: nuevo diseño. Texto sin cambios salvo lo de `copy.md` (y los números de Process pasan de 01–04 a 1–4).
- `package.json`: `three`, `@types/three`.

## Decisiones
- El hero y el diagrama son una sola pieza: el globo del hero es la capa superior del diagrama, y el scroll lo descompone. Responde al pedido de "globo con usuarios, perspectiva global, capas explicadas al bajar".
- Recorrido de arriba hacia abajo (personas → modelos → Kaelux → sistemas) porque la cámara baja con el scroll; el cierre muestra el flujo completo hacia arriba.
- De la referencia se tomó el clima (horizonte brillante, página enmarcada con "+", píldoras), no su contenido ni su layout de producto.
- Se mantienen paleta, Exo 2, logo y orden de secciones (brief).
- IdealClient: los números 01–04 se cambiaron por marcas de verificación (no es una secuencia); el número queda para lectores de pantalla.

## Referencia actualizada
- `ops/_shared/sistema-de-diseno.md`: reescrito.
- `ops/_shared/mapa-del-sitio.md`: hero y recorrido.
- `ops/_shared/marca-y-voz.md`: regla de etiquetas (primera versión).

## Verificación
- `npm run lint`: pass
- `npm run build`: pass
- Revisión visual: capturas con Chromium headless (WebGL por software) en escritorio 1440×900 y móvil 390×844, en cada etapa del recorrido y cada sección, más `prefers-reduced-motion`. Se corrigieron: globo del hero tapando el texto, brillo excesivo, globo mirando de lado, escena tapada por el texto en móvil, cruces recortadas. Falta verlo en un navegador real con GPU y en Safari/Firefox (04_publicar).

## Despliegue en Cloudflare Workers (2026-12-02)

El sitio deja de publicarse como archivos estáticos: la lista de espera (Server Action), el redirect `/agro` → `/agroindex-mcp` y `next/image` necesitan servidor. Ahora corre como Worker con OpenNext (`@opennextjs/cloudflare`).

- `wrangler.jsonc` (nuevo): Worker, `nodejs_compat`, assets en `.open-next/assets`. El `name` debe coincidir con el Worker que ya existe en Cloudflare.
- `open-next.config.ts` (nuevo): sin caché incremental (todo es estático en el build; no hay ISR).
- `package.json`: `next` y `eslint-config-next` 16.3.5 → 16.4.6 (OpenNext 1.20 exige `>=16.4.5`); `@opennextjs/cloudflare`, `wrangler`; scripts `preview` y `deploy`.
- `next.config.ts`: `images.unoptimized` (el Worker no optimiza imágenes).
- `.gitignore`: `.open-next/`, `.wrangler/`, `.dev.vars*`.
- Preview local: `npm run preview`. Despliegue: build `npx opennextjs-cloudflare build`, deploy `npx opennextjs-cloudflare deploy`.
- Secretos de la lista de espera en el Worker: `KV_REST_API_URL`, `KV_REST_API_TOKEN` (`npx wrangler secret put …`).

Verificación: `npm run lint` y `opennextjs-cloudflare build` pasan; bundle 2,1 MiB gzip (cabe en el plan gratis, límite 3 MiB). En `opennextjs-cloudflare preview`: `/`, `/proyectos`, `/agroindex-mcp`, sitemap, robots, OG, `llms.txt` y el logo responden 200; `/agro` → 308 a `/agroindex-mcp`; el formulario ejecuta la Server Action en el Worker y, sin secretos, responde el error previsto.
