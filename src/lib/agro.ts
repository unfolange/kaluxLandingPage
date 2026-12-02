// AgroIndex MCP: the food-commodity price MCP. Names and helpers shared by the
// page, header and footer. Chart data lives in ./agro-data.ts.

// Public product name (decided 2026-12-02). Every UI text, metadata and the
// JSON-LD read it from here.
export const AGRO_NAME = "AgroIndex MCP";

export const AGRO_PATH = "/agroindex-mcp";

export const AGRO_PROFILES = [
  { value: "restaurante", label: "Restaurante o cocina" },
  { value: "compras", label: "Compras o distribución" },
  { value: "agroindustria", label: "Agroindustria o procesador" },
  { value: "analisis", label: "Análisis o datos" },
  { value: "otro", label: "Otro" },
] as const;

export type AgroProfile = (typeof AGRO_PROFILES)[number]["value"];

/** "11675" -> "11.675" (Colombian thousands separator), same on server and client. */
export function formatCop(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

