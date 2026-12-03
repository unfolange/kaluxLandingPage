# Brief — Formación en IA para equipos (/formacion)

## Objetivo
Abrir una segunda línea de servicio al lado de la infraestructura: formar a los equipos de una empresa para que usen IA de forma ordenada con ICM (Interpretable Context Methodology). Cada área aprende a elegir qué tareas vale la pena llevar a la IA, a conectar los datos que esas tareas necesitan, a armar su propio espacio de trabajo de IA y a dejarlo listo para que los próximos agentes lo usen y lo mejoren.

Hoy el sitio solo habla de infraestructura. Muchas empresas todavía no están listas para construir una capa de datos, pero sí tienen equipos que ya usan IA cada uno a su manera. La formación es una puerta de entrada más corta, y deja preparado el terreno para la infraestructura.

## Tipo
página nueva + cambio de sección (navegación)

## Alcance
- Rutas nuevas: `/formacion` (`src/app/formacion/page.tsx`).
- Navegación: un selector de pestañas **Infraestructura | Formación** en el header de `/` y de `/formacion`, para que quien llega elija lo que le interesa. `/` sigue siendo la pestaña Infraestructura; `/formacion` es la pestaña Formación. Cada una tiene su URL, sus metadatos y su sitemap.
- `/` (según `ops/_shared/mapa-del-sitio.md`): sin cambios de contenido; solo el header muestra las pestañas.
- Footer: enlace a `/formacion`.
- `src/app/sitemap.ts`, `public/llms.txt`, `ops/_shared/posicionamiento.md`, `ops/_shared/mapa-del-sitio.md`, `ops/_shared/sistema-de-diseno.md`.

Secciones de `/formacion`:
1. Hero: qué es la formación y qué se lleva cada equipo. Visual: el equipo de un área con sus agentes de IA (íconos de robot), cada uno con su estado.
2. El problema: el equipo ya usa IA, pero cada persona a su manera y nada queda.
3. Qué aprende tu equipo: los cuatro módulos (elegir tareas, conectar datos, armar el espacio de trabajo, preparar a los próximos agentes), cada uno con lo que el equipo se lleva.
4. El resultado: cómo queda cada área al terminar, sin detalles de implementación.
5. Cómo la armamos: formación a medida por área, con casos reales, virtual o presencial, con la IA que ya usan.
6. Para quién es.
7. Cómo trabajamos: llamada, diagnóstico de áreas, propuesta, formación.
8. Preguntas frecuentes.
9. CTA final.

## A quién va dirigido
Quien dirige un área o la empresa (operaciones, finanzas, comercial, servicio al cliente, talento humano, legal) en una empresa de Latinoamérica cuyo equipo ya usa ChatGPT, Claude, Gemini o Copilot sin un método. Necesita saber qué aprende el equipo, con qué sale al final, cuánto lo involucra y cómo empezar.

## CTA
- Principal: **Agendar llamada** (Cal.com, `CONTACT_URL`). En esta página se habla de "llamada" y no de "diagnóstico" porque lo que se diagnostica es distinto (áreas y tareas, no sistemas).
- Secundario: **Tengo una pregunta** (WhatsApp, con un mensaje propio sobre la formación: `TRAINING_WHATSAPP_URL`).

## Cómo sabremos que funcionó
Llamadas agendadas desde `/formacion` (Cal.com) y mensajes de WhatsApp con el texto de la formación.

## Fuera de alcance
- Duración, precio, fechas o cohortes: se cotiza por empresa y no se publica.
- Formulario de inscripción propio.
- Cambios de contenido en `/`.
- Material del curso en sí (guías, plantillas descargables).
- Imagen OG propia para `/formacion` (usa la global).

## Dependencias
- Ninguna externa. Usa el mismo Cal.com y el mismo WhatsApp.
- Método interno (no se menciona en la página): Van Clief & McDermott, *Interpretable Context Methodology*, arXiv:2603.16021.

## Preguntas abiertas
Decididas por el dueño del repo en la sesión del 2026-12-03:
- Formato: solo resultados y módulos; sin duración ni precio, a medida por equipo. Virtual o presencial según la empresa.
- La página no nombra ICM ni da detalles de cómo funciona por dentro; esos detalles irán en videos más adelante. ICM sigue siendo el método interno de la formación.
- Ruta y nombre: `/formacion`, pestaña "Formación", junto a "Infraestructura" en `/`.

Quedan para quien revisa (no bloquean el build, pero sí la publicación):
- ¿El evento de Cal.com de 15 minutos sirve para esta llamada, o conviene uno propio?
