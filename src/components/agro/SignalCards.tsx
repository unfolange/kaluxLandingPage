import { SIGNALS } from "@/lib/agro-data";
import { formatCop, formatPct } from "./format";
import { ProduceIcon } from "./ProduceIcon";

export function SignalCards() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
      {SIGNALS.map((s) => (
        <article key={s.market} className="flex flex-col rounded-[2px] border border-border bg-panel/50 p-5 sm:p-6">
          <header className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-accent/50 text-accent">
                <ProduceIcon name={s.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold text-foreground">{s.title}</h3>
                <p className="text-xs text-muted">{s.market}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="rounded-full border border-cheap/60 bg-cheap/15 px-3 py-1 text-sm font-semibold text-foreground">
                {s.verdict}
              </p>
              <p className="mt-1 text-[0.6875rem] text-muted">confianza {s.confidence}</p>
            </div>
          </header>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted">Último dato, {s.asOf}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{formatCop(s.price)}</p>
              <p className="text-xs text-muted">COP/kg</p>
            </div>
            <div>
              <p className="text-xs text-muted">Cambio esperado</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-cheap">{formatPct(s.expected, 1)}</p>
              <p className="text-xs text-muted">voto ponderado de la evidencia</p>
            </div>
          </div>

          {/* Where today's price sits in its 3-year range. */}
          <div className="mt-6">
            <div className="flex justify-between text-xs text-muted">
              <span>Precio de hoy frente a los últimos 3 años</span>
              <span className="text-foreground">más caro que el {s.percentile}% del tiempo</span>
            </div>
            <div
              className="relative mt-2 h-2.5 rounded-full"
              style={{ background: "linear-gradient(to right, var(--cheap), var(--mid) 50%, var(--dear))" }}
              aria-hidden="true"
            >
              <span
                className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground shadow"
                style={{ left: `${s.percentile}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-[0.625rem] text-muted" aria-hidden="true">
              <span>más barato</span>
              <span>tendencia: {s.trend}</span>
              <span>más caro</span>
            </div>
          </div>

          <ul className="mt-6 divide-y divide-border border-y border-border text-sm">
            {s.evidence.map((e) => (
              <li key={e.kind} className={`grid grid-cols-[6.5rem_1fr_4.75rem] items-center gap-3 py-2.5 ${e.weak ? "opacity-60" : ""}`}>
                <span className="text-xs text-muted">{e.kind}</span>
                <span className="text-xs text-foreground/85">{e.text}</span>
                <span className="text-right font-semibold whitespace-nowrap tabular-nums text-foreground">
                  <span className={e.change < 0 ? "text-cheap" : "text-dear"} aria-hidden="true">{e.change < 0 ? "▼" : "▲"}</span> {formatPct(e.change, 1)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-muted">{s.caveat}</p>
        </article>
      ))}
    </div>
  );
}
