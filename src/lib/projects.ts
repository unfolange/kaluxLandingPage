// Kaelux's own projects. One entry per project: the /proyectos page, the
// header's "Proyectos" menu, the footer and the sitemap all read this list,
// so adding a project here is enough to show it everywhere.

import { AGRO_NAME, AGRO_PATH } from "./agro";

export const PROJECTS_PATH = "/proyectos";

export type ProjectStatus = "lista-de-espera" | "disponible" | "en-desarrollo";

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  "lista-de-espera": "Lista de espera",
  disponible: "Disponible",
  "en-desarrollo": "En desarrollo",
};

export type Project = {
  name: string;
  /** Route of the project's own page. */
  href: string;
  /** One line, for the header menu. */
  tagline: string;
  /** Two or three sentences, for the /proyectos card. */
  summary: string;
  status: ProjectStatus;
  tags: string[];
  /** Optional wide logo in public/ (about 3:1), shown at the top of the card. */
  logo?: { src: string; width: number; height: number };
};

export const PROJECTS: Project[] = [
  {
    name: AGRO_NAME,
    href: AGRO_PATH,
    tagline: "Precios de alimentos en Colombia para tu IA",
    summary:
      "Precios mayoristas oficiales de alimentos en Colombia (DANE SIPSA) y pronósticos con su margen de error, listos para cualquier modelo de IA vía MCP.",
    status: "lista-de-espera",
    tags: ["MCP", "Agro", "Datos públicos"],
    logo: { src: "/AgroIndex-MCP-logo.png", width: 2172, height: 724 },
  },
];
