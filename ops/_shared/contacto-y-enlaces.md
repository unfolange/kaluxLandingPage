# Contacto y enlaces — dónde vive cada dato

El hogar de los datos de contacto es el código: `src/lib/content.ts`. Este archivo no repite los valores; dice dónde están y quién los usa, para que un cambio no deje copias desactualizadas.

| Dato | Constante en `src/lib/content.ts` | También aparece (a mano) en |
|---|---|---|
| Agendamiento (Cal.com) | `CONTACT_URL` | `public/llms.txt` |
| Email | `CONTACT_EMAIL` (pendiente: es un placeholder, ver TODO en el archivo) | `public/llms.txt` |
| WhatsApp | `WHATSAPP_NUMBER`, `WHATSAPP_URL`; `AGRO_WHATSAPP_URL` (mensaje sobre AgroIndex MCP, en `/agroindex-mcp`); `TRAINING_WHATSAPP_URL` (mensaje sobre la formación, en `/formacion`) | — |
| Facebook, Instagram | `FACEBOOK_URL`, `INSTAGRAM_URL` | JSON-LD `sameAs` (lo toma de la constante) |
| Dominio y nombre | `SITE_URL`, `SITE_NAME` | `public/llms.txt` |
| Descripción del sitio | `SITE_DESCRIPTION` | metadatos de `src/app/layout.tsx` (de la constante) |

Reglas:
- En componentes, siempre importar la constante; nunca escribir la URL a mano.
- `public/llms.txt` es texto plano y no puede importar: si cambia una constante de la tabla, actualizar `llms.txt` en el mismo PR.
- El horario de atención se configura en Cal.com, no en el código.
