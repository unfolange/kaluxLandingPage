# Build — Página de proyectos y menú Proyectos

## Archivos tocados
- `src/lib/projects.ts` (nuevo): lista de proyectos, `PROJECTS_PATH`, etiquetas de estado.
- `src/app/proyectos/page.tsx` (nuevo): la página, con metadatos y JSON-LD `CollectionPage` + `ItemList`.
- `public/AgroIndex-MCP-logo.png` (agregado por el dueño): logo de AgroIndex MCP, 2172×724.
- `src/components/ProjectsMenu.tsx` (nuevo, cliente): el desplegable del header.
- `src/components/Header.tsx`: quita el enlace a AgroIndex; el menú Proyectos va siempre después de `nav`.
- `src/components/Footer.tsx`: "AgroIndex MCP" → "Proyectos".
- `src/app/sitemap.ts`: agrega `/proyectos` y genera las rutas de los proyectos desde la lista.
- `src/lib/agro.ts`: quita `AGRO_SHORT_NAME`, que solo usaba el header; `AGRO_PATH` pasa a `/agroindex-mcp`.
- `src/app/agro/` → `src/app/agroindex-mcp/` (página y Server Action).
- `next.config.ts`: redirección permanente (308) `/agro` → `/agroindex-mcp`.
- `src/lib/waitlist.ts`, `src/app/globals.css`: comentarios con la ruta nueva.
- `public/llms.txt`: enlace a `/proyectos`; URL de AgroIndex MCP actualizada.

## Decisiones
- **Logo opcional por proyecto** (`logo` en `PROJECTS`): banner ~3:1 arriba de la tarjeta, con `next/image` (el PNG de 1,5 MB se sirve como WebP de ~25 KB). Decorativo (`alt=""`), porque el nombre ya está en el `<h3>`; enlaza al proyecto sin entrar en el orden del teclado. Sin `preload`: está debajo del hero.
- **Celda de relleno**: con un número impar de proyectos, la retícula de dos columnas dejaba un hueco del color de las líneas (`.cells` dibuja las líneas con su fondo). Se llena con "Más proyectos en camino"; desaparece sola al llegar a un número par.
- **Nombre con logo**: si el proyecto tiene logo, el `<h3>` queda `sr-only` (el logo ya muestra el nombre).
- **Una sola lista** (`PROJECTS`): página, menú y sitemap leen de ahí; un proyecto nuevo es una entrada más (y su página).
- **El menú se abre** al pasar el mouse, y con clic/Enter en táctil y teclado; se cierra con Escape (devuelve el foco al botón), clic afuera o al salir el foco. `aria-expanded` + `aria-controls`; el panel usa `hidden` cuando está cerrado.
- **Panel** con esquinas de 2px (estructura) y fondo `panel`: sigue el sistema de diseño. Usa tokens, así que en `/agroindex-mcp` toma el verde de `.theme-agro`.
- AgroIndex MCP vive en `/agroindex-mcp`; `/agro` redirige con 308 (los enlaces y la indexación vieja siguen funcionando).

## Referencia actualizada
- `ops/_shared/mapa-del-sitio.md`: ruta `/proyectos`, secciones, navegación.
- `ops/_shared/sistema-de-diseno.md`: patrón del menú desplegable; `ProjectsMenu` en componentes.
- `ops/_shared/posicionamiento.md`: la tabla de productos apunta a `/proyectos`, a `src/lib/projects.ts` y a `/agroindex-mcp`.
- `ops/_shared/contacto-y-enlaces.md`: ruta nueva.
- `ops/cambios/2026-12-agro-mcp-waitlist/copy.md`: canonical y URL de `llms.txt`.

## Verificación
- `npm run lint`: pass
- `npm run build`: pass (`/proyectos` y `/agroindex-mcp` estáticos; sitemap con `/`, `/proyectos`, `/agroindex-mcp`; `/agro` responde 308 a `/agroindex-mcp`)
- Revisión visual en navegador: pendiente (no se hizo en esta sesión).
