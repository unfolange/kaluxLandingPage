"use client";

import { useState } from "react";
import { SPREADS } from "@/lib/agro-data";
import { formatCop } from "./format";
import { ProduceIcon } from "./ProduceIcon";

const isHome = (m: string) => m.startsWith("Bogotá") || m.startsWith("Medellín");

export function MarketSpread() {
  const [id, setId] = useState(SPREADS[0].id);
  const spread = SPREADS.find((s) => s.id === id) ?? SPREADS[0];
  const prices = spread.markets.map(([, p]) => p);
  const max = Math.max(...prices);
  const sorted = [...prices].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const [cheapName, cheapPrice] = spread.markets[0];
  const [dearName, dearPrice] = spread.markets[spread.markets.length - 1];
  const gap = Math.round((dearPrice / cheapPrice - 1) * 100);

  return (
    <div className="rounded-[2px] border border-border bg-panel/50">
      <div role="tablist" aria-label="Producto" className="flex gap-1 overflow-x-auto border-b border-border p-2">
        {SPREADS.map((s) => (
          <button
            key={s.id}
            role="tab"
            type="button"
            aria-selected={s.id === id}
            onClick={() => setId(s.id)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
              s.id === id ? "bg-accent text-background" : "text-muted hover:bg-panel-raised hover:text-foreground"
            }`}
          >
            <ProduceIcon name={s.icon} className="h-4 w-4" />
            {s.product}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 p-5 sm:p-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="flex flex-col gap-5">
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">Diferencia entre extremos</p>
            <p className="mt-2 text-[3.5rem] font-semibold leading-none tracking-[-0.03em] text-foreground tabular-nums">
              +{gap}%
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-[2px] border border-cheap/40 bg-cheap/10 p-3">
              <dt className="text-xs text-muted">Más barato</dt>
              <dd className="mt-1 font-semibold text-foreground tabular-nums">{formatCop(cheapPrice)}</dd>
              <dd className="text-xs text-foreground/80">{cheapName}</dd>
            </div>
            <div className="rounded-[2px] border border-dear/40 bg-dear/10 p-3">
              <dt className="text-xs text-muted">Más caro</dt>
              <dd className="mt-1 font-semibold text-foreground tabular-nums">{formatCop(dearPrice)}</dd>
              <dd className="text-xs text-foreground/80">{dearName}</dd>
            </div>
          </dl>
          <p className="text-sm leading-relaxed text-foreground/90">{spread.insight}</p>
          <p className="mt-auto text-xs text-muted">
            {spread.markets.length} mercados · COP/kg mayorista · semana del 9 nov 2026. Parte de la diferencia puede ser calidad y transporte.
          </p>
        </aside>

        <div>
          <div className="relative">
            {/* Median marker, behind the rows. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 border-l border-dashed border-muted/50"
              style={{ left: `calc(9.5rem + (100% - 9.5rem - 4rem) * ${median / max})` }}
            >
              <span className="absolute -top-5 -translate-x-1/2 text-[0.6875rem] whitespace-nowrap text-muted">
                mediana {formatCop(median)}
              </span>
            </div>
            <ul className="space-y-[3px] pt-5">
              {spread.markets.map(([name, price], i) => {
                const home = isHome(name);
                const edge = i === 0 ? "cheap" : i === spread.markets.length - 1 ? "dear" : null;
                return (
                  <li key={name} className="group grid grid-cols-[9.5rem_1fr_4rem] items-center text-xs">
                    <span className={`truncate pr-3 ${home ? "font-semibold text-foreground" : "text-muted group-hover:text-foreground"}`}>
                      {name}
                    </span>
                    <span className="relative h-3.5">
                      <span
                        className={`absolute inset-y-0 left-0 rounded-r-[4px] transition-[width] duration-500 ${
                          edge === "cheap" ? "bg-cheap" : edge === "dear" ? "bg-dear" : home ? "bg-accent" : "bg-accent/30 group-hover:bg-accent/60"
                        }`}
                        style={{ width: `${(price / max) * 100}%` }}
                      />
                    </span>
                    <span className={`pl-2 text-right tabular-nums ${home ? "font-semibold text-foreground" : "text-muted group-hover:text-foreground"}`}>
                      {formatCop(price)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem] text-muted">
            <span className="flex items-center gap-1.5"><span className="h-2 w-3 rounded-[2px] bg-accent" /> Bogotá y Medellín</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-3 rounded-[2px] bg-cheap" /> más barato</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-3 rounded-[2px] bg-dear" /> más caro</span>
          </p>
        </div>
      </div>
    </div>
  );
}
