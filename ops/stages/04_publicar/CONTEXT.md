# 04_publicar — SEO/IA, preview y merge

Un trabajo: verificar que el cambio se ve bien y que buscadores y agentes de IA lo encuentran, y publicarlo.

## Entradas
- Trabajo (esta corrida): `../../cambios/<slug>/build.md`
- Trabajo (esta corrida): `../../cambios/<slug>/copy.md`
- Referencia (siempre): `../../_shared/checklist-seo.md`
- Referencia (siempre): `../../_templates/cambio/publicacion.md`

No cargar: el sistema de diseño, el brief (ya quedó en el copy y el build), otros cambios.

## Proceso
1. Si `build.md` no dice que lint y build pasan, detente.
2. Copia el checklist de `../../_shared/checklist-seo.md` a `publicacion.md` y márcalo punto por punto; `n/a` con motivo cuando no aplique. Arregla en el código lo que falle.
3. Deja en `publicacion.md` el link del PR y el del preview (deploy preview del PR, o `npm run build && npm run start` en local).
4. Saca el PR de borrador y pide revisión final.

## Salidas
- `cambios/<slug>/publicacion.md`

## Revisión
Quien revisa el PR abre el preview en móvil y escritorio, recorre el checklist de `publicacion.md` y aprueba el PR. Antes del merge: línea en `## Revisiones` y `status: publicado`. Después, regenera el índice: `python -I ops/_tools/index.py ops/cambios`.
