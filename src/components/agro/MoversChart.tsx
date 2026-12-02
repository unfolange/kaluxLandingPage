"use client";

import { useState } from "react";
import { MOVER_GROUPS, MOVERS_AS_OF, type Mover } from "@/lib/agro-data";
import { formatCop, formatPct } from "./format";
import { ProduceIcon } from "./ProduceIcon";

function Change({ label, v }: { label: string; v: number | null }) {
  return (
    <span className="flex flex-col gap-0.5">
      <span className="text-muted">{label}</span>
      {v === null ? (
        <span className="text-muted">—</span>
      ) : (
        <span className="text-sm font-semibold tabular-nums text-foreground">
          <span className={v < 0 ? "text-cheap" : "text-dear"} aria-hidden="true">{v < 0 ? "▼ " : "▲ "}</span>
          {formatPct(v)}
        </span>
      )}
    </span>
  );
}

export function MoversChart() {
  const [groupId, setGroupId] = useState(MOVER_GROUPS[0].id);
  const group = MOVER_GROUPS.find((g) => g.id === groupId) ?? MOVER_GROUPS[0];
  const rows: Mover[] = [...group.up, ...[...group.down].reverse()];
  const [active, setActive] = useState<Mover | null>(null);
  const shown = active && rows.includes(active) ? active : rows[0];
  const max = Math.max(...rows.map((r) => Math.abs(r.ch4)));

  return (
    <div className="rounded-[2px] border border-border bg-panel/50">
      <div role="tablist" aria-label="Grupo de alimentos" className="flex gap-1 overflow-x-auto border-b border-border p-2">
        {MOVER_GROUPS.map((g) => (
          <button
            key={g.id}
            role="tab"
            type="button"
            aria-selected={g.id === groupId}
            onClick={() => {
              setGroupId(g.id);
              setActive(null);
            }}
            className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
              g.id === groupId ? "bg-accent text-background" : "text-muted hover:bg-panel-raised hover:text-foreground"
            }`}
          >
            <ProduceIcon name={g.icon} className="h-4 w-4" />
            {g.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div role="tabpanel" aria-label={group.label}>
          <div className="mb-3 grid grid-cols-[minmax(0,10rem)_1fr] gap-3 text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase sm:grid-cols-[minmax(0,12rem)_1fr]">
            <span>{group.market}</span>
            <span className="flex justify-between">
              <span className="whitespace-nowrap text-cheap">◀ Bajaron</span>
              <span className="whitespace-nowrap text-dear">Subieron ▶</span>
            </span>
          </div>
          <ul className="space-y-1">
            {rows.map((r) => {
              const w = (Math.abs(r.ch4) / max) * 38;
              const up = r.ch4 >= 0;
              return (
                <li key={r.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(r)}
                    onFocus={() => setActive(r)}
                    onClick={() => setActive(r)}
                    className={`grid w-full grid-cols-[minmax(0,10rem)_1fr] items-center gap-3 rounded-[2px] px-1 py-1 text-left text-sm transition-colors sm:grid-cols-[minmax(0,12rem)_1fr] ${
                      shown === r ? "bg-panel-raised" : "hover:bg-panel-raised/60"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <ProduceIcon name={r.icon} className="h-4 w-4 shrink-0 text-muted" />
                      <span className="truncate text-foreground/90">{r.name}</span>
                    </span>
                    <span className="relative h-5" aria-label={`${formatPct(r.ch4)} en 4 semanas`}>
                      <span className="absolute inset-y-[-4px] left-1/2 w-px bg-border" aria-hidden="true" />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-1 ${up ? "rounded-r-[4px] bg-dear" : "rounded-l-[4px] bg-cheap"}`}
                        style={{ left: up ? "50%" : `${50 - w}%`, width: `${w}%` }}
                      />
                      <span
                        className="absolute top-1/2 -translate-y-1/2 text-xs font-semibold tabular-nums text-foreground"
                        style={up ? { left: `calc(${50 + w}% + 6px)` } : { right: `calc(${50 + w}% + 6px)` }}
                      >
                        {formatPct(r.ch4)}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="flex flex-col gap-5 lg:border-l lg:border-border lg:pl-6" aria-live="polite">
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">Detalle</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-accent/50 text-accent">
                <ProduceIcon name={shown.icon} className="h-6 w-6" />
              </span>
              <div>
                <p className="font-semibold text-foreground">{shown.name}</p>
                <p className="text-sm text-muted">
                  <span className="font-semibold text-foreground tabular-nums">{formatCop(shown.price)}</span>{" "}
                  {shown.unit === "u" ? "COP por unidad" : "COP/kg"}
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
              <Change label="4 sem" v={shown.ch4} />
              <Change label="3 meses" v={shown.ch13} />
              <Change label="1 año" v={shown.ch52} />
            </div>
          </div>
          <p className="border-t border-border pt-5 text-sm leading-relaxed text-foreground/90">{group.insight}</p>
          <p className="mt-auto text-xs text-muted">Precio mayorista, {MOVERS_AS_OF}.</p>
        </aside>
      </div>
    </div>
  );
}
