import { Frame } from "./Frame";
import { SectionLabel } from "./SectionLabel";

const AGENT_ISSUES = [
  "Vive dentro de una herramienta cerrada, no en tus sistemas",
  "Depende de un solo proveedor y de su precio",
  "Automatiza una tarea puntual, no tu operación",
  "Si cambias de herramienta, pierdes lo construido",
  "Se diseña para reemplazar tareas, no para potenciar personas",
];

const INFRA_TRAITS = [
  "Vive dentro de tus propios sistemas y tus propios datos",
  "Funciona con cualquier modelo, sin atarte a uno solo",
  "Es la base para automatizar y aumentar cualquier proceso futuro",
  "Se queda contigo aunque cambies de proveedor de IA",
  "Se diseña para aumentar la productividad de tu equipo",
];

export function Problem() {
  return (
    <Frame id="problema" colClassName="pb-0 lg:pb-0">
      <SectionLabel number="01">EL PROBLEMA</SectionLabel>

      <h2 className="mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]">
        La industria te vende agentes sueltos. Nadie te está construyendo
        el lugar donde deberían vivir.
      </h2>

      <p className="mt-6 max-w-[40rem] leading-[1.65] text-muted">
        Hoy la mayoría de proveedores de IA te venden herramientas de
        código cerrado, enfocadas en automatizar una tarea aislada. El
        resultado: agentes que no se integran entre sí, no escalan con tu
        operación y te dejan atado a un proveedor específico.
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
