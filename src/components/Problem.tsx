import { Frame } from "./Frame";
import { SectionLabel } from "./SectionLabel";

const AGENT_ISSUES = [
  "Vive dentro de una herramienta cerrada, no en tus sistemas",
  "Depende de un solo proveedor y de su precio",
  "Automatiza una tarea puntual, no tu operación",
  "Si cambias de herramienta, pierdes lo construido",
  "Está pensado para quitarle tareas a la gente, no para ayudarla",
];

const INFRA_TRAITS = [
  "Vive dentro de tus propios sistemas y tus propios datos",
  "Funciona con cualquier modelo, sin atarte a uno solo",
  "Sirve de base para cualquier proceso que quieras mejorar después",
  "Se queda contigo aunque cambies de proveedor de IA",
  "Está pensada para que tu equipo rinda más",
];

export function Problem() {
  return (
    <Frame id="problema" colClassName="pb-0 lg:pb-0">
      <SectionLabel number="01">EL PROBLEMA</SectionLabel>

      <h2 className="mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]">
        Te ofrecen agentes de IA, pero casi nadie se ocupa del entorno donde
        deberían funcionar.
      </h2>

      <p className="mt-6 max-w-[40rem] leading-[1.65] text-muted">
        La mayoría de proveedores de IA ofrecen herramientas cerradas que
        automatizan una sola tarea. Con el tiempo terminas con varios agentes
        que no se hablan entre sí y que solo funcionan con el proveedor que
        los vendió.
      </p>

      <div className="cells mt-16 border-b-0 md:grid-cols-2">
        <div className="cell">
          <p className="text-xs font-semibold tracking-[0.16em] text-muted">LO QUE TE VENDEN</p>
          <p className="mt-2 text-xl font-medium text-muted line-through decoration-border">
            Un agente aislado
          </p>
          <ul className="mt-8 space-y-4">
            {AGENT_ISSUES.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-[0.6rem] h-px w-3 shrink-0 bg-border" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="cell bg-[radial-gradient(ellipse_80%_70%_at_100%_0%,rgb(13_71_255/0.16),transparent_70%)]">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent">LO QUE CONSTRUIMOS</p>
          <p className="mt-2 text-xl font-medium text-foreground">Una capa de infraestructura</p>
          <ul className="mt-8 space-y-4">
            {INFRA_TRAITS.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-accent shadow-[0_0_8px_var(--accent)]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}
