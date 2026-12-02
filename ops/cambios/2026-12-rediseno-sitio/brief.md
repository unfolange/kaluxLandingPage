# Brief — Rediseño del sitio principal

> Aprobado 2026-12-02; **revisado el mismo día** tras ver la primera versión (ver `## Revisión 2`).

## Objetivo
Cambiar la vista general de kaelux-ai.com a algo más sofisticado y tecnológico, acorde con una empresa de infraestructura de IA. Dirección visual: una interfaz holográfica tipo HUD (pantalla de datos proyectada), llevada a sitio web, con animaciones interactivas al pasar el mouse, hacer clic y hacer scroll (WebGL con three.js donde aporte), sin perder un layout elegante y fácil de entender.

~~Solo visual~~ (ver Revisión 2): el logo y las secciones se mantienen; el texto puede cambiar sin cambiar el mensaje. Va antes de la página de Agro Commodity MCP para que esa página nazca con el nuevo diseño.

## Revisión 2 (2026-12-02)
La primera versión se veía demasiado parecida a la actual. Nueva dirección, del dueño del repo:
- Referencia visual: un landing oscuro con un globo/horizonte brillante detrás del titular, secciones enmarcadas con cruces "+" en las intersecciones y botones tipo píldora. Se toma como clima y estructura, no se copia.
- El diagrama suma una **capa de usuarios: tu equipo y tus clientes**, sobre un **globo** (perspectiva global), conectada de punta a punta con los sistemas.
- Al hacer scroll, el diagrama se **descompone** y cada capa se explica en su propia pantalla.
- **El texto puede cambiar, el mensaje no**: creamos la infraestructura de IA de tu empresa para que tu equipo y tus usuarios accedan a ella.

## Tipo
rediseño

## Alcance
- Rutas y secciones afectadas (según `ops/_shared/mapa-del-sitio.md`): `/` completa: Header, Hero (y `LayerDiagram`), las 7 secciones, Footer; tokens en `src/app/globals.css`; posiblemente la fuente en `src/app/layout.tsx` y `src/app/opengraph-image.tsx`.
- Rutas nuevas: ninguna.

## A quién va dirigido
Quien dirige o decide tecnología en empresas de Latinoamérica con operación digitalizada (ver cliente ideal en `ops/_shared/posicionamiento.md`).

## CTA
Sin cambios: Agendar diagnóstico (principal), Tengo una pregunta (secundario).

## Criterios visuales
- Paleta azul marino + azul eléctrico y fuente Exo 2: **se mantienen**.
- Animación: la suficiente para verse profesional, sin confundir. Cada animación acompaña al contenido, nunca lo tapa ni lo retrasa; el texto se puede leer sin esperar.
- Respetar `prefers-reduced-motion`: sin animaciones, el sitio se ve completo y bien.
- El rendimiento no se sacrifica: three.js se carga solo en el cliente y solo donde se usa; móvil fluido.

## Cómo sabremos que funcionó
El equipo aprueba el preview en móvil y escritorio: se ve más sofisticado y tecnológico, y se entiende igual o mejor que antes.

## Fuera de alcance
- Cambiar el logo o el mensaje.
- Cambiar el posicionamiento o los principios.
- Páginas nuevas (la de Agro Commodity MCP es otro cambio).

## Dependencias
- `ops/_shared/sistema-de-diseno.md` se reescribe en el build de este cambio.

## Preguntas abiertas
Ninguna. Respuestas del equipo (2026-12-02): sin referencias concretas, dirección HUD holográfico interactivo (three.js posible); paleta y fuente se mantienen; solo visual; animación moderada; logo y secciones se mantienen.
