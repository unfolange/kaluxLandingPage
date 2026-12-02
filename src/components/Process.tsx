import { Frame } from "./Frame";
import { SectionLabel } from "./SectionLabel";

const STEPS = [
  {
    tag: "1",
    title: "Llamada inicial",
    body: "Te mostramos cómo trabajamos y escuchamos tu operación, tus sistemas y tus objetivos con IA.",
  },
  {
    tag: "2",
    title: "Diagnóstico",
    body: "Evaluamos tus sistemas y tus datos, y definimos dónde y cómo construir esa base.",
  },
  {
    tag: "3",
    title: "Estimación",
    body: "Tiempo y costo del proyecto, según el tamaño de tu empresa, tus datos y tus objetivos.",
  },
  {
    tag: "4",
    title: "Construcción",
    body: "Implementamos la infraestructura sobre tus sistemas actuales, sin detener tu operación.",
  },
];

export function Process() {
  return (
    <Frame id="proceso">
      <SectionLabel number="06">CÓMO TRABAJAMOS</SectionLabel>

      <h2 className="mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]">
        Cuatro pasos, desde la primera llamada hasta la infraestructura
        construida.
      </h2>

      {/* The one real sequence on the page: its track fills as you scroll. */}
      <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <span aria-hidden="true" className="absolute inset-x-0 top-5 hidden h-px bg-border lg:block" />
        <span
          aria-hidden="true"
          className="track-fill absolute inset-x-0 top-5 hidden h-px bg-accent shadow-[0_0_8px_var(--accent)] lg:block"
        />
        {STEPS.map((step) => (
          <li key={step.tag} className="relative">
            <span className="relative grid h-10 w-10 place-items-center rounded-[2px] border border-border bg-background text-sm font-semibold text-foreground">
              {step.tag}
            </span>
            <h3 className="mt-6 text-lg font-semibold text-foreground">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </Frame>
  );
}
