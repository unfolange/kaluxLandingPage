import { Frame } from "./Frame";
import { SectionLabel } from "./SectionLabel";

/* One small line drawing per principle. Muted lines, accent for what Kaelux adds. */
const M = "var(--border)";
const A = "var(--accent)";

function Organized() {
  // Scattered marks on the left, ordered rows on the right.
  return (
    <svg viewBox="0 0 200 80" className="h-20 w-full" fill="none" aria-hidden="true">
      <path d="M8 18h22M18 30h14M6 44h18M22 56h20M10 64h12" stroke={M} strokeWidth="2" />
      <path d="M70 40h40" stroke={M} strokeDasharray="3 4" />
      <path d="M126 18h66M126 32h66M126 46h66M126 60h66" stroke={A} strokeWidth="2" />
    </svg>
  );
}

function Beside() {
  // Existing systems untouched; the new layer sits next to them.
  return (
    <svg viewBox="0 0 200 80" className="h-20 w-full" fill="none" aria-hidden="true">
      <rect x="10" y="12" width="44" height="24" stroke={M} />
      <rect x="10" y="44" width="44" height="24" stroke={M} />
      <rect x="64" y="28" width="38" height="24" stroke={M} />
      <path d="M112 40h16" stroke={M} strokeDasharray="3 4" />
      <rect x="138" y="8" width="52" height="64" stroke={A} strokeDasharray="4 3" />
      <path d="M150 26h28M150 40h28M150 54h28" stroke={A} />
    </svg>
  );
}

function AnyModel() {
  // A hub with spokes; one node hollow, for the model that comes next.
  const nodes: [number, number][] = [
    [100, 10], [148, 26], [158, 58], [52, 26], [42, 58], [100, 72],
  ];
  return (
    <svg viewBox="0 0 200 80" className="h-20 w-full" fill="none" aria-hidden="true">
      {nodes.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M100 40L${x} ${y}`} stroke={M} />
      ))}
      {nodes.slice(0, 5).map(([x, y]) => (
        <circle key={`n${x}-${y}`} cx={x} cy={y} r="5" fill="var(--background)" stroke={M} strokeWidth="1.5" />
      ))}
      <circle cx="100" cy="72" r="5" fill="var(--background)" stroke={A} strokeDasharray="2 2" />
      <circle cx="100" cy="40" r="9" fill="var(--background)" stroke={A} strokeWidth="2" />
    </svg>
  );
}

function Grows() {
  // Blocks added on top of what already exists.
  return (
    <svg viewBox="0 0 200 80" className="h-20 w-full" fill="none" aria-hidden="true">
      <rect x="40" y="56" width="120" height="16" stroke={M} />
      <rect x="54" y="36" width="92" height="16" stroke={M} />
      <rect x="68" y="16" width="64" height="16" stroke={A} strokeWidth="1.5" />
      <path d="M100 2v8" stroke={A} strokeDasharray="2 2" />
    </svg>
  );
}

const PRINCIPLES = [
  {
    tag: "01",
    title: "Fácil de entender",
    body: "Tu información queda organizada de forma clara — no escondida en un sistema que solo una herramienta sabe leer.",
    Art: Organized,
  },
  {
    tag: "02",
    title: "No tocamos lo que ya tienes",
    body: "Se construye al lado de tus sistemas actuales. No movemos tus bases de datos ni reemplazamos lo que ya usas.",
    Art: Beside,
  },
  {
    tag: "03",
    title: "Funciona con cualquier IA",
    body: "No dependemos de un modelo, una herramienta ni un proveedor específico. Si cambias de proveedor, lo que construimos se queda contigo.",
    Art: AnyModel,
  },
  {
    tag: "04",
    title: "Crece con tu empresa",
    body: "Cada vez que necesitas algo nuevo, lo agregamos a lo que ya existe — no empezamos de cero cada vez.",
    Art: Grows,
  },
];

export function Methodology() {
  return (
    <Frame id="metodologia" colClassName="pb-0 lg:pb-0">
      <SectionLabel number="02">CÓMO LO HACEMOS</SectionLabel>

      <h2 className="mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]">
        Organizamos tu información para que cualquier IA pueda usarla
      </h2>
      <p className="mt-6 max-w-[40rem] leading-[1.65] text-muted">
        Así construimos esa base: ordenamos la información de tu empresa
        de una forma simple y clara, para que cualquier modelo de IA
        pueda entenderla y usarla — hoy, y a medida que la tecnología
        cambie.
      </p>

      <div className="cells mt-16 border-b-0 sm:grid-cols-2">
        {PRINCIPLES.map(({ tag, title, body, Art }) => (
          <div key={tag} className="cell">
            <div className="rounded-[2px] border border-border/70 bg-panel/40 px-4 py-5">
              <Art />
            </div>
            <h3 className="mt-7 text-lg font-semibold text-foreground">
              <span className="mr-3 text-sm text-accent">{tag}</span>
              {title}
            </h3>
            <p className="mt-2 max-w-[30rem] text-sm leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}
