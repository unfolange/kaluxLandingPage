"use client";

import { useMemo, useRef, useState } from "react";
import { FORECASTS, type ForecastSeries } from "@/lib/agro-data";
import { formatCop, formatDate, formatRatio, isoToMs } from "./format";
import { useChartWidth } from "./useChartWidth";

const MAX_W = 560;
const H = 300;
const M = { top: 24, right: 56, bottom: 30, left: 52 };

const MONTH_TICKS: [string, string][] = [];
for (const y of [2026, 2027]) {
  for (const [mm, label] of [["01", "ene"], ["04", "abr"], ["07", "jul"], ["10", "oct"]] as const) {
    MONTH_TICKS.push([`${y}-${mm}-01`, y === 2027 ? `${label} 27` : label]);
  }
}

function niceStep(raw: number) {
  for (const s of [1000, 2000, 2500, 4000, 5000, 10000]) if (s >= raw) return s;
  return 10000;
}

function useGeometry(series: ForecastSeries, W: number) {
  return useMemo(() => {
    const { history, forecast } = series;
    const [lastDate, lastPrice] = history[history.length - 1];
    const lows = [...history.map(([, v]) => v), ...forecast.map((f) => f.lo95)];
    const highs = [...history.map(([, v]) => v), ...forecast.map((f) => f.hi95)];
    const step = niceStep((Math.max(...highs) - Math.min(...lows)) / 4);
    const yMin = Math.floor(Math.min(...lows) / step) * step;
    const yMax = Math.ceil(Math.max(...highs) / step) * step;
    const yTicks: number[] = [];
    for (let v = yMin + step; v <= yMax; v += step) yTicks.push(v);

    const X0 = isoToMs(history[0][0]);
    const X1 = isoToMs(forecast[forecast.length - 1].date);
    const x = (iso: string) => M.left + ((isoToMs(iso) - X0) / (X1 - X0)) * (W - M.left - M.right);
    const y = (v: number) => M.top + (1 - (v - yMin) / (yMax - yMin)) * (H - M.top - M.bottom);
    const line = (pts: [number, number][]) => pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join("");

    const fc = [{ date: lastDate, point: lastPrice, lo80: lastPrice, hi80: lastPrice, lo95: lastPrice, hi95: lastPrice }, ...forecast];
    const band = (lo: "lo80" | "lo95", hi: "hi80" | "hi95") =>
      line([...fc.map((p) => [x(p.date), y(p[hi])] as [number, number]), ...[...fc].reverse().map((p) => [x(p.date), y(p[lo])] as [number, number])]) + "Z";

    return {
      lastDate,
      lastPrice,
      x,
      y,
      yTicks,
      // Quarterly month labels; only January and July when the chart is phone-narrow.
      xTicks: MONTH_TICKS.filter(([d]) => isoToMs(d) > X0 && isoToMs(d) < X1 && (W >= 440 || /-0[17]-/.test(d))),
      history: line(history.map(([d, v]) => [x(d), y(v)])),
      forecast: line(fc.map((p) => [x(p.date), y(p.point)])),
      band95: band("lo95", "hi95"),
      band80: band("lo80", "hi80"),
    };
  }, [series, W]);
}

export function ForecastExplorer() {
  const [seriesId, setSeriesId] = useState(FORECASTS[0].id);
  const series = FORECASTS.find((s) => s.id === seriesId) ?? FORECASTS[0];
  const [h, setH] = useState(2);
  const [hover, setHover] = useState<{ date: string; value: number; kind: "obs" | "fc" } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [boxRef, W] = useChartWidth<HTMLDivElement>(MAX_W);
  const g = useGeometry(series, W);
  const f = series.forecast[h];
  const better = Math.round((1 - f.relMae) * 100);

  const points = useMemo(
    () => [
      ...series.history.map(([date, value]) => ({ date, value, kind: "obs" as const })),
      ...series.forecast.map((p) => ({ date: p.date, value: p.point, kind: "fc" as const })),
    ],
    [series],
  );

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const vx = ((e.clientX - rect.left) / rect.width) * W;
    let best = points[0];
    for (const p of points) if (Math.abs(g.x(p.date) - vx) < Math.abs(g.x(best.date) - vx)) best = p;
    setHover(best);
    if (best.kind === "fc") setH(series.forecast.findIndex((p) => p.date === best.date));
  }

  return (
    <div className="rounded-[2px] border border-border bg-panel/50">
      <div role="tablist" aria-label="Serie" className="flex gap-1 overflow-x-auto border-b border-border p-2">
        {FORECASTS.map((s) => (
          <button
            key={s.id}
            role="tab"
            type="button"
            aria-selected={s.id === seriesId}
            onClick={() => {
              setSeriesId(s.id);
              setHover(null);
            }}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
              s.id === seriesId ? "bg-accent text-background" : "text-muted hover:bg-panel-raised hover:text-foreground"
            }`}
          >
            {s.label} <span className="opacity-70">· {s.frequency}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
        {/* Fan chart */}
        <figure>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-foreground">
              {series.product} · {series.market}
            </span>
            <span className="text-xs text-muted">COP/kg mayorista · datos a {formatDate(series.asOf)}</span>
          </figcaption>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted" aria-hidden="true">
            <li className="flex items-center gap-2"><span className="h-0.5 w-4 rounded-full bg-holo" /> Observado</li>
            <li className="flex items-center gap-2"><span className="w-4 border-t-2 border-dashed border-accent" /> Pronóstico</li>
            <li className="flex items-center gap-2"><span className="h-2.5 w-4 rounded-[2px] bg-accent/45" /> 80%</li>
            <li className="flex items-center gap-2"><span className="h-2.5 w-4 rounded-[2px] bg-accent/20" /> 95%</li>
          </ul>
          <div ref={boxRef} className="relative mt-2">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="block h-auto w-full touch-pan-y select-none"
              role="img"
              aria-label={`${series.label}: ${formatCop(g.lastPrice)} COP/kg hoy; pronóstico a ${f.label}: ${formatCop(f.point)}, intervalo del 80% entre ${formatCop(f.lo80)} y ${formatCop(f.hi80)}.`}
              onPointerMove={onMove}
              onPointerDown={onMove}
              onPointerLeave={() => setHover(null)}
            >
              {g.yTicks.map((v) => (
                <g key={v}>
                  <line x1={M.left} x2={W - M.right} y1={g.y(v)} y2={g.y(v)} stroke="var(--border)" strokeDasharray="2 4" />
                  <text x={M.left - 8} y={g.y(v) + 4} textAnchor="end" fontSize="12" fill="var(--muted)">{formatCop(v)}</text>
                </g>
              ))}
              {g.xTicks.map(([d, label]) => (
                <text key={d} x={g.x(d)} y={H - 8} textAnchor="middle" fontSize="12" fill="var(--muted)">{label}</text>
              ))}
              <line x1={g.x(series.asOf)} x2={g.x(series.asOf)} y1={M.top - 6} y2={H - M.bottom} stroke="var(--muted)" strokeDasharray="3 3" opacity="0.6" />
              <text x={g.x(series.asOf)} y={M.top - 10} textAnchor="middle" fontSize="12" fill="var(--muted)">Hoy</text>

              <path d={g.band95} fill="var(--accent)" opacity="0.14" />
              <path d={g.band80} fill="var(--accent)" opacity="0.3" />
              <path d={g.forecast} fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 4" strokeLinejoin="round" />
              <path d={g.history} fill="none" stroke="var(--holo)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

              {/* Selected horizon: its 80% interval as a whisker. */}
              <line x1={g.x(f.date)} x2={g.x(f.date)} y1={g.y(f.hi80)} y2={g.y(f.lo80)} stroke="var(--holo)" strokeWidth="1.5" />
              <line x1={g.x(f.date) - 5} x2={g.x(f.date) + 5} y1={g.y(f.hi80)} y2={g.y(f.hi80)} stroke="var(--holo)" strokeWidth="1.5" />
              <line x1={g.x(f.date) - 5} x2={g.x(f.date) + 5} y1={g.y(f.lo80)} y2={g.y(f.lo80)} stroke="var(--holo)" strokeWidth="1.5" />
              <circle cx={g.x(f.date)} cy={g.y(f.point)} r="5" fill="var(--accent)" stroke="var(--panel)" strokeWidth="2" />

              <circle cx={g.x(g.lastDate)} cy={g.y(g.lastPrice)} r="4" fill="var(--holo)" stroke="var(--panel)" strokeWidth="2" />
              <text x={g.x(g.lastDate) - 8} y={g.y(g.lastPrice) - 10} textAnchor="end" fontSize="13" fontWeight="600" fill="var(--foreground)">
                {formatCop(g.lastPrice)}
              </text>

              {hover && hover.kind === "obs" && (
                <g pointerEvents="none">
                  <line x1={g.x(hover.date)} x2={g.x(hover.date)} y1={M.top} y2={H - M.bottom} stroke="var(--holo)" opacity="0.4" />
                  <circle cx={g.x(hover.date)} cy={g.y(hover.value)} r="4.5" fill="var(--holo)" stroke="var(--panel)" strokeWidth="2" />
                </g>
              )}
            </svg>
            {hover && hover.kind === "obs" && (
              <div
                className="pointer-events-none absolute top-0 z-10 w-max rounded-[2px] border border-border bg-background/95 px-3 py-2 text-xs shadow-lg"
                style={{
                  left: `${(g.x(hover.date) / W) * 100}%`,
                  transform: g.x(hover.date) > W * 0.6 ? "translateX(calc(-100% - 10px))" : "translateX(10px)",
                }}
              >
                <p className="text-muted">Semana del {formatDate(hover.date)}</p>
                <p className="mt-0.5 font-semibold text-foreground">Observado: {formatCop(hover.value)}</p>
              </div>
            )}
          </div>
        </figure>

        {/* Readout + accuracy per horizon */}
        <div className="flex flex-col gap-5" aria-live="polite">
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">
              En {f.label} · {formatDate(f.date)}
            </p>
            <p className="mt-2 text-[2.75rem] font-semibold leading-none tracking-[-0.03em] text-foreground tabular-nums">
              {formatCop(f.point)}
            </p>
            <p className="mt-2 text-sm text-muted">
              80% de probabilidad entre <span className="text-foreground tabular-nums">{formatCop(f.lo80)}</span> y{" "}
              <span className="text-foreground tabular-nums">{formatCop(f.hi80)}</span>
            </p>
          </div>

          <div className={`rounded-[2px] border p-3 text-sm leading-relaxed ${better > 0 ? "border-accent/40 bg-accent/10" : "border-dear/40 bg-dear/10"}`}>
            {better > 0 ? (
              <>A este plazo se equivocó <b className="font-semibold text-foreground">{better}% menos</b> que suponer que el precio no cambia, en datos que nunca vio.</>
            ) : (
              <>A este plazo <b className="font-semibold text-foreground">no le gana</b> a suponer que el precio no cambia ({formatRatio(f.relMae)}). La herramienta lo dice y le da menos peso.</>
            )}
          </div>

          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">Error frente al ingenuo, por plazo</p>
            <div className="relative mt-3 h-32" role="group" aria-label="Plazos">
              {/* 1.0 = as good as "price stays the same"; below is better. */}
              <div className="absolute inset-x-0 border-t border-dashed border-muted/70" style={{ bottom: `${(1 / 1.25) * 100}%` }} />
              <div className="absolute inset-0 grid grid-cols-6 items-end gap-1.5">
                {series.forecast.map((p, i) => (
                  <button
                    key={p.label}
                    type="button"
                    aria-pressed={i === h}
                    aria-label={`${p.label}: error ${formatRatio(p.relMae)}`}
                    onClick={() => setH(i)}
                    onMouseEnter={() => setH(i)}
                    onFocus={() => setH(i)}
                    className="group relative h-full"
                  >
                    <span
                      className={`absolute inset-x-0 bottom-0 rounded-t-[4px] transition-colors ${
                        p.relMae < 1 ? (i === h ? "bg-accent" : "bg-accent/45 group-hover:bg-accent/70") : i === h ? "bg-dear" : "bg-dear/45 group-hover:bg-dear/70"
                      }`}
                      style={{ height: `${(Math.min(p.relMae, 1.25) / 1.25) * 100}%` }}
                    />
                    <span className="absolute inset-x-0 text-center text-[0.625rem] tabular-nums text-foreground" style={{ bottom: `calc(${(Math.min(p.relMae, 1.25) / 1.25) * 100}% + 2px)` }}>
                      {p.relMae.toFixed(2).replace(".", ",")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-1.5 grid grid-cols-6 gap-1.5 text-center text-[0.625rem] text-muted">
              {series.forecast.map((p) => (
                <span key={p.label}>{p.label}</span>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Más bajo es mejor; la línea punteada (1,0) es suponer que el precio no cambia. En promedio: {formatRatio(series.summary)}; {series.beats} de 6 plazos le ganan al ingenuo. Aún no hay historial en vivo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
