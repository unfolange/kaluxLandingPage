import { MOVERS_AS_OF, TICKER } from "@/lib/agro-data";
import { formatPct } from "./format";
import { ProduceIcon } from "./ProduceIcon";

/** A market-board strip of the month's biggest moves. Pauses on hover; static with reduced motion. */
export function Ticker() {
  const items = TICKER.map((t) => (
    <li key={t.name} className="flex shrink-0 items-center gap-2.5 px-5 text-sm">
      <ProduceIcon name={t.icon} className="h-5 w-5 text-accent" />
      <span className="text-foreground/90">{t.name}</span>
      <span className="text-xs text-muted">{t.where}</span>
      <span className={`font-semibold tabular-nums ${t.ch4 < 0 ? "text-cheap" : "text-dear"}`}>
        {t.ch4 < 0 ? "▼" : "▲"} {formatPct(t.ch4)}
      </span>
    </li>
  ));

  return (
    <div className="frame">
      <div className="ticker relative overflow-hidden border-b border-border bg-panel/60 py-3" tabIndex={0} aria-label={`Mayores cambios de precio en cuatro semanas, ${MOVERS_AS_OF}`}>
        <ul className="ticker-track flex w-max">
          {items}
          {/* Second copy for the seamless loop; hidden from assistive tech. */}
          <li aria-hidden="true" className="contents">
            <ul className="flex">{items}</ul>
          </li>
        </ul>
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
      </div>
    </div>
  );
}
