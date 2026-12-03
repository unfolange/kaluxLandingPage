# Redacción: cómo escribir el texto del sitio

Lo usa: 02_copy (siempre), y cualquier sesión que toque texto visible en `src/`, `public/llms.txt` o metadatos. El tono general está en [marca-y-voz](marca-y-voz.md); este archivo baja eso a reglas concretas para que el texto suene escrito por una persona y no generado.

Decisiones del equipo (2026-12-02): **tuteo**, **"nosotros" como empresa** (sin hablar del tamaño del equipo ni de una persona en particular), **una sola frase de contraste en todo el sitio (el titular del hero)** y **sin casos ni clientes inventados**: todavía no hay casos públicos, así que el texto se apoya en el método, explicado con detalle.

## Quién habla y a quién

- Habla Kaelux en plural: "organizamos", "construimos", "revisamos". No "yo", no "Kaelux hace…" en tercera persona dentro de la página (en metadatos y `llms.txt` sí se puede).
- Le habla a quien dirige o decide en una empresa, de tú: "tu empresa", "tu equipo", "cuéntanos". Nunca "usted", nunca voseo.
- Escribe como lo dirías en una llamada con un cliente: claro, tranquilo, sin vender de más.

## Reglas de puntuación y forma

1. **Sin raya (—) en texto visible.** Es la marca más obvia de texto generado. En su lugar: punto y frase nueva, coma, dos puntos o paréntesis. En títulos de página y `alt`, usa `·` o coma. La única raya permitida es el guion que se muestra en una tabla o gráfico cuando no hay dato.
2. **Una idea por frase.** Si una frase necesita una raya o tres comas para sostenerse, son dos frases.
3. **Nada de "No X. Y."** fuera del hero (*No compres agentes. Construye infraestructura.*). Tampoco sus variantes: "No es X, es Y", "X, no Y" al final de una frase, "No filtramos por A. Filtramos por B."
4. **Nada de listas de tres por reflejo.** "Más contexto, menos fricción y menos trabajo manual" suena a plantilla. Di la cosa una vez: "tiene la información a mano".
5. **Nada de remates con dos puntos.** "El resultado: …", "La clave: …". Escribe la frase completa.
6. **Nada de coletillas de futuro.** "Hoy, y el que venga después", "hoy y a medida que la tecnología cambie". Si importa que algo dure, dilo concreto: "si mañana cambias de modelo, la base sigue igual".
7. **El cuerpo no repite el titular.** Si el H2 dice "Organizamos tu información para que cualquier IA pueda usarla", el párrafo dice otra cosa.
8. **Titulares de una frase.** Mejor una frase normal que dos fragmentos con punto.

## Palabras

| En vez de | Usa |
|---|---|
| potenciar, potencia | ayudar, mejorar, hacer más capaz |
| de punta a punta | completo, todo conectado |
| en aislamiento | por separado, aislado |
| reducir cabezas | recortar personal |
| data | datos |
| soluciones de IA (repetido) | IA, usar IA |
| implementar y escalar | usar, crecer |
| tesis (en la página) | lo que hacemos, nuestra forma de trabajar |
| el modelo open-source | un modelo de código abierto |
| la industria (como villano) | la mayoría de proveedores, el mercado |

Siguen valiendo las palabras de la marca de [marca-y-voz](marca-y-voz.md): infraestructura, capa, base, sin migrar, sin atarte a un proveedor, cualquier modelo, diagnóstico.

## Qué no inventar

- Clientes, logos, cifras de resultados, años de experiencia, tamaño del equipo, ciudad.
- Que el diagnóstico o la estimación son gratis: solo la llamada inicial es sin costo.
- Cualquier afirmación que no esté en [posicionamiento](posicionamiento.md) va marcada `[NUEVA]` en el `copy.md` del cambio.

## Antes y después (del sitio real)

| Antes | Después |
|---|---|
| El modelo se puede cambiar — la base que construimos contigo, no. | Los modelos cambian cada pocos meses. Por eso lo que construimos no depende de ninguno: si mañana quieres cambiar, la base sigue siendo la misma. |
| No filtramos por industria ni tamaño. Filtramos por esto. | Trabajamos mejor con empresas que cumplen estas cuatro condiciones. |
| El resultado: agentes que no se integran entre sí, no escalan con tu operación y te dejan atado a un proveedor específico. | Con el tiempo terminas con varios agentes que no se hablan entre sí y que solo funcionan con el proveedor que los vendió. |
| Infraestructura que hace a tu equipo más capaz — no un equipo más pequeño. | Una base que hace más capaz a tu equipo. La meta nunca es tener menos gente. |
| Cuéntanos qué tienes. Te decimos qué se puede construir. | Cuéntanos qué sistemas tienes y te decimos qué se puede construir. |

## Revisión rápida

Antes de dar un texto por terminado:

```sh
grep -rn "—" src public --include=*.tsx --include=*.ts --include=*.txt
```

Solo deben quedar rayas en comentarios de código o como marcador de dato vacío. Luego lee el texto en voz alta: si no lo dirías así en una llamada, reescríbelo.
