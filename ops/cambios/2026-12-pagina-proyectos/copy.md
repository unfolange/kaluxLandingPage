# Copy — Página de proyectos y menú Proyectos

Texto final, en orden de aparición. Lo que está aquí es lo que va al código.

## Metadatos
- title: Proyectos de Kaelux
- description: Productos propios de Kaelux: nuestra tesis de infraestructura aplicada a datos reales, lista para que cualquier modelo de IA la use.

## Secciones

### Hero — `src/app/proyectos/page.tsx`
- Etiqueta: Productos propios
- Titular: Lo que construimos con nuestros propios datos.
- Cuerpo: La misma tesis que aplicamos en cada empresa —información organizada en una capa que cualquier modelo de IA puede usar— llevada a productos propios.

### 01 · PROYECTOS — lista (`src/lib/projects.ts`)
- Titular: Cada uno, una capa de datos lista para cualquier IA.
- Tarjeta AgroIndex MCP: logo (`/AgroIndex-MCP-logo.png`) arriba; estado "Lista de espera"; "Precios mayoristas oficiales de alimentos en Colombia (DANE SIPSA) y pronósticos con su margen de error, listos para cualquier modelo de IA vía MCP."; etiquetas MCP · Agro · Datos públicos.
- CTA: Ver proyecto → `/agroindex-mcp`
- Celda de relleno (solo con un número impar de proyectos, en pantallas de dos columnas): "Más proyectos en camino" / "Cada capa de datos nueva que construyamos aparecerá aquí."

### 02 · TU EMPRESA — cierre
- Titular: Lo mismo, sobre los datos de tu empresa.
- Cuerpo: Construimos esta capa sobre tus sistemas actuales, sin migrarlos y sin atarte a un proveedor.
- CTA: Agendar diagnóstico → Cal.com

### Menú Proyectos — `src/components/ProjectsMenu.tsx`
- Botón: Proyectos
- Cada proyecto: nombre, estado, y una línea (AgroIndex MCP: "Precios de alimentos en Colombia para tu IA").
- Pie: Ver todos los proyectos → `/proyectos`

## Cambios a `public/llms.txt`
En "Productos propios", antes del primer producto: "Todos los proyectos: https://kaelux-ai.com/proyectos".

## Afirmaciones nuevas
Ninguna: la descripción de AgroIndex MCP repite lo aprobado (o pendiente) en el copy de su página.
