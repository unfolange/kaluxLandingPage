import { Frame } from "./Frame";
import { SectionLabel } from "./SectionLabel";

const MODELS = ["Claude", "GPT", "Gemini", "Llama", "Mistral", "DeepSeek"];

export function ModelAgnostic() {
  return (
    <Frame id="model-agnostic">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <div>
          <SectionLabel number="04">SIN ATARTE A UN PROVEEDOR</SectionLabel>
          <h2 className="mt-6 text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]">
            Funciona con el modelo que uses hoy y con los que salgan después.
          </h2>
          <p className="mt-6 max-w-[34rem] leading-[1.65] text-muted">
            Los modelos cambian cada pocos meses. Por eso lo que construimos
            no depende de ninguno: si mañana quieres cambiar, la base sigue
            siendo la misma.
          </p>
        </div>

        {/* One connector line; every model hangs from it, including the next one. */}
        <ul className="flex flex-wrap gap-3 sm:border-t sm:border-accent/40">
          {MODELS.map((model) => (
            <li key={model} className="group flex flex-col items-center">
              <span
                aria-hidden="true"
                className="hidden h-6 w-px bg-border transition-colors duration-200 group-hover:bg-accent group-hover:shadow-[0_0_8px_var(--accent)] sm:block"
              />
              <span className="rounded-full border border-border bg-panel/50 px-4 py-2 text-sm font-medium text-muted transition-colors duration-200 group-hover:border-accent/70 group-hover:text-foreground">
                {model}
              </span>
            </li>
          ))}
          <li className="flex flex-col items-center">
            <span aria-hidden="true" className="hidden h-6 w-px bg-accent/50 sm:block" />
            <span className="rounded-full border border-dashed border-accent/60 px-4 py-2 text-sm font-medium text-accent">
              o un modelo de código abierto
            </span>
          </li>
        </ul>
      </div>
    </Frame>
  );
}
