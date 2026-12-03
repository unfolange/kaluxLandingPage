import { Frame } from "./Frame";
import { SectionLabel } from "./SectionLabel";

const CONTRASTS = [
  {
    tag: "AUTOMATIZACIÓN",
    body: "Resuelve una tarea puntual, por separado del resto. Es lo que ofrece la mayoría del mercado.",
  },
  {
    tag: "AUMENTO",
    body: "Mejora la operación completa y trabaja junto al equipo que ya tienes.",
  },
  {
    tag: "NUESTRA APUESTA",
    body: "Una base que hace más capaz a tu equipo. La meta nunca es tener menos gente.",
  },
];

/* The Kaelux mark as a lit outline: each stroke drawn wide in accent, then
   narrower in the background colour on top, leaving a hollow neon edge. */
function MarkOutline() {
  const strokes = ["M26 12 L26 88", "M28 52 L84 14", "M28 52 L84 88"];
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.32] [filter:drop-shadow(0_0_14px_rgb(38_139_255/0.7))_drop-shadow(0_0_40px_rgb(13_71_255/0.5))] sm:h-[36rem] sm:w-[36rem]"
    >
      {strokes.map((d) => (
        <path key={`a${d}`} d={d} stroke="var(--accent)" strokeWidth="13.6" strokeLinecap="square" />
      ))}
      {strokes.map((d) => (
        <path key={`b${d}`} d={d} stroke="var(--background)" strokeWidth="12.4" strokeLinecap="square" />
      ))}
    </svg>
  );
}

export function Philosophy() {
  return (
    <Frame colClassName="pb-0 text-center lg:pb-0">
      <div className="relative py-20 sm:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <MarkOutline />
        </div>
        <div className="relative">
          <SectionLabel number="03" className="justify-center">NUESTRA POSICIÓN</SectionLabel>
          <h2 className="mx-auto mt-8 max-w-4xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[3.5rem]">
            Construimos para que tu equipo haga más con las personas que ya
            tiene.
          </h2>
          <p className="mx-auto mt-8 max-w-[38rem] leading-[1.65] text-muted">
            Buena parte de la IA que se vende hoy busca automatizar tareas
            sueltas y recortar personal. Nosotros vamos por otro lado: que la
            gente que ya trabaja contigo tenga la información a mano y pierda
            menos tiempo en tareas repetitivas.
          </p>
        </div>
      </div>

      <div className="cells border-b-0 text-left sm:grid-cols-3">
        {CONTRASTS.map((c) => {
          const ours = c.tag === "NUESTRA APUESTA";
          return (
            <div
              key={c.tag}
              className={`cell ${ours ? "bg-[linear-gradient(to_bottom,rgb(13_71_255/0.14),transparent)]" : ""}`}
            >
              <p className={`text-xs font-semibold tracking-[0.16em] ${ours ? "text-foreground" : "text-accent"}`}>
                {c.tag}
              </p>
              <p className={`mt-3 text-sm leading-relaxed ${ours ? "text-foreground/90" : "text-muted"}`}>
                {c.body}
              </p>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}
