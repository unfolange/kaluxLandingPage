"use client";

import { useRef, useState } from "react";
import { RECIPE_MONTHS, RECIPES } from "@/lib/agro-data";
import { formatCop, formatDate, formatPct, monthShort } from "./format";
import { ProduceIcon } from "./ProduceIcon";
import { useChartWidth } from "./useChartWidth";

const MAX_W = 560;
const H = 260;
const M = { top: 26, right: 20, bottom: 30, left: 56 };

export function RecipeCost() {
  const [id, setId] = useState(RECIPES[0].id);
  const recipe = RECIPES.find((r) => r.id === id) ?? RECIPES[0];
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [boxRef, W] = useChartWidth<HTMLDivElement>(MAX_W);
  // Month labels every quarter, or every half-year when the chart is narrow.
  const every = W < 440 ? 6 : 3;

  const n = recipe.history.length;
  const extra = recipe.projection ? 3 : 0;
  const all = [...recipe.history, ...(recipe.projection?.map((p) => p.cost) ?? [])];
  const step = 2000;
  const yMin = Math.floor((Math.min(...all) * 0.9) / step) * step;
  const yMax = Math.ceil((Math.max(...all) * 1.05) / step) * step;
  const span = yMax - yMin;
  const tick = span > 20000 ? 5000 : span > 8000 ? 2000 : 1000;
  const ticks: number[] = [];
  for (let v = Math.ceil(yMin / tick) * tick; v <= yMax; v += tick) ticks.push(v);

  const x = (i: number) => M.left + (i / (n - 1 + extra)) * (W - M.left - M.right);
  const y = (v: number) => M.top + (1 - (v - yMin) / span) * (H - M.top - M.bottom);
  const path = recipe.history.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const area = `${path}L${x(n - 1).toFixed(1)},${H - M.bottom}L${x(0).toFixed(1)},${H - M.bottom}Z`;

  const minI = recipe.history.indexOf(Math.min(...recipe.history));
  const maxI = recipe.history.indexOf(Math.max(...recipe.history));
  const swing = Math.round((recipe.history[maxI] / recipe.history[minI] - 1) * 100);

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const vx = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round(((vx - M.left) / (W - M.left - M.right)) * (n - 1 + extra));
    setHover(Math.max(0, Math.min(n - 1, i)));
  }

  return (
    <div className="rounded-[2px] border border-border bg-panel/50">
      <div role="tablist" aria-label="Receta" className="flex gap-1 overflow-x-auto border-b border-border p-2">
        {RECIPES.map((r) => (
          <button
            key={r.id}
            role="tab"
            type="button"
            aria-selected={r.id === id}
            onClick={() => {
              setId(r.id);
              setHover(null);
            }}
            className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
              r.id === id ? "bg-accent text-background" : "text-muted hover:bg-panel-raised hover:text-foreground"
            }`}
          >
            <ProduceIcon name={r.icon} className="h-4 w-4" />
            {r.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 p-5 sm:p-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">
              {recipe.name}, {recipe.serves}, hoy
            </p>
            <p className="mt-2 text-[3rem] font-semibold leading-none tracking-[-0.03em] text-foreground tabular-nums">
              {formatCop(recipe.total)}
            </p>
            <p className="mt-2 text-sm text-muted">pesos a precio mayorista en Bogotá</p>
          </div>
          <ul className="space-y-2.5">
            {recipe.lines.map((l) => {
              const share = l.cost / recipe.total;
              return (
                <li key={l.name} className="text-xs">
                  <div className="flex items-center gap-2">
                    <ProduceIcon name={l.icon} className="h-4 w-4 shrink-0 text-accent" />
                    <span className="text-foreground/90">{l.name}</span>
                    <span className="text-muted">{l.qty}</span>
                    <span className="ml-auto tabular-nums text-foreground">{formatCop(l.cost)}</span>
                  </div>
                  <div className="mt-1 ml-6 h-1.5 rounded-full bg-mid">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${share * 100}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-semibold text-foreground">Costo de la misma receta, mes a mes</p>
            <p className="text-xs text-muted">
              Del mes más barato al más caro: <span className="font-semibold text-foreground">+{swing}%</span>
            </p>
          </div>
          <div ref={boxRef} className="relative mt-3">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="block h-auto w-full touch-pan-y select-none"
              role="img"
              aria-label={`${recipe.name}: de ${formatCop(recipe.history[minI])} en ${formatDate(RECIPE_MONTHS[minI])} a ${formatCop(recipe.history[maxI])} en ${formatDate(RECIPE_MONTHS[maxI])}.`}
              onPointerMove={onMove}
              onPointerDown={onMove}
              onPointerLeave={() => setHover(null)}
            >
              <defs>
                <linearGradient id="recipe-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity="0.28" />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {ticks.map((v) => (
                <g key={v}>
                  <line x1={M.left} x2={W - M.right} y1={y(v)} y2={y(v)} stroke="var(--border)" strokeDasharray="2 4" />
                  <text x={M.left - 8} y={y(v) + 4} textAnchor="end" fontSize="12" fill="var(--muted)">{formatCop(v)}</text>
                </g>
              ))}
              {RECIPE_MONTHS.map((m, i) =>
                i % every === 0 ? (
                  <text key={m} x={x(i)} y={H - 8} textAnchor="middle" fontSize="12" fill="var(--muted)">
                    {monthShort(m)}
                    {m.endsWith("-01") || i === 0 ? ` ${m.slice(2, 4)}` : ""}
                  </text>
                ) : null,
              )}

              <path d={area} fill="url(#recipe-area)" />
              <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />

              {recipe.projection && (
                <g>
                  <path
                    d={`M${x(n - 1)},${y(recipe.history[n - 1])}${recipe.projection.map((p) => `L${x(n - 1 + p.months)},${y(p.cost)}`).join("")}`}
                    fill="none"
                    stroke="var(--holo)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {recipe.projection.map((p) => (
                    <g key={p.label}>
                      <circle cx={x(n - 1 + p.months)} cy={y(p.cost)} r="4" fill="var(--holo)" stroke="var(--panel)" strokeWidth="2" />
                      {W >= 440 && (
                        <text x={x(n - 1 + p.months)} y={y(p.cost) + 18} textAnchor="middle" fontSize="11" fill="var(--muted)">
                          {formatPct(p.change, 1)}
                        </text>
                      )}
                    </g>
                  ))}
                </g>
              )}

              {/* Direct labels on the cheapest and dearest months. */}
              <circle cx={x(minI)} cy={y(recipe.history[minI])} r="4" fill="var(--cheap)" stroke="var(--panel)" strokeWidth="2" />
              <text x={x(minI)} y={y(recipe.history[minI]) + 20} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--foreground)">
                {formatCop(recipe.history[minI])}
              </text>
              <circle cx={x(maxI)} cy={y(recipe.history[maxI])} r="4" fill="var(--dear)" stroke="var(--panel)" strokeWidth="2" />
              <text x={x(maxI)} y={y(recipe.history[maxI]) - 10} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--foreground)">
                {formatCop(recipe.history[maxI])}
              </text>

              {hover !== null && (
                <g pointerEvents="none">
                  <line x1={x(hover)} x2={x(hover)} y1={M.top} y2={H - M.bottom} stroke="var(--holo)" opacity="0.4" />
                  <circle cx={x(hover)} cy={y(recipe.history[hover])} r="5" fill="var(--accent)" stroke="var(--panel)" strokeWidth="2" />
                </g>
              )}
            </svg>
            {hover !== null && (
              <div
                className="pointer-events-none absolute top-0 z-10 w-max rounded-[2px] border border-border bg-background/95 px-3 py-2 text-xs shadow-lg"
                style={{
                  left: `${(x(hover) / W) * 100}%`,
                  transform: x(hover) > W * 0.6 ? "translateX(calc(-100% - 10px))" : "translateX(10px)",
                }}
              >
                <p className="text-muted">{formatDate(RECIPE_MONTHS[hover])}</p>
                <p className="mt-0.5 font-semibold text-foreground">{formatCop(recipe.history[hover])} pesos</p>
              </div>
            )}
          </div>
          <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-foreground/90">{recipe.insight}</p>
          {recipe.projection && (
            <p className="mt-2 text-xs text-muted">Proyección punteada: solo el aguacate tiene modelo; el resto se mantiene al precio de hoy.</p>
          )}
        </div>
      </div>
    </div>
  );
}
