/* One small line drawing per training module, in the Methodology style:
   muted lines for what exists, accent for what the team adds. */
const M = "var(--border)";
const A = "var(--accent)";

/** 01 · Choosing tasks: time saved vs. cost, the best quadrant marked. */
export function PrioritizeArt() {
  const muted: [number, number][] = [[52, 58], [70, 46], [86, 62], [104, 30], [120, 52], [64, 24], [96, 48]];
  return (
    <svg viewBox="0 0 200 80" className="h-20 w-full" fill="none" aria-hidden="true">
      <path d="M36 6V72H180" stroke={M} strokeWidth="1.5" />
      <path d="M108 40H178M108 40V8" stroke={M} strokeDasharray="2 4" />
      {muted.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" stroke={M} strokeWidth="1.5" />
      ))}
      <rect x="132" y="8" width="44" height="30" stroke={A} strokeDasharray="4 3" />
      <circle cx="146" cy="20" r="4" fill={A} />
      <circle cx="162" cy="28" r="3.5" stroke={A} strokeWidth="1.5" />
    </svg>
  );
}

/** 02 · Connecting data: a document, a sheet and a database, each with its own path in. */
export function SourcesArt() {
  return (
    <svg viewBox="0 0 200 80" className="h-20 w-full" fill="none" aria-hidden="true">
      {/* document */}
      <path d="M14 6H34L40 12V30H14Z" stroke={M} strokeWidth="1.5" />
      <path d="M19 16H34M19 22H30" stroke={M} />
      {/* sheet */}
      <rect x="54" y="6" width="30" height="24" stroke={M} strokeWidth="1.5" />
      <path d="M54 14H84M54 22H84M64 6V30M74 6V30" stroke={M} />
      {/* database */}
      <ellipse cx="114" cy="10" rx="14" ry="4" stroke={M} strokeWidth="1.5" />
      <path d="M100 10V26C100 28.2 106.3 30 114 30C121.7 30 128 28.2 128 26V10" stroke={M} strokeWidth="1.5" />
      <path d="M100 18C100 20.2 106.3 22 114 22C121.7 22 128 20.2 128 18" stroke={M} />
      {/* paths into the workspace: copied (solid) or queried live (dashed) */}
      <path d="M27 34V52H150" stroke={A} />
      <path d="M69 34V52" stroke={A} />
      <path d="M114 34V60H150" stroke={A} strokeDasharray="3 3" />
      <rect x="152" y="40" width="36" height="28" stroke={A} strokeWidth="1.5" />
      <path d="M160 49H180M160 58H174" stroke={A} />
    </svg>
  );
}

/** 03 · The workspace: the area's knowledge as a base, with its agents on top. */
export function WorkspaceArt() {
  return (
    <svg viewBox="0 0 200 80" className="h-20 w-full" fill="none" aria-hidden="true">
      <rect x="30" y="62" width="140" height="12" stroke={M} strokeWidth="1.5" />
      <path d="M40 68H90M100 68H130" stroke={M} />
      {[52, 100, 148].map((x) => (
        <g key={x} stroke={A}>
          <path d={`M${x} 62V52`} strokeDasharray="2 2" />
          <path d={`M${x} 12V18`} strokeWidth="1.4" />
          <circle cx={x} cy="10" r="2" fill={A} stroke="none" />
          <rect x={x - 14} y="18" width="28" height="22" rx="6" strokeWidth="1.5" />
          <circle cx={x - 5} cy="28" r="2" fill={A} stroke="none" />
          <circle cx={x + 5} cy="28" r="2" fill={A} stroke="none" />
          <path d={`M${x - 5} 34H${x + 5}`} />
          <path d={`M${x - 8} 40V46H${x + 8}V40`} strokeWidth="1.4" />
        </g>
      ))}
    </svg>
  );
}

/** 04 · The next agents: a written instruction, a review, and a loop back into it. */
export function EvolveArt() {
  return (
    <svg viewBox="0 0 200 80" className="h-20 w-full" fill="none" aria-hidden="true">
      <path d="M40 10H66L72 16V58H40Z" stroke={M} strokeWidth="1.5" />
      <path d="M46 24H64M46 31H64M46 38H58" stroke={M} />
      <path d="M78 34H112" stroke={M} strokeDasharray="3 4" />
      <circle cx="132" cy="34" r="14" stroke={A} strokeWidth="1.5" />
      <path d="M125 34.5L130 39.5L139.5 29" stroke={A} strokeWidth="1.8" />
      {/* the loop: what the review finds goes back into the instructions */}
      <path d="M132 50V68H56V62" stroke={A} strokeDasharray="4 3" />
      <path d="M52 66L56 60L60 66" stroke={A} />
    </svg>
  );
}
