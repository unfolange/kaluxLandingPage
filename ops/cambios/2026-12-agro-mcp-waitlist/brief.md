# Brief — Página de Agro Commodity MCP con lista de espera

> Borrador del equipo (2026-12-02), completado en una sesión desatendida el mismo día por pedido directo del dueño del repo ("crear la página, con lista de espera sin fecha, enlazada desde el home, mismo estilo visual"). Las preguntas abiertas se resolvieron con **decisiones provisionales** (abajo, marcadas ⚑) para poder construir; cada una queda para confirmar en la revisión del PR.

## Objetivo
Promocionar el MCP de precios de alimentos, producto propio de Kaelux, y abrir la lista de espera.

## Tipo
página nueva

## Alcance
- Ruta nueva: `/agro` ⚑ (neutra respecto al nombre, que no está definido).
- Enlace desde `/`: navegación del `Header` y `Footer`.
- `src/app/sitemap.ts`, `public/llms.txt`.
- Guardado de inscritos: Server Action + almacenamiento (ver Dependencias).

## Qué es el producto
Precios mayoristas y pronósticos de alimentos en Colombia, de los boletines DANE SIPSA (diario: ~40 productos frescos en 34 mercados desde 2017; semanal: 371 productos en 107 mercados desde 2018), en COP por kg. Se expone como servidor MCP: cualquier modelo de IA puede consultarlo (historia de precios, comparación entre mercados, estacionalidad, pronósticos con intervalos y evidencia de precisión, señales de compra, costo de una receta). Es un ejemplo directo de la tesis de Kaelux: datos organizados en una capa que sirve a cualquier modelo.

## A quién va dirigido ⚑
1. Restaurantes y cocinas (costo de recetas, cuándo comprar).
2. Compras y distribución (dónde comprar, comprar ya o esperar).
3. Agroindustria y procesadores (materias primas, presupuesto).
4. Analistas y equipos de datos (series, estacionalidad, correlaciones para sus propios agentes).

## CTA
Principal: **Unirme a la lista de espera** (formulario en la página). Secundario: **Tengo una pregunta** (WhatsApp).

## Cómo sabremos que funcionó
Inscritos en la lista de espera, y su reparto por perfil. Sin meta numérica todavía.

## Fuera de alcance
- Acceso real al MCP, cuentas, pagos, precios, fecha de lanzamiento.
- Envío de correos (confirmación o boletín). La lista solo se guarda.

## Decisiones provisionales ⚑
- **Nombre público**: ~~*AgroPredict*~~ → **AgroIndex MCP**, decidido por el dueño el 2026-12-02 (antes: AgroPredict, el nombre del proyecto en el código del MCP). En una sola constante (`AGRO_NAME` en `src/lib/agro.ts`) para cambiarlo en un lugar.
- **Datos que se piden**: email (obligatorio), perfil (opcional, lista cerrada) y la casilla de autorización de datos. Nada más: menos fricción.
- **Dónde se guardan**: Redis por REST (Upstash / Vercel KV) si existen las variables de entorno; en desarrollo, un archivo local `.data/waitlist-agro.jsonl`. En producción sin almacenamiento configurado el formulario responde con un error visible: nunca descarta un correo en silencio.
- **Precio, fecha, plan gratuito**: no se mencionan. "Sin fecha de lanzamiento todavía."
- **Ejemplos de la página**: datos reales del MCP al 27-nov-2026 (escenarios verificados por el equipo y rechequeados contra el MCP en esta sesión). Solo afirmaciones que el modelo respalda: pronósticos solo para aguacate.

## Dependencias
- **Almacenamiento en producción**: crear una base Redis (Upstash o Vercel KV) y configurar `KV_REST_API_URL` + `KV_REST_API_TOKEN` (o `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`). Sin esto, el formulario no funciona en producción. **Bloquea la publicación.**
- **Datos personales (Ley 1581 de 2012)**: la página incluye autorización expresa y finalidad. Falta una política de tratamiento de datos publicada (razón social, NIT, canal de consultas); no se inventa. **Bloquea la publicación.**
- **Correo de contacto**: `CONTACT_EMAIL` es un placeholder (ver TODO en `src/lib/content.ts`) y la autorización de datos lo usa como canal para pedir el borrado. **Bloquea la publicación.**
- El rediseño del sitio ([registro](../2026-12-rediseno-sitio/CONTEXT.md)): esta página usa su sistema de diseño y vive sobre sus cambios sin commit.

## Preguntas abiertas
Resueltas provisionalmente (⚑ arriba). Para confirmar en el PR: nombre, ruta, público, campos del formulario, proveedor de almacenamiento.
