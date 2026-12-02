# Sistema de diseño — cómo se ve el sitio

Hogar de los valores: los tokens y las clases compartidas viven en `src/app/globals.css`; la fuente en `src/app/layout.tsx`. Este archivo describe los patrones y el porqué; no copia los valores hex.

Vigente desde el rediseño de diciembre 2026 ([cambio](../cambios/2026-12-rediseno-sitio/CONTEXT.md)).

## La idea

**La infraestructura de Kaelux como un solo objeto 3D que se recorre con el scroll.** Arriba, un globo con las personas que usan la IA (tu equipo y tus clientes); debajo, los modelos, la capa Kaelux y los sistemas de la empresa. El hero muestra el globo como un horizonte; al bajar, el objeto se descompone capa por capa y al final se ve ensamblado. Esa es la única pieza audaz; el resto de la página es sobrio, enmarcado y silencioso.

Referencia de clima (no se copia): un landing oscuro con horizonte planetario brillante, página enmarcada con cruces "+" y botones píldora.

## Base

- **Tema oscuro único**, azul marino. Tokens: `background`, `panel`, `panel-raised`, `border`, `foreground`, `muted`, `accent-deep`, `accent`, y `holo` (azul pálido de proyección: escena 3D, brillos, foco del teclado).
- **Fuente**: Exo 2 en todo, cifras tabulares. Sin monoespaciada.
- **Escala tipográfica** (razón ~1.333): H1 76/64/42 px según pantalla, con tracking negativo; H2 44/32; cuerpo 16–18 con interlineado 1.65; líneas de máximo ~65 caracteres.
- **Tailwind CSS v4** con `@theme inline`. Las clases propias (`btn`, `frame`, `cells`, etc.) están en `@layer components` para que las utilidades de Tailwind en el mismo elemento las puedan sobrescribir.

## La página enmarcada

- Cada sección es un `Frame` (`src/components/Frame.tsx`): una línea horizontal a todo el ancho, la columna de contenido con líneas verticales en sus bordes, y una cruz "+" en cada esquina superior. Las líneas verticales siguen de sección en sección.
- **Celdas** (`.cells` + `.cell`): retículas cuyas separaciones de 1px son las líneas; cada celda marca su esquina con "+". Llegan hasta los bordes de la columna. Se usan en Problem, Methodology, Philosophy e IdealClient en vez de tarjetas.
- No usar `overflow-hidden` en `.frame-col` (recorta las cruces): envolver lo que haya que recortar en un `absolute inset-0 overflow-hidden`.

## Patrones

- **Etiqueta de sección**: componente `SectionLabel` (número en acento, raya corta, título en muted). El hero usa `pill-label`.
- **Titulares en un solo color.** No se resalta una palabra o frase con color o degradado.
- **Botones píldora**: `btn btn-primary` (claro, con un círculo azul que lleva el chevrón de la marca: `CtaArrow`) y `btn btn-secondary` (borde). Lo interactivo es píldora; lo estructural, esquinas casi rectas (2px).
- **Dibujos de línea** en Methodology: uno por principio, líneas muted y acento para lo que agrega Kaelux.
- **La marca como neón** en Philosophy: la K dibujada como contorno luminoso detrás de la frase, a baja opacidad para no competir con el texto.
- **Horizonte** en el CTA: eco del globo del hero; la página termina como empezó.

- **Campos de formulario** (`.field`, `.field-select` en `globals.css`): píldoras como los botones, borde `border`, foco con borde acento y halo; `aria-invalid` los pone en rojo suave. Primer uso: la lista de espera de `/agroindex-mcp`.
- **Gráficos de datos** (`/agro`, `src/components/agro/`): SVG/HTML propios, sin librería. Una serie en `accent` (lo observado en `holo`); intervalos como bandas de `accent` a baja opacidad (80% más fuerte que 95%). Lo que es "más barato / más caro" usa la escala divergente `cheap` ↔ `mid` ↔ `dear`, siempre con un segundo código (signo, ▲/▼ o lado del eje). Grilla punteada en `border`, textos en colores de texto (nunca el color de la serie), etiquetas directas solo en los valores clave, tooltip o panel de detalle al pasar el puntero o tocar. Selectores como pestañas píldora sobre el panel. Ancho medido con `useChartWidth` para que el texto no se encoja en el celular. Si se agrega un color categórico, validarlo con el validador de paletas antes de usarlo.
- **Menú desplegable** (`ProjectsMenu` en el header): el botón es píldora como los enlaces del nav, con un chevrón que gira; el panel es estructura (esquinas 2px, fondo `panel`, borde `border`). Se abre con hover y con clic/Enter; Escape, clic afuera o perder el foco lo cierran.
- **Íconos de alimentos** (`ProduceIcon`): dibujos de línea de 1,6 px en grilla de 32, `currentColor`, siempre decorativos (`aria-hidden`; el nombre va en el texto). Frutas, verduras, tubérculos y proteínas.

## Temas de producto

Una página de producto puede tener su propio color redefiniendo los tokens en un envoltorio, sin tocar estructura, tipografía ni componentes. Hoy: `.theme-agro` en `/agroindex-mcp` (verde noche, acento aguacate, naranja mango para el lado caro de los datos). Reglas: el logo de Kaelux no cambia de color (valores fijos en `Logo.tsx`); nada en `globals.css` usa un color fijo donde debería usar un token (usar `color-mix` sobre el token); los titulares siguen en un solo color.

## Movimiento

1. **El recorrido** (`src/components/journey/Journey.tsx` + `scene.ts`, three.js): un canvas fijo (sticky) detrás del hero y de cinco pantallas de texto. El scroll mueve la cámara de etapa en etapa: 0 hero (horizonte), 1 personas, 2 modelos, 3 capa Kaelux, 4 sistemas, 5 todo ensamblado. Al cargar, los arcos se dibujan desde el polo hacia cada persona. El puntero inclina la escena; un clic en un espacio vacío envía un pulso de datos de los sistemas al globo. Los datos suben por las capas, entran al globo por el polo sur y viajan por arcos hasta cada persona.
2. **Línea del proceso** (`.track-fill`): se llena con el scroll porque es una secuencia. CSS scroll-driven; sin soporte aparece completa.
3. **Modelos** (ModelAgnostic): al pasar el mouse se ilumina la conexión de ese modelo.

No hay apariciones al hacer scroll en cada sección ni hover en cada tarjeta.

## Recorrido: reglas técnicas

- three.js se carga con `import()` solo en el cliente y solo si hay WebGL. Antes de cargar, o sin WebGL, se ve un horizonte en CSS y las cinco pantallas como texto con un borde (es también lo que leen los buscadores).
- Escritorio: la escena se corre a la derecha (view offset) y el texto queda a la izquierda sobre un velo oscuro. Móvil: la escena sube y el texto va abajo.
- El globo oscila para mantener Latinoamérica de frente. Las posiciones de las personas son aleatorias pero fijas (semilla).
- Se pausa fuera de vista y con la pestaña oculta. Pixel ratio máximo 1.75.
- `prefers-reduced-motion`: cada etapa es una imagen fija, sin partículas, arcos animados ni pulso.
- Para ajustar encuadres: tabla `STAGES` en `scene.ts` (qué se mira, desde dónde, cuánto se separan las capas, cuánto se corre la imagen, brillo de cada capa).

## Componentes reutilizables

`Header` (configurable por página: `nav`, `logoHref`, `cta`, `whatsappHref`), `ProjectsMenu`, `Footer`, `Logo`, `Frame`, `SectionLabel`, `CtaArrow`, `Journey`; en `src/components/agro/`: `WaitlistForm`, `ProduceIcon`, `SeasonPicker`, `Ticker`, `MoversChart`, `MarketSpread`, `SeasonCalendar`, `ForecastExplorer`, `SignalCards`, `RecipeCost`. Las secciones de `/` están en [mapa-del-sitio](mapa-del-sitio.md).

## Referencia visual

`design-reference/kaelux-brand-board.png`: tablero de marca original (antes del rediseño).
