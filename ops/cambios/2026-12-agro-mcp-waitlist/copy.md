# Copy — Agro Commodity MCP con lista de espera

Texto final, en orden de aparición. Lo que está aquí es lo que va al código. Cifras: el MCP (internamente "AgroIndex MCP"), datos SIPSA al 27-nov-2026 (boletín diario) y semana del 9-nov-2026 (boletín semanal), precios mayoristas en COP/kg.

## Metadatos
- title: `AgroIndex MCP: precios de alimentos para tu IA` (la plantilla agrega ` · Kaelux`)
- description: `Precios mayoristas de alimentos en Colombia (DANE SIPSA) y pronósticos con su margen de error, listos para cualquier IA vía MCP. Únete a la lista de espera.` (151 caracteres)
- OG / Twitter: mismo título y descripción.
- canonical: `/agroindex-mcp` (antes `/agro`; cambiado el 2026-12-02 en [2026-12-pagina-proyectos](../2026-12-pagina-proyectos/CONTEXT.md))


## Navegación
- Header en `/agro`: El mercado (`#mercado`) · Temporadas (`#temporadas`) · Pronósticos (`#pronosticos`) · Recetas (`#recetas`). CTA: **Unirme a la lista** → `#lista`. El logo lleva a `/`.
- Header en `/`: se agrega **AgroIndex** (forma corta, `AGRO_SHORT_NAME`, para que quepa) → `/agro` al final de la navegación.
- Footer (las dos páginas): El problema, Cómo lo hacemos, Para quién es, Proceso (como `/#…`), **AgroIndex MCP** → `/agro`, email.

## Secciones

Versión 2 (2026-12-02): página centrada en datos. Cada sección abre con la pregunta que alguien le haría a su IA (burbuja "Tú") y la responde con un gráfico interactivo hecho con datos reales del MCP. Datos de todos los gráficos: `src/lib/agro-data.ts`.

### Hero — `src/app/agro/page.tsx`
- Etiqueta (pill): `Producto Kaelux · Lista de espera abierta`
- Titular (h1): **Los precios de los alimentos en Colombia, listos para tu IA.**
- Cuerpo: AgroIndex MCP conecta tu asistente de IA con los precios mayoristas oficiales del DANE. Pregúntale en español dónde comprar, cuándo y cuánto te va a costar. Todo lo que ves en esta página salió de ahí.
- Cifras: **371** productos · **107** mercados · **2017** desde
- Formulario: ver *Formulario*.
- Tarjeta a la derecha (`SeasonPicker`): `CALENDARIO DE PRECIOS` / **¿Qué suele estar barato en {mes}?** Selector de 12 meses (empieza en diciembre). Frase: En {mes}, lo más barato frente a su tendencia: **{producto}**, {n}% por debajo ({años} años de datos). Lista de 12 productos con barras divergentes. Leyenda: más barato que su tendencia · más caro · "·" patrón débil.
- Ícono de fondo: aguacate, tomate, mazorca, pescado, limón, huevo, zanahoria (decorativos).

### Cinta de movimientos — `Ticker`
Los 14 mayores cambios de 4 semanas (verdura, fruta, carne, pescado, huevo), con ▲/▼ y ciudad. Se detiene al pasar el puntero; quieta con movimiento reducido.

### Formulario — `src/components/agro/WaitlistForm.tsx`
- Campo: `Tu correo` (placeholder `tu@empresa.com`)
- Campo: `¿Desde dónde lo usarías?` (opcional) — Restaurante o cocina · Compras o distribución · Agroindustria o procesador · Análisis o datos · Otro
- Casilla: Autorizo a Kaelux a usar mi correo solo para avisarme sobre AgroIndex MCP. Puedo pedir que lo borren cuando quiera escribiendo a {CONTACT_EMAIL}.
- Botón: **Unirme a la lista de espera** (mientras envía: `Guardando…`)
- Nota bajo el botón: Sin fecha de lanzamiento todavía. Te escribimos cuando abramos el acceso.
- Éxito: **Listo, estás en la lista.** Te escribimos a {email} cuando abramos el acceso.
- Ya inscrito: **Ese correo ya está en la lista.** Te escribimos cuando abramos el acceso.
- Errores: `Escribe un correo válido.` · `Marca la casilla para poder guardarlo.` · `No pudimos guardar tu correo. Intenta de nuevo en un momento o escríbenos por WhatsApp.`


### 01 · EL MERCADO ESTA SEMANA — `#mercado`
- Titular: **Qué subió y qué bajó, de la verdura a la carne.**
- Cuerpo: El cambio de precio de las últimas cuatro semanas en los mercados mayoristas, con el contexto que hace falta para entenderlo. Toca un producto para ver su año.
- Pregunta: ¿Qué productos se movieron más este mes en Corabastos?
- Gráfico (`MoversChart`): pestañas Verduras · Frutas · Tubérculos · Carnes · Pescados y huevos. Barras divergentes (◀ Bajaron / Subieron ▶); panel Detalle con precio y cambio a 4 semanas, 3 meses y 1 año. Pie: Precio mayorista, semana del 9 nov 2026.
- Lecturas por pestaña:
  - Verduras: El brócoli sube 58% en la época del año en que suele estar más barato. La habichuela cae 61%: en cada uno de los últimos 9 años subió en enero.
  - Frutas: El mango Tommy cae 56% en cuatro semanas: es su temporada. En los últimos 9 años bajó de septiembre a diciembre todos los años.
  - Tubérculos: La papa criolla rebota más de 30% en un mes. La papa pastusa está quieta este mes, pero cuesta 2,4 veces lo de hace un año.
  - Carnes (Medellín): Res y pollo suben; el cerdo baja en casi todos sus cortes. El lomo fino de res sube 16% en cuatro semanas y 33% en un año.
  - Pescados y huevos: El huevo rojo B sube 58% en tres meses. El pescado se mueve poco: el calamar entero es la excepción, con −30%.

### 02 · DÓNDE COMPRAR — `#mercados`
- Titular: **El mismo kilo, la misma semana, hasta tres veces más caro.**
- Cuerpo: El mismo producto en todos los mercados que lo reportan, del más barato al más caro.
- Pregunta: ¿Dónde está más barato el aguacate hass esta semana?
- Gráfico (`MarketSpread`): pestañas Aguacate hass · Limón Tahití · Pechuga de pollo · Tomate chonto · Papa pastusa. Cifra grande "Diferencia entre extremos"; tarjetas Más barato / Más caro; barras por mercado con la mediana; Bogotá y Medellín resaltados. Pie: {n} mercados · COP/kg mayorista · semana del 9 nov 2026. Parte de la diferencia puede ser calidad y transporte.
- Lecturas:
  - Hass: Bogotá paga 96% más que Medellín. Los cinco mercados más baratos del país están en Antioquia, donde se cultiva.
  - Limón: De 1.438 pesos en Santa Bárbara a 4.773 en Chiquinquirá: 3,3 veces más por el mismo kilo, la misma semana.
  - Pechuga: En Medellín, 11.175 pesos en la plaza Minorista y 19.550 en la Central Mayorista: 75% de diferencia dentro de la misma ciudad.
  - Tomate: Ibagué tiene el más barato del país; Buenaventura paga 75% más. Bogotá queda en la mitad barata.
  - Papa: La papa es de los productos más parejos del país: 49% entre el mercado más barato y el más caro.

### 03 · CUÁNDO COMPRAR — `#temporadas`
- Titular: **Cada producto tiene su calendario. Nueve años lo muestran.**
- Cuerpo: Cuánto se aleja el precio de su tendencia en cada mes del año, sin la inflación. Verde azulado, más barato de lo normal; naranja, más caro.
- Pregunta: ¿En qué meses suele estar más barato el mango?
- Gráfico (`SeasonCalendar`): mapa de calor de 12 productos × 12 meses (tabla HTML), ordenado de patrón más fuerte a más débil. Panel con la fuerza del patrón, columnas por mes y las ventanas recurrentes con sus años ("Sube 147% de junio a septiembre (10 de 10 años)"). Pie: Estadística de {n} años de SIPSA, sin el efecto de la inflación. No es un pronóstico.

### 04 · PRONÓSTICOS — `#pronosticos`
- Titular: **No te vendemos certezas. Te mostramos el margen de error.**
- Cuerpo: Cada pronóstico llega con su intervalo y con cuánto se equivocó el modelo en datos que nunca vio, comparado con suponer que el precio se queda igual. Hoy hay modelos para aguacate en Bogotá y Medellín: el diario se equivoca entre 19% y 29% menos que esa referencia.
- Pregunta: ¿Cuánto va a costar el aguacate en Medellín en un mes?
- Gráfico (`ForecastExplorer`): pestañas Aguacate · Medellín · diario / Aguacate · Bogotá · diario / Hass · Bogotá · semanal. Abanico (observado, pronóstico, 80%, 95%), lectura del plazo elegido y barras de error frente al ingenuo por plazo (línea 1,0).
  - Plazo que gana: A este plazo se equivocó **{n}% menos** que suponer que el precio no cambia, en datos que nunca vio.
  - Plazo que no gana (hass 13 y 26 semanas): A este plazo **no le gana** a suponer que el precio no cambia ({x}). La herramienta lo dice y le da menos peso.
  - Pie: Más bajo es mejor; la línea punteada (1,0) es suponer que el precio no cambia. En promedio: {x}; {n} de 6 plazos le ganan al ingenuo. Aún no hay historial en vivo.
- LO QUE HACE HOY: Historia, comparación entre mercados y temporadas para 371 productos. · Pronósticos con intervalos para aguacate en Bogotá y Medellín. · Cada patrón dice cuántos años lo respaldan.
- LO QUE TODAVÍA NO: Pronósticos para todos los productos: hoy solo aguacate. Si necesitas otro, lo pides y se prioriza por demanda. · Precios al consumidor: son precios mayoristas. · Ahorros garantizados: es apoyo para decidir, junto con tus cotizaciones.

### 05 · ¿COMPRO O ESPERO? — `#senal`
- Titular: **Una respuesta directa, con la evidencia a la vista.**
- Cuerpo: La señal junta el modelo y la temporada, y dice cuándo no coinciden. No decide por ti: te muestra por qué.
- Pregunta: Tengo que comprar aguacate. ¿Lo hago ya o espero?
- Tarjetas (`SignalCards`), aguacate Medellín y hass Bogotá: veredicto **Esperar**, confianza media, último dato, cambio esperado (−5,2% / −7,2%), posición del precio frente a los últimos 3 años (más caro que el 94% / 81% del tiempo), evidencia por fila.
  - Medellín: Modelo y temporada no coinciden, por eso la confianza es media. La respuesta lo dice.
  - Hass: Aquí la evidencia apunta en la misma dirección, pero el modelo semanal de hass apenas iguala a suponer que el precio no cambia.

### 06 · CUÁNTO CUESTA TU RECETA — `#recetas`
- Titular: **El mismo plato, un precio distinto cada mes.**
- Cuerpo: Dale tu receta y te dice cuánto cuesta hoy a precio mayorista, cuánto ha variado y qué ingrediente pesa más.
- Pregunta: ¿Cuánto me cuesta hoy una tanda de guacamole y cómo ha cambiado?
- Gráfico (`RecipeCost`): pestañas Guacamole · Ajiaco · Sancocho. Costo de hoy, ingredientes con su peso en el costo, línea de 24 meses con el mes más barato y el más caro ("Del mes más barato al más caro: +{n}%").
  - Guacamole: La misma receta osciló 79% en dos años. El aguacate es el 80% del costo, y es lo único con pronóstico: −1,8% en un mes y −2,9% en tres. (Proyección punteada: solo el aguacate tiene modelo; el resto se mantiene al precio de hoy.)
  - Ajiaco: La pechuga es el 56% del costo. Sus tres papas juntas pesan menos que el pollo.
  - Sancocho: La costilla de res es el 79% del costo. La olla cuesta 20% más que en diciembre de 2024.

### 07 · PARA QUIÉN ES — `#para-quien`
- Titular: **Para quien compra, vende o analiza alimentos.**
- Celdas con ícono: **Restaurantes y cocinas** — Cuánto cuesta cada receta hoy y en los próximos meses, y cuándo conviene comprar. · **Compras y distribución** — Dónde está más barato cada producto y si es momento de comprar o de esperar. · **Agroindustria** — El costo de tus materias primas y el riesgo de precio para armar el presupuesto. · **Análisis y datos** — Historia, temporadas y comparaciones entre mercados, listas para tu propio agente o modelo.

### 08 · CÓMO SE USA — `#como-funciona`
- Titular: **Se conecta a la IA que ya usas.**
- Cuerpo: AgroIndex MCP funciona con el Model Context Protocol (MCP), el estándar abierto para que los modelos de IA consulten fuentes externas. Lo agregas a tu asistente y le preguntas como a un analista.
- Pasos:
  1. **Te damos acceso** — Cuando abramos, quienes estén en la lista reciben su acceso primero.
  2. **Lo conectas** — A Claude, ChatGPT o cualquier cliente compatible con MCP, en unos minutos.
  3. **Preguntas** — Precios, mercados, temporadas, pronósticos y costo de recetas, en español.
- Cierre: Es la tesis de Kaelux aplicada a nuestros propios datos: información organizada en una capa que sirve a cualquier modelo. → enlace **Conoce Kaelux** → `/`

### 09 · LISTA DE ESPERA — `#lista`
- Encima de la etiqueta: fila de íconos (mango, brócoli, papa, pollo, plátano), decorativa.
- Titular: **Sé de los primeros en usarlo.**
- Cuerpo: Todavía no tiene fecha de lanzamiento. Déjanos tu correo y te escribimos cuando abramos el acceso. Nada más.
- Formulario (igual al del hero).
- Secundario: **Tengo una pregunta** → WhatsApp con el mensaje "Hola, tengo una pregunta sobre AgroIndex MCP."


### Nota de fuente (al final de `main`)
Fuente: DANE, SIPSA. Precios mayoristas en pesos colombianos por kilo, salvo los huevos (por unidad). Boletín diario al 27 de noviembre de 2026 y semanal a la semana del 9 de noviembre de 2026. Las temporadas son estadística de años pasados, no pronósticos.

### Datos que quedaron fuera a propósito
- Apio, acelga, calabaza y calabacín: parecen precios por unidad registrados como por kilo.
- Piernas de pollo (5.075, −52% en un año): dato sospechoso.
- Series duplicadas: papa superior = papa pastusa, plátano maduro = plátano verde, naranja sweet = valencia; se muestra una sola.
- Huevos: el MCP los etiqueta COP/kg, pero 503 pesos es claramente por unidad; la página dice "por unidad".

## Cambios a `public/llms.txt`
Agregar antes de "## Contacto":

```
## Productos propios

### AgroIndex MCP (lista de espera)

Página: https://kaelux-ai.com/agroindex-mcp

AgroIndex MCP es un servidor de Model Context Protocol (MCP) de Kaelux con los precios mayoristas oficiales de alimentos en Colombia (DANE SIPSA, en pesos colombianos por kilo): 371 productos en 107 mercados, con historia desde 2017. Permite a cualquier modelo de IA consultar historia de precios, comparar mercados, analizar estacionalidad y tendencia, estimar el costo de una receta y obtener pronósticos con intervalos y evidencia de precisión.

- Los pronósticos con modelos de machine learning existen hoy solo para aguacate en Bogotá y Medellín; el resto de productos tiene análisis histórico y estacional.
- Son precios mayoristas, no precios al consumidor.
- Estado: lista de espera abierta, sin fecha de lanzamiento.
```

## Afirmaciones nuevas
Todas son del producto, no de Kaelux como consultoría; van a la fila de producto en `posicionamiento.md` si se aprueban.
- [NUEVA] AgroIndex MCP: 371 productos, 107 mercados, historia desde 2017 (fuente: `get_data_sources`, 27-nov-2026).
- [NUEVA] Pronóstico diario de aguacate en Medellín: 29% menos error que la persistencia ingenua en datos de prueba (`get_price_forecast`, 6 de 6 horizontes la superan).
- [NUEVA] Pronósticos solo para aguacate (7 series) en Bogotá y Medellín.
- [NUEVA] Se conecta a Claude, ChatGPT o cualquier cliente compatible con MCP.
- [NUEVA] Quienes estén en la lista reciben acceso primero.

- [NUEVA] Cifras de los gráficos (movimientos, comparación entre mercados, temporadas, señal de compra, recetas): `src/lib/agro-data.ts`, tomadas del MCP el 2026-12-02. Cada lectura de la página sale de esos números; revisar con el cambio de datos.
