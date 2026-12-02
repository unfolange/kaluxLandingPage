# Mapa del sitio — rutas, secciones y archivos

Lo que existe hoy en `src/`. Actualizarlo es parte del build de cualquier cambio que agregue, quite o reordene rutas o secciones.

## Rutas

| Ruta | Archivo | Notas |
|---|---|---|
| `/` | `src/app/page.tsx` | landing principal |
| `/proyectos` | `src/app/proyectos/page.tsx` | lista de productos propios, leída de `src/lib/projects.ts` |
| `/agroindex-mcp` | `src/app/agroindex-mcp/page.tsx` | AgroIndex MCP (MCP de precios de alimentos) con lista de espera; Server Action en `src/app/agroindex-mcp/actions.ts`. `/agro` redirige aquí (308, en `next.config.ts`) |
| `/opengraph-image` | `src/app/opengraph-image.tsx` | imagen OG generada |
| `/robots.txt` | `src/app/robots.ts` | permite todos los bots; `Content-Signal` |
| `/sitemap.xml` | `src/app/sitemap.ts` | lista `/`, `/proyectos` y cada proyecto de `src/lib/projects.ts` |
| `/llms.txt` | `public/llms.txt` | resumen para agentes de IA, escrito a mano |

Layout global (metadatos, JSON-LD de Organization, fuente): `src/app/layout.tsx`.

## Secciones de `/` (en orden)

| # | Ancla | Componente | Etiqueta |
|---|---|---|---|
| — | — | `src/components/Header.tsx` | navegación + CTAs |
| — | `#top` | `src/components/journey/Journey.tsx` | hero con el globo (escena three.js en `src/components/journey/scene.ts`) |
| — | `#recorrido` | `src/components/journey/Journey.tsx` | la infraestructura, capa por capa: `#personas`, `#modelos`, `#capa-kaelux`, `#sistemas`, `#conectado` |
| 01 | `#problema` | `src/components/Problem.tsx` | EL PROBLEMA |
| 02 | `#metodologia` | `src/components/Methodology.tsx` | CÓMO LO HACEMOS |
| 03 | — | `src/components/Philosophy.tsx` | NUESTRA POSICIÓN |
| 04 | `#model-agnostic` | `src/components/ModelAgnostic.tsx` | SIN ATARTE A UN PROVEEDOR |
| 05 | `#clientes` | `src/components/IdealClient.tsx` | PARA QUIÉN ES |
| 06 | `#proceso` | `src/components/Process.tsx` | CÓMO TRABAJAMOS |
| 07 | `#contacto` | `src/components/CTA.tsx` | EMPECEMOS |
| — | — | `src/components/Footer.tsx` | enlaces, email, redes |

## Secciones de `/proyectos` (en orden)

| # | Ancla | Componente | Etiqueta |
|---|---|---|---|
| — | `#top` | — | hero (pill "Productos propios") |
| 01 | `#lista` | celdas desde `PROJECTS` | PROYECTOS |
| 02 | `#contacto` | — | TU EMPRESA |

## Secciones de `/agroindex-mcp` (en orden)

| # | Ancla | Componente | Etiqueta |
|---|---|---|---|
| — | `#top` | `SeasonPicker` + `WaitlistForm` | hero |
| — | — | `Ticker` | cinta de movimientos |
| 01 | `#mercado` | `MoversChart` | EL MERCADO ESTA SEMANA |
| 02 | `#mercados` | `MarketSpread` | DÓNDE COMPRAR |
| 03 | `#temporadas` | `SeasonCalendar` | CUÁNDO COMPRAR |
| 04 | `#pronosticos` | `ForecastExplorer` | PRONÓSTICOS |
| 05 | `#senal` | `SignalCards` | ¿COMPRO O ESPERO? |
| 06 | `#recetas` | `RecipeCost` | CUÁNTO CUESTA TU RECETA |
| 07 | `#para-quien` | — | PARA QUIÉN ES |
| 08 | `#como-funciona` | — | CÓMO SE USA |
| 09 | `#lista` | `WaitlistForm` | LISTA DE ESPERA |

Componentes en `src/components/agro/`. Datos de los gráficos: `src/lib/agro-data.ts`; nombre y ruta: `src/lib/agro.ts`. Almacenamiento de la lista: `src/lib/waitlist.ts`. La página va envuelta en `.theme-agro` (ver [sistema-de-diseno](sistema-de-diseno.md)).

## Navegación

`Header` recibe `nav`, `logoHref`, `cta` y `whatsappHref`; sin props es el del home. Después de `nav` siempre va el menú desplegable **Proyectos** (`src/components/ProjectsMenu.tsx`), con la lista de `src/lib/projects.ts` y el enlace a `/proyectos`. El `Footer` usa `/#…`, que sirve desde cualquier página, y enlaza a `/proyectos`. Un proyecto nuevo se agrega en `PROJECTS` y aparece en la página, el menú y el sitemap. En una página que no sea `/`, las anclas hacia el home deben ser `/#…`. El header es fijo; las anclas tienen `scroll-margin-top` para no quedar debajo.

Cada sección (salvo el recorrido) usa el componente `src/components/Frame.tsx`.
