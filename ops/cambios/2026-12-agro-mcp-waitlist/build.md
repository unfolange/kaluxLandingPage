# Build — Agro Commodity MCP con lista de espera

Hecho en sesión desatendida (2026-12-02) sobre el árbol de trabajo del rediseño, que todavía no tiene commit.

## Archivos tocados
- `src/app/agro/page.tsx` (nuevo): la página: metadatos, JSON-LD `SoftwareApplication`, hero con formulario y gráfico, secciones 01–06.
- `src/app/agro/actions.ts` (nuevo): Server Action `joinAgroWaitlist`: valida email (trim + minúsculas, ≤254), exige la casilla de autorización, perfil de una lista cerrada, campo trampa contra bots.
- `src/lib/waitlist.ts` (nuevo): almacenamiento (Redis REST → archivo JSONL → error).
- `src/lib/agro.ts` (nuevo): `AGRO_NAME` (nombre provisional en un solo lugar), `AGRO_PATH`, perfiles, datos del gráfico y de los ejemplos, `formatCop`.
- `src/components/agro/WaitlistForm.tsx` (nuevo): formulario con `useActionState`; estados de éxito, ya inscrito y error.
- `src/components/agro/ForecastChart.tsx` (nuevo): gráfico SVG (observado + pronóstico con intervalos 80/95%), tooltip al pasar el puntero o tocar, tabla "Ver los datos".
- `src/components/Header.tsx`: props `nav`, `logoHref`, `cta`, `whatsappHref` (por defecto, el header del home); `AgroIndex MCP` en la navegación del home; enlaces internos con `<Link>`. La navegación aparece desde `lg` (antes `md`) y "Tengo una pregunta" desde `xl` (antes `lg`): con cinco enlaces, a 768 px se partía en varias líneas.
- `src/components/Footer.tsx`: anclas como `/#…` (funcionan desde cualquier página), enlace a `AgroIndex MCP`, `<Link>` para rutas internas.
- `src/lib/content.ts`: `AGRO_WHATSAPP_URL` (mensaje "Hola, tengo una pregunta sobre AgroIndex MCP.").
- `src/app/globals.css`: clases `.field` y `.field-select` (campos píldora).
- `src/app/sitemap.ts`: `/agro`.
- `public/llms.txt`: sección "Productos propios".
- `.gitignore`: `/.data/` (inscritos locales en desarrollo).

## Decisiones
- **Server Action, sin dependencias nuevas.** Redis se habla por su API REST con `fetch`; no hace falta SDK. `HSETNX` en el hash `waitlist:agro` guarda el primer registro y hace idempotente la repetición.
- **Nunca se pierde un correo en silencio**: en producción sin almacenamiento configurado el formulario muestra error y el servidor lo registra en el log.
- **Campos controlados**: React reinicia los campos no controlados después de cada acción de formulario; sin esto, un error de validación borraba el correo escrito (encontrado en la prueba).
- **La pieza visual de la página es el gráfico del pronóstico** (equivale al globo del home): muestra lo que el producto hace, con su intervalo y su error, que es el argumento de la sección 04. Un color (holo para lo observado, acento para el pronóstico), etiquetas directas solo en hoy y a 6 meses, tabla como alternativa accesible.
- **Ejemplos como celdas estáticas** (no pestañas): todo el texto queda en el HTML para buscadores y agentes.
- El hero no usa `Frame` (no hay regla horizontal arriba, como en el home), pero sí `frame-col` para que las líneas verticales sigan.
- Ruta `/agro` y nombre en constantes para cambiarlos sin tocar el texto de los componentes (el texto que dice "AgroIndex MCP" usa `AGRO_NAME`; los metadatos también).

## Cómo exportar los inscritos
- Redis: `curl -s -H "Authorization: Bearer $KV_REST_API_TOKEN" "$KV_REST_API_URL/hgetall/waitlist:agro"` (pares correo → JSON con `email`, `profile`, `createdAt`, `source`).
- Archivo: una línea JSON por inscrito en `WAITLIST_FILE` o `.data/waitlist-agro.jsonl`.

## Referencia actualizada
- `ops/_shared/mapa-del-sitio.md`: ruta `/agro`, sus secciones y la navegación.
- `ops/_shared/sistema-de-diseno.md`: campos de formulario, gráfico de pronóstico, Header configurable.
- `ops/_shared/posicionamiento.md`: la fila del producto apunta a la página (afirmaciones `[NUEVA]` pendientes de aprobación, no se copiaron como aprobadas).
- `ops/_shared/contacto-y-enlaces.md`: `AGRO_WHATSAPP_URL`.

## Verificación
- `npm run lint`: pass
- `npm run build`: pass, sin advertencias (`/agro` estático). Se corrigió una advertencia de Turbopack: la ruta dinámica del archivo de respaldo hacía incluir todo el proyecto en el bundle del servidor.
- Prueba funcional con `next start` y Chromium headless (`WAITLIST_FILE` en un directorio temporal): correo inválido → "Escribe un correo válido."; sin casilla → "Marca la casilla…"; válido → éxito y una línea guardada (`" Prueba@Ejemplo.com "` → `prueba@ejemplo.com`, perfil y origen correctos); el mismo correo desde el segundo formulario → "Ese correo ya está en la lista." sin duplicar. **No probado: el camino Redis** (no hay credenciales en esta máquina).
- Revisión visual: capturas a 1440, 1024, 768 y 390 px de cada sección, del tooltip y de los headers de `/` y `/agro`. Consola sin errores. Un `<h1>`.
- Hallazgo previo, no de este cambio: a 390 px las dos páginas tienen 5 px de scroll horizontal (`/` también); viene de las cruces "+" del marco del rediseño en el borde de la pantalla.

## Versión 2 — página centrada en datos (2026-12-02, misma sesión)

Pedido: "que se vea distinta (otro color principal, más frutal o agrícola), con gráficos interactivos con información e insights que se puedan sacar del MCP, centrada en resultados y datos" y "agregar imágenes o íconos de frutas, verduras y proteínas".

### Archivos
- `src/lib/agro-data.ts` (nuevo): todos los datos de los gráficos, tomados del MCP (`get_market_board`, `compare_markets`, `analyze_seasonality`, `get_price_forecast`, `get_forecast_accuracy`, `get_procurement_signal`, `estimate_basket_cost`, `get_price_history`). Verificado de nuevo contra el MCP antes de cerrar: tableros de Corabastos (verduras, frutas, tubérculos, pescados, huevos), carnes de la Central Mayorista de Antioquia e historia del aguacate en Medellín coinciden.
- `src/components/agro/`: `ProduceIcon` (22 íconos de línea: frutas, verduras, tubérculos, pollo, huevo, pescado, res, cerdo), `SeasonPicker` (tarjeta del hero), `Ticker`, `MoversChart`, `MarketSpread`, `SeasonCalendar`, `ForecastExplorer`, `SignalCards`, `RecipeCost`, `format.ts`, `useChartWidth.ts`.
- Eliminado: `src/components/agro/ForecastChart.tsx` (lo reemplaza `ForecastExplorer`); `FORECAST_CHART` y `AGRO_EXAMPLES` salieron de `src/lib/agro.ts`.
- `src/app/agro/page.tsx`: reescrita, secciones 01–09 (ver `copy.md`).
- `src/app/globals.css`: tokens `--cheap`, `--dear`, `--mid` (+ `--color-*`); clase `.theme-agro`; cinta `.ticker` con su animación (quieta con movimiento reducido). Los colores navy fijos de `pill-label`, `btn-secondary`, `.field`, el halo de `btn-primary` y el borde de `.frame-col` pasaron a `color-mix` sobre los tokens: en `/` dan el mismo color que antes; en `/agro` toman el tema.
- `src/components/Logo.tsx`: la "X" usa el azul de marca fijo (`#268bff`, el mismo valor que tenía `accent`), para que el logo de Kaelux no cambie de color en `/agro`.

### Decisiones
- **Tema por página, no por sitio**: `.theme-agro` redefine los tokens en el envoltorio de `/agro` (fondo verde noche, acento aguacate `#a6d85f`, `accent-deep` `#4c9a2a`). El home no cambia (verificado con captura). Estructura, tipografía, marco y botones son los mismos: se lee como un producto de Kaelux.
- **Escala divergente para todo lo que es "más barato / más caro"**: verde azulado (`--cheap` `#2aa999`) ↔ naranja mango (`--dear` `#e5792b`) con gris verdoso neutro en el medio. El par pasó todas las pruebas del validador de paletas (incluida la de daltonismo) sobre la superficie oscura; además el signo, ▲/▼ y la posición (izquierda/derecha del eje) codifican lo mismo, así que el color nunca va solo. Los textos van en colores de texto; los valores no se pintan con el color de la serie.
- **Cada sección abre con la pregunta que alguien le haría a su IA** y la responde con un gráfico hecho con datos reales: muestra el producto en vez de describirlo.
- **Gráficos propios en SVG/HTML, sin librería.** `useChartWidth` mide la caja y dibuja con un viewBox de ese ancho: en el celular el texto mantiene su tamaño real en vez de encogerse con el dibujo; en pantallas angostas se ralean las etiquetas.
- **Accesibilidad**: el mapa de calor es una `<table>` con encabezados; barras y comparaciones son listas con los valores en texto; los SVG llevan `aria-label` con el resumen; pestañas con `role="tab"`/`aria-selected`; paneles de detalle `aria-live`.
- **Datos fuera a propósito**: apio, acelga, calabaza, calabacín (precio por unidad como por kilo), piernas de pollo (−52% en un año, sospechoso) y series duplicadas (papa superior/pastusa, plátano maduro/verde). Huevos: "por unidad".
- Los titulares siguen en un solo color (regla del sistema de diseño).

### Verificación v2
- `npm run lint`: pass. `npm run build`: pass, `/agro` estático.
- Playwright (Chromium) a 1440, 768 y 390 px: un `<h1>`, consola sin errores; interacción con cada gráfico (mes del hero, pestañas de movimientos, mercados, temporadas, series y plazos del pronóstico, recetas, tooltips); el formulario guarda y detecta duplicados.
- Encontrado y corregido: (1) a 390 px la página medía 680 px de ancho: los `sr-only` de las celdas del mapa de calor son `absolute` y se escapaban del contenedor con scroll (no posicionado); se agregó `relative`. (2) Columnas de grid sin `minmax(0,1fr)` se estiraban con su contenido. (3) Texto de los gráficos de ~6 px en el celular (ver `useChartWidth`). (4) El "1,0 = ingenuo" se tapaba con la barra 1,04 del hass; pasó al pie.
- Queda el scroll horizontal de 5 px a 390 px que también tiene `/` (cruces del marco); no es de este cambio.
