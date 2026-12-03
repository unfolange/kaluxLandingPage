# ops — el flujo de cambios del sitio

En una línea: se acuerda qué cambia (brief), se escribe el texto (copy), se construye (build) y se revisa SEO y preview antes de publicar.

| Etapa | Trabajo | Escribe en el registro |
|---|---|---|
| [01_brief](stages/01_brief/CONTEXT.md) | definir qué cambia y por qué | `brief.md` |
| [02_copy](stages/02_copy/CONTEXT.md) | escribir el texto final en español | `copy.md` |
| [03_build](stages/03_build/CONTEXT.md) | implementar en `src/`, lint y build | `build.md` |
| [04_publicar](stages/04_publicar/CONTEXT.md) | SEO/IA, preview y merge | `publicacion.md` |

Cada etapa tiene su propio `CONTEXT.md` con entradas, salidas y revisión.

## Registros de cambio

Una unidad de trabajo es un cambio o una página nueva: `cambios/AAAA-MM-slug/`, copiado de [_templates/cambio/](_templates/cambio/CONTEXT.md). Su `CONTEXT.md` lleva `status:` en el frontmatter, el único lugar donde vive el estado:

`brief → copy → build → publicar → publicado` (o `descartado`)

`status` dice en qué etapa está el cambio. Cuando una etapa se aprueba, se agrega una línea en `## Revisiones` del registro y `status` avanza. El índice se regenera con `python -I ops/_tools/index.py ops/cambios`: nunca se edita a mano.

**Invariante roto a propósito:** las etapas no tienen `output/`. Cada etapa escribe en la carpeta del cambio, así el registro y el código viajan en el mismo PR y la historia de cada cambio queda junta. Tampoco hay `check.md`: quien aprueba es quien revisa el PR, y su aprobación queda en `## Revisiones`.

## Aprobaciones con PRs

1. Rama `cambio/<slug>`, PR en borrador con solo `brief.md` → quien revisa aprueba en el PR.
2. Se agrega `copy.md` al mismo PR → aprobación del copy.
3. Se construye el código → lint y build deben pasar.
4. Checklist SEO/IA y preview → quien revisa aprueba el PR y se hace merge.

## Referencia (estable, la usan todas las corridas)

`_shared/`: [marca-y-voz](_shared/marca-y-voz.md) · [redaccion](_shared/redaccion.md) · [posicionamiento](_shared/posicionamiento.md) · [sistema-de-diseno](_shared/sistema-de-diseno.md) · [contacto-y-enlaces](_shared/contacto-y-enlaces.md) · [mapa-del-sitio](_shared/mapa-del-sitio.md) · [checklist-seo](_shared/checklist-seo.md)

Si un cambio modifica algo de `_shared/` (p. ej. un rediseño cambia el sistema de diseño), actualizar ese archivo es parte del build del cambio.
