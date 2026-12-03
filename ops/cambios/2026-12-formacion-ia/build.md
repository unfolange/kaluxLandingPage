# Build — Formación en IA para equipos (/formacion)

## Archivos tocados
- `src/app/formacion/page.tsx`: página nueva. Metadatos propios, JSON-LD (`Service` + `FAQPage`), ocho secciones con el texto de `copy.md`.
- `src/components/training/AgentTeam.tsx`: visual del hero (equipo de un área con tres agentes de IA y sus estados) y `RobotIcon`.
- `src/components/training/ModuleArt.tsx`: un dibujo de línea por módulo.
- `src/components/SiteTabs.tsx`: pestañas **Infraestructura | Formación**.
- `src/components/Header.tsx`: prop `tab` (muestra `SiteTabs` como segunda fila del header) y `cta.external` (abre el CTA en otra pestaña, como ya hacía `MobileMenu`).
- `src/app/page.tsx`: `<Header tab="infraestructura" />`.
- `src/components/journey/Journey.tsx`: más espacio arriba en el hero (`pt-36 sm:pt-44`), porque el header ahora es más alto.
- `src/app/globals.css`: `scroll-margin-top: 7rem` para las anclas en páginas con pestañas (`:root:has(.site-tabs)`).
- `src/components/Footer.tsx`: enlace "Formación".
- `src/app/sitemap.ts`: `/formacion`.
- `src/app/layout.tsx`: el JSON-LD `Organization` ofrece los dos servicios (`makesOffer` pasa a lista) y suma ICM a `knowsAbout`.
- `src/lib/training.ts` (nuevo): `TRAINING_NAME`, `TRAINING_PATH`.
- `src/lib/content.ts`: `TRAINING_WHATSAPP_URL`.
- `public/llms.txt`: sección "Formación en IA para equipos"; email corregido a `hola@kaelux-ai.com` (había quedado con el valor viejo de `CONTACT_EMAIL`).

## Decisiones
- **Pestañas como enlaces entre dos rutas.** Cada pestaña es su propia página, con su URL, sus metadatos y su entrada en el sitemap. Así se puede compartir el enlace a la formación y los buscadores indexan las dos páginas. El selector va en una segunda fila del header fijo, para que siga visible al bajar. Solo `/` y `/formacion` lo muestran; `/proyectos` y `/agroindex-mcp` quedan como estaban.
- **Sin detalles de implementación (pedido del dueño, 2026-12-03).** Una primera versión mostraba un árbol de carpetas y archivos `.md` y explicaba ICM; se retiró. El hero muestra ahora al equipo de un área dirigiendo tres agentes (íconos de robot), uno con un resultado "esperando revisión" para adelantar la idea de las revisiones. La sección 03 pasó de "El método" a "El resultado". Los detalles del método irán en videos.
- **Patrones existentes.** Celdas, `SectionLabel`, línea `.track-fill` en el proceso y el horizonte del CTA, iguales a los del home. Ningún token nuevo. Sin animaciones al hacer scroll, según el sistema de diseño.
- **CTA "Agendar llamada"** al mismo Cal.com, con WhatsApp con mensaje propio (decidido en el brief).
- **FAQ con `<details>`**: funciona sin JavaScript. El JSON-LD `FAQPage` sale del mismo arreglo que el texto visible, así que no se desincronizan.
- **Ancla `#problema` repetida** en `/` y `/formacion`: cada una es de su página, no hay conflicto.

## Referencia actualizada
- `ops/_shared/mapa-del-sitio.md`: ruta `/formacion`, sus secciones, sitemap, pestañas en `Header`, enlace del footer.
- `ops/_shared/sistema-de-diseno.md`: pestañas del sitio, árbol de espacio de trabajo, dibujos de módulos, FAQ; componentes reutilizables.
- `ops/_shared/posicionamiento.md`: sección "Formación en IA para equipos" (afirmaciones `[NUEVA]` pendientes de aprobación) y la regla de no nombrar ICM en el sitio.
- `ops/_shared/contacto-y-enlaces.md`: `TRAINING_WHATSAPP_URL`.

## Verificación
- `npm run lint`: pass (2026-12-03)
- `npm run build`: pass (2026-12-03). `/formacion` se genera como página estática.
- `grep` de rayas en lo nuevo (`src/app/formacion`, `src/components/training`, `SiteTabs`, `llms.txt`): limpio. `grep` de "ICM", "CONTEXT.md", "carpeta" y "arxiv" en `src/` y `public/`: limpio.
- HTML servido (`next start`): un solo `<h1>` en `/` y en `/formacion`; `aria-current="page"` en la pestaña correcta de cada una; title "Formación en IA para equipos · Kaelux"; canonical `https://kaelux-ai.com/formacion`; `FAQPage` presente; `/formacion` en `sitemap.xml`; el home enlaza a `/formacion` desde las pestañas y el footer.
- No revisado en navegador: en esta máquina no hay navegador para capturas. Falta mirar en móvil y escritorio (stage 04): ancho de la fila de pestañas, hero del home con el header más alto, visual de agentes del hero en celular (tres columnas angostas), menú móvil con la fila extra.
