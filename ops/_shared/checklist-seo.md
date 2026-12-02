# Checklist SEO / IA — antes de publicar

Lo usa 04_publicar. Se copia a `publicacion.md` del cambio y se marca punto por punto; lo que no aplica se marca `n/a` con el motivo.

## Toda página nueva

- [ ] `export const metadata` propio en su `page.tsx`: `title` (usa la plantilla `%s · Kaelux`), `description`, `alternates.canonical`.
- [ ] Open Graph y Twitter: título y descripción propios; imagen OG si el layout global no sirve.
- [ ] Agregada a `src/app/sitemap.ts`.
- [ ] Un solo `<h1>`; jerarquía de encabezados correcta.
- [ ] JSON-LD adecuado si aplica (p. ej. `SoftwareApplication` o `Product` para un producto), además del `Organization` global.
- [ ] Enlazada desde `/` (Header, Footer o una sección) para que no quede huérfana.
- [ ] Navegación con `/#ancla`, no `#ancla`.

## Todo cambio de contenido

- [ ] `public/llms.txt` refleja el cambio (nuevas páginas, productos, contacto).
- [ ] Si cambió una afirmación de fondo: [posicionamiento](posicionamiento.md), JSON-LD de `src/app/layout.tsx` y `llms.txt` dicen lo mismo.
- [ ] `src/app/robots.ts` sigue permitiendo la ruta.
- [ ] Textos `alt` en imágenes; enlaces externos con `rel="noopener noreferrer"`.

## Técnico

- [ ] `npm run lint` y `npm run build` pasan.
- [ ] Revisado en móvil y escritorio en el preview.
- [ ] Sin errores en la consola del navegador.
