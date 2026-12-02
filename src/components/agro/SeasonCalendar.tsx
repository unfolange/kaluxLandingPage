"use client";

import { useState } from "react";
import { MONTHS, MONTHS_LONG, SEASONS } from "@/lib/agro-data";
import { divergingFill, formatPct } from "./format";
import { ProduceIcon } from "./ProduceIcon";

function strengthLabel(s: number) {
  if (s >= 0.5) return "Patrón fuerte";
  if (s >= 0.25) return "Patrón claro";
  if (s >= 0.15) return "Patrón moderado";
  return "Patrón débil: pesan más la tendencia y los choques";
}

export function SeasonCalendar() {
  const [selected, setSelected] = useState(0);
  const [hoverMonth, setHoverMonth] = useState<number | null>(null);
  const s = SEASONS[selected];
  const max = Math.max(...s.index.map(Math.abs));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="relative overflow-x-auto rounded-[2px] border border-border bg-panel/50 p-3 sm:p-4">
        <table className="w-full min-w-[40rem] border-separate border-spacing-[3px] text-xs">
          <caption className="sr-only">
            Índice estacional por mes: porcentaje por encima o por debajo de la tendencia de precio de cada producto.
          </caption>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-panel text-left font-medium text-muted sm:static sm:bg-transparent">
                <span className="sr-only">Producto</span>
              </th>
              {MONTHS.map((m, i) => (
                <th key={m} scope="col" className={`pb-1 text-center font-medium ${hoverMonth === i ? "text-foreground" : "text-muted"}`}>
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SEASONS.map((row, r) => (
              <tr key={row.product} className={r === selected ? "outline outline-1 outline-accent/60" : ""}>
                <th scope="row" className="sticky left-0 z-10 bg-panel pr-2 text-left font-normal sm:static sm:bg-transparent">
                  <button
                    type="button"
                    onClick={() => setSelected(r)}
                    aria-pressed={r === selected}
                    className={`flex w-full items-center gap-2 rounded-[2px] px-1.5 py-1 text-left transition-colors ${
                      r === selected ? "text-foreground" : "text-muted hover:text-foreground"
                    }`}
                  >
                    <ProduceIcon name={row.icon} className="h-4 w-4 shrink-0" />
                    <span className="max-w-[7.5rem] truncate sm:max-w-none">{row.product}</span>
                  </button>
                </th>
                {row.index.map((v, m) => (
                  <td
                    key={m}
                    onMouseEnter={() => setHoverMonth(m)}
                    onMouseLeave={() => setHoverMonth(null)}
                    onClick={() => setSelected(r)}
                    title={`${row.product}, ${MONTHS_LONG[m]}: ${formatPct(v)} frente a su tendencia`}
                    className="h-7 min-w-[2.25rem] cursor-pointer rounded-[2px] text-center align-middle"
                    style={{ background: divergingFill(v) }}
                  >
                    {/* Labels only on strong cells; dark text once the fill gets bright enough. */}
                    <span
                      className={`tabular-nums ${
                        Math.abs(v) >= 45 ? "font-semibold text-background" : Math.abs(v) >= 25 ? "text-foreground" : "sr-only"
                      }`}
                    >
                      {formatPct(v)}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3 flex flex-wrap items-center gap-3 px-1 text-[0.6875rem] text-muted">
          <span>Más barato que su tendencia</span>
          <span
            aria-hidden="true"
            className="h-2.5 w-40 rounded-[2px]"
            style={{ background: "linear-gradient(to right, var(--cheap), var(--mid), var(--dear))" }}
          />
          <span>Más caro</span>
          <span className="ml-auto">Ordenado de patrón más fuerte a más débil. Toca una fila.</span>
        </div>
      </div>

      <aside className="rounded-[2px] border border-border bg-panel/50 p-5" aria-live="polite">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/50 text-accent">
            <ProduceIcon name={s.icon} className="h-7 w-7" />
          </span>
          <div>
            <p className="text-lg font-semibold text-foreground">{s.product}</p>
            <p className="text-xs text-muted">{s.market}</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-baseline justify-between text-xs">
            <span className="text-muted">{strengthLabel(s.strength)}</span>
            <span className="tabular-nums text-foreground">{s.strength.toFixed(2).replace(".", ",")}</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-mid" aria-hidden="true">
            <div className="h-full rounded-full bg-accent" style={{ width: `${s.strength * 100}%` }} />
          </div>
        </div>

        {/* Twelve months as diverging columns around the trend line. */}
        <div className="mt-6 grid h-36 grid-cols-12 items-stretch gap-[3px]" aria-hidden="true">
          {s.index.map((v, m) => {
            const h = (Math.abs(v) / max) * 50;
            return (
              <div key={m} className="relative">
                <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
                <div
                  className={`absolute inset-x-0 ${v < 0 ? "rounded-b-[3px]" : "rounded-t-[3px]"}`}
                  style={{
                    top: v < 0 ? "50%" : `${50 - h}%`,
                    height: `${Math.max(h, 0.8)}%`,
                    background: divergingFill(v),
                  }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1 grid grid-cols-12 gap-[3px] text-center text-[0.625rem] text-muted" aria-hidden="true">
          {MONTHS.map((m) => (
            <span key={m}>{m.slice(0, 1).toUpperCase()}</span>
          ))}
        </div>

        <ul className="mt-6 space-y-3 border-t border-border pt-5">
          {s.windows.map((w) => (
            <li key={w} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
              <span className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {w}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-muted">
          Estadística de {s.years} años de SIPSA, sin el efecto de la inflación. No es un pronóstico.
        </p>
      </aside>
    </div>
  );
}
