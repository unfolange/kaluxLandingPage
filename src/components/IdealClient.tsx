import { Frame } from "./Frame";
import { SectionLabel } from "./SectionLabel";

const CRITERIA = [
  {
    tag: "01",
    title: "Operación digitalizada",
    body: "Ya trabajan con CRM, ERP, bases de datos u otros sistemas propios — no parten de cero.",
  },
  {
    tag: "02",
    title: "Volumen de datos real",
    body: "Generan o almacenan información suficiente como para que valga la pena estructurarla.",
  },
  {
    tag: "03",
    title: "No saben por dónde empezar",
    body: "Quieren implementar IA pero no tienen claro cómo organizar su data ni qué proveedor elegir.",
  },
  {
    tag: "04",
    title: "No quieren depender de un proveedor",
    body: "Prefieren no atarse a una sola herramienta, modelo o proveedor de IA.",
  },
];

export function IdealClient() {
  return (
    <Frame id="clientes" colClassName="pb-0 lg:pb-0">
      <SectionLabel number="05">PARA QUIÉN ES</SectionLabel>

      <h2 className="mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]">
        No filtramos por industria ni tamaño. Filtramos por esto.
      </h2>
      <p className="mt-6 max-w-[40rem] leading-[1.65] text-muted">
        Trabajamos con cualquier empresa que quiera implementar IA en
        serio — pyme, corporativo o banco. Lo que importa no es el sector,
        es qué tan lista está tu operación para construir sobre ella.
      </p>

      <div className="cells mt-16 border-b-0 sm:grid-cols-2">
        {CRITERIA.map((c) => (
          <div key={c.tag} className="cell flex gap-5">
            {/* A check mark: each criterion is something to tick off. */}
            <span
              aria-hidden="true"
              className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/60 text-accent"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
                <path d="M2.5 6.2 5 8.5 9.5 3.5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                <span className="sr-only">{c.tag}. </span>
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}
