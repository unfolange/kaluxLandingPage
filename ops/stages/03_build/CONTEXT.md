# 03_build — implementar en el código

Un trabajo: llevar el copy aprobado a `src/` siguiendo el sistema de diseño, con lint y build pasando.

## Entradas
- Trabajo (esta corrida): `../../cambios/<slug>/brief.md`
- Trabajo (esta corrida): `../../cambios/<slug>/copy.md`
- Referencia (siempre): `../../_shared/sistema-de-diseno.md`
- Referencia (siempre): `../../_shared/mapa-del-sitio.md`
- Referencia (siempre): `../../_shared/contacto-y-enlaces.md`

No cargar: archivos de `src/` que el brief no toca, otros cambios.

## Proceso
1. Si el copy no está aprobado en `## Revisiones`, detente.
2. Antes de escribir código de Next.js, lee la guía que corresponda en `node_modules/next/dist/docs/` (raíz del repo; esta versión tiene cambios incompatibles, ver `AGENTS.md`).
3. Implementa. El texto sale de `copy.md` tal cual; si hay que cambiarlo, se cambia primero en `copy.md`. Contactos siempre desde `src/lib/content.ts`.
4. Actualiza la referencia que el cambio modifica: `../../_shared/mapa-del-sitio.md` (rutas o secciones), `../../_shared/sistema-de-diseno.md` (patrones o tokens), `../../_shared/posicionamiento.md` (afirmaciones aprobadas).
5. Ejecuta `npm run lint` y `npm run build` desde la raíz del repo.
6. Escribe `build.md`: archivos tocados, decisiones de diseño, qué referencia se actualizó, resultado de lint y build.
7. Commit al mismo PR.

## Salidas
- cambios en `src/` (y en `public/` si aplica)
- `cambios/<slug>/build.md`

## Revisión
`npm run lint` y `npm run build` terminan sin errores; el resultado (pass o el error) queda anotado en `build.md`. Si pasan: línea en `## Revisiones` (`- build: lint y build pasan, <fecha>`) y `status: publicar`.
