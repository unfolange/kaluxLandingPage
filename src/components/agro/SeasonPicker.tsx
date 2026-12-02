"use client";

import { useMemo, useState } from "react";
import { MONTHS, MONTHS_LONG, SEASONS } from "@/lib/agro-data";
import { divergingFill, formatPct } from "./format";
import { ProduceIcon } from "./ProduceIcon";


/** Hero card: pick a month, see what is usually cheap or dear then. */
export function SeasonPicker() {
  // December: the month after the latest data (Nov 2026).
  const [month, setMonth] = useState(11);

  const rows = useMemo(
    () => [...SEASONS].sort((a, b) => a.index[month] - b.index[month]),
    [month],
  );
  const cheapest = rows[0];
  // Scale to the month's largest move so quiet months stay readable; the % labels carry magnitude.
  const max = Math.max(25, ...rows.map((s) => Math.abs(s.index[month])));

  return (
    <section
      aria-label="Qué suele estar barato y caro cada mes"
      className="rounded-[2px] border border-border bg-panel/70 p-5 backdrop-blur-sm sm:p-6"
    >
      <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Calendario de precios</p>
      <h2 className="mt-2 text-xl font-semibold leading-snug text-foreground sm:text-2xl">
        ¿Qué suele estar barato en {MONTHS_LONG[month]}?
      </h2>

      <div className="mt-4 grid grid-cols-6 gap-1 sm:grid-cols-12" role="group" aria-label="Mes">
        {MONTHS.map((m, i) => (
          <button
            key={m}
            type="button"
            aria-pressed={i === month}
            onClick={() => setMonth(i)}
            className={`rounded-full py-1 text-center text-xs font-medium transition-colors ${
              i === month ? "bg-accent text-background" : "text-muted hover:bg-panel-raised hover:text-foreground"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <p className="mt-4 rounded-[2px] border-l-2 border-cheap bg-cheap/10 px-3 py-2 text-sm leading-relaxed text-foreground/90">
        En {MONTHS_LONG[month]}, lo más barato frente a su tendencia:{" "}
        <b className="font-semibold text-foreground">{cheapest.product}</b>,{" "}
        {Math.abs(Math.round(cheapest.index[month]))}% por debajo ({cheapest.years} años de datos).
      </p>

      <ul className="mt-4 space-y-1.5">
        {rows.map((s) => {
          const v = s.index[month];
          const w = (Math.abs(v) / max) * 50;
          return (
            <li key={s.product} className="grid grid-cols-[1.25rem_8.5rem_1fr_3.25rem] items-center gap-2 text-xs sm:grid-cols-[1.25rem_10rem_1fr_3.5rem]">
              <ProduceIcon name={s.icon} className="h-4 w-4 text-muted" />
              <span className="truncate text-foreground/90" title={`${s.product} · ${s.market}`}>
                {s.product}
                {s.strength < 0.15 && <span className="ml-1 text-muted/70" title="Patrón débil: el mes explica poco del precio">·</span>}
              </span>
              <span className="relative h-3" aria-hidden="true">
                <span className="absolute inset-y-0 left-1/2 w-px bg-border" />
                <span
                  className="absolute inset-y-0 rounded-[2px] transition-all duration-300"
                  style={{
                    left: v < 0 ? `${50 - w}%` : "50%",
                    width: `${Math.max(w, 0.6)}%`,
                    background: divergingFill(v),
                  }}
                />
              </span>
              <span className="text-right tabular-nums text-muted">{formatPct(v)}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.6875rem] text-muted">
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-3 rounded-[2px] bg-cheap" /> más barato que su tendencia
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-3 rounded-[2px] bg-dear" /> más caro
          </span>
        </span>
        <span>· patrón débil</span>
      </div>
    </section>
  );
}
