# Brief — Página de proyectos y menú Proyectos

> Pedido del dueño del repo (2026-12-02): "crear una página intermedia 'projects' entre el home y el sitio de AgroIndex, para ir agregando más proyectos, y que la opción 'Projects' del menú sea desplegable para ver la lista sin entrar a la página". Decisiones provisionales marcadas ⚑, para confirmar en el PR.

## Objetivo
Dar a los productos propios de Kaelux un lugar que escale: hoy hay uno (AgroIndex MCP) y vendrán más. El header ya no puede sumar un enlace por producto.

## Tipo
página nueva + cambio de sección (navegación)

## Alcance
- Ruta nueva: `/proyectos` ⚑ (en español, como el resto del sitio).
- `Header`: el enlace "AgroIndex" se reemplaza por **Proyectos**, un menú desplegable con la lista de proyectos y "Ver todos los proyectos". Aparece en todas las páginas (home, `/proyectos`, `/agroindex-mcp`).
- `Footer`: el enlace a AgroIndex MCP se reemplaza por "Proyectos".
- `src/app/sitemap.ts`, `public/llms.txt`.
- La página de AgroIndex MCP pasa de `/agro` a **`/agroindex-mcp`** (pedido del dueño, 2026-12-02), con redirección permanente desde `/agro` para no romper enlaces ya compartidos.
- Lista única de proyectos en `src/lib/projects.ts`: agregar un proyecto ahí lo muestra en la página, el menú y el sitemap.

## A quién va dirigido
Quien llega al sitio de Kaelux y quiere ver qué ha construido; quien viene de un producto y quiere ver los demás.

## CTA
Principal: **Ver proyecto** (cada tarjeta). Cierre de página: **Agendar diagnóstico** ("lo mismo, sobre los datos de tu empresa").

## Cómo sabremos que funcionó
Visitas a cada producto que llegan desde `/proyectos` o desde el menú.

## Fuera de alcance
- Anidar la página de AgroIndex bajo `/proyectos/…`.
- Menú en móvil: el header no tiene navegación en móvil hoy (ni para las anclas); se queda así. En móvil se llega a `/proyectos` desde el footer.
- Imágenes o capturas por proyecto.

## Dependencias
Ninguna externa. Vive sobre el rediseño ([registro](../2026-12-rediseno-sitio/CONTEXT.md)) y la página de agro ([registro](../2026-12-agro-mcp-waitlist/CONTEXT.md)), ambos sin commit.

## Preguntas abiertas
Resueltas provisionalmente (⚑). Para confirmar en el PR: ruta `/proyectos`, sin menú móvil.
