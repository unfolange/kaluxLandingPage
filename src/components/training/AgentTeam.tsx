/*
 * What a team ends the training with, shown as a picture: the area's
 * information on top, the team in the middle, and its AI agents below, each
 * with one job and a status. Deliberately says nothing about how it is built.
 */

type Status = "done" | "review" | "working";

const AGENTS: { name: string; job: string; status: Status }[] = [
  { name: "Prospectos", job: "Investiga y prioriza", status: "done" },
  { name: "Propuestas", job: "Prepara el borrador", status: "review" },
  { name: "Seguimiento", job: "Escribe a cada cliente", status: "working" },
];

const STATUS_LABEL: Record<Status, string> = {
  done: "Listo",
  review: "Esperando revisión",
  working: "Trabajando",
};

const SOURCES = ["Documentos", "CRM", "Hojas de cálculo"];

/** A robot head in line drawing: the agent. */
export function RobotIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M12 2.5V5.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="2.2" r="1.2" fill="currentColor" />
      <rect x="4.5" y="5.5" width="15" height="12" rx="3.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="9.3" cy="11" r="1.4" fill="currentColor" />
      <circle cx="14.7" cy="11" r="1.4" fill="currentColor" />
      <path d="M9.5 14.5H14.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.5 10V13M21.5 10V13" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 17.5V20.5H16V17.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.5 19C3.5 15.7 6 13.5 9 13.5C12 13.5 14.5 15.7 14.5 19" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16.5" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.3" />
      <path d="M16 13.6C18.6 13.6 20.5 15.5 20.5 18.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function StatusDot({ status }: { status: Status }) {
  if (status === "done") {
    return (
      <svg viewBox="0 0 12 12" className="h-3 w-3 text-accent" fill="none" aria-hidden="true">
        <path d="M2.5 6.2 5 8.5 9.5 3.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`h-1.5 w-1.5 rounded-full ${
        status === "review" ? "bg-holo shadow-[0_0_8px_var(--holo)]" : "bg-accent motion-safe:animate-pulse"
      }`}
    />
  );
}

type AgentTeamProps = {
  /** Accessible description of the whole picture. */
  label: string;
  className?: string;
};

export function AgentTeam({ label, className }: AgentTeamProps) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={`relative rounded-[2px] border border-border bg-panel/70 backdrop-blur-sm ${className ?? ""}`}
    >
      <figcaption className="flex items-center gap-2 border-b border-border px-5 py-3 text-xs text-muted">
        <span className="flex gap-1" aria-hidden="true">
          <i className="h-2 w-2 rounded-full bg-border" />
          <i className="h-2 w-2 rounded-full bg-border" />
          <i className="h-2 w-2 rounded-full bg-border" />
        </span>
        <span className="ml-2">Ejemplo · área comercial</span>
      </figcaption>

      <div className="px-5 pt-6 pb-5">
        {/* The area's information */}
        <ul className="flex flex-wrap justify-center gap-2">
          {SOURCES.map((s) => (
            <li key={s} className="rounded-full border border-border px-2.5 py-0.5 text-[0.6875rem] text-muted">
              {s}
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="mx-auto h-6 w-px bg-gradient-to-b from-border to-accent/70" />

        {/* The team, which directs the agents */}
        <div className="flex justify-center">
          <p className="flex items-center gap-2 rounded-full border border-accent/50 bg-background/60 px-4 py-1.5 text-sm font-semibold text-foreground shadow-[0_0_24px_-6px_var(--accent)]">
            <span className="text-accent">
              <PeopleIcon />
            </span>
            Tu equipo
          </p>
        </div>

        {/* Branches down to each agent */}
        <svg viewBox="0 0 300 28" preserveAspectRatio="none" className="h-7 w-full" fill="none" aria-hidden="true">
          <path d="M150 0V12M50 12H250M50 12V28M150 12V28M250 12V28" stroke="var(--accent)" strokeOpacity="0.55" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* The agents */}
        <ul className="grid grid-cols-3 gap-2">
          {AGENTS.map((a) => (
            <li
              key={a.name}
              className={`flex flex-col items-center rounded-[2px] border bg-background/60 px-2 py-4 text-center ${
                a.status === "review" ? "border-holo/50" : "border-border"
              }`}
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-accent/40 text-accent shadow-[inset_0_0_14px_-4px_var(--accent)]">
                <RobotIcon className="h-6 w-6" />
              </span>
              <span className="mt-3 text-[0.8125rem] font-semibold text-foreground">{a.name}</span>
              <span className="mt-0.5 text-[0.6875rem] leading-snug text-muted">{a.job}</span>
              <span className="mt-3 flex items-center gap-1.5 text-[0.6875rem] font-medium text-foreground/85">
                <StatusDot status={a.status} />
                {STATUS_LABEL[a.status]}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="flex items-center gap-2 border-t border-border px-5 py-3 text-xs text-muted">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-holo shadow-[0_0_8px_var(--holo)]" />
        Una propuesta espera tu aprobación antes de enviarse
      </p>
    </figure>
  );
}
