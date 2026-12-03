# 02_copy — escribir el texto final

Un trabajo: escribir en español, sección por sección, todo el texto que va a la página, incluidos metadatos.

## Entradas
- Trabajo (esta corrida): `../../cambios/<slug>/brief.md`
- Referencia (siempre): `../../_shared/marca-y-voz.md`
- Referencia (siempre): `../../_shared/redaccion.md`
- Referencia (siempre): `../../_shared/posicionamiento.md`
- Referencia (siempre): `../../_shared/contacto-y-enlaces.md`
- Referencia (siempre): `../../_templates/cambio/copy.md`
- Ejemplo (opcional): el copy actual del componente que se va a cambiar en `../../../src/components/`

No cargar: el sistema de diseño, otros cambios, código que no se toca.

## Proceso
1. Si `brief.md` falta o el registro no tiene el brief aprobado en `## Revisiones`, detente y dilo.
2. Escribe `copy.md` con la estructura de la plantilla: una sección por bloque de la página, en orden, con etiqueta, titular, cuerpo y CTA.
3. Incluye los metadatos (title, description, OG) y los cambios de texto a `public/llms.txt`.
4. Si una afirmación no está en posicionamiento, márcala `[NUEVA]` para que se apruebe explícitamente.
5. Commit al mismo PR.

## Salidas
- `cambios/<slug>/copy.md`

## Revisión
Quien revisa el PR lee el copy completo y lo corrige en el archivo si hace falta; las afirmaciones `[NUEVA]` se aceptan o se quitan. Al aprobar: línea en `## Revisiones` y `status: build`. Si se aceptó una afirmación nueva, se agrega a `../../_shared/posicionamiento.md` en el build.
