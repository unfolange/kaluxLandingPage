# 01_brief — definir qué cambia y por qué

Un trabajo: convertir un pedido (chat, issue, nota) en un brief aprobado, antes de escribir texto o código.

## Entradas
- Trabajo (esta corrida): el pedido tal como llegó (mensaje, issue o nota del equipo)
- Referencia (siempre): `../../_shared/posicionamiento.md`
- Referencia (siempre): `../../_shared/mapa-del-sitio.md`
- Referencia (siempre): `../../_templates/cambio/brief.md`

No cargar: `src/` completo, otros cambios en `cambios/`, el sistema de diseño (eso es del build).

## Proceso
1. Copia la plantilla: `cp -r ops/_templates/cambio ops/cambios/AAAA-MM-slug` (fecha de inicio, slug corto en kebab-case). En el `CONTEXT.md` del registro: título, `description`, `status: brief`.
2. Llena `brief.md`: objetivo, páginas y secciones afectadas (según el mapa del sitio), CTA, a quién va dirigido, fuera de alcance, dependencias.
3. Lo que no sabes va en `## Preguntas abiertas`, no se inventa. Un brief con preguntas abiertas no se aprueba.
4. Rama `cambio/<slug>`, commit y PR en borrador.

## Salidas
- `cambios/<slug>/CONTEXT.md` (registro, `status: brief`)
- `cambios/<slug>/brief.md`

## Revisión
Quien revisa el PR lee el brief y confirma que el objetivo y el alcance son los correctos. Al aprobar: línea en `## Revisiones` del registro (`- brief: aprobado por <quién>, <fecha>`) y `status: copy`.
