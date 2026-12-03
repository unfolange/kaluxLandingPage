import type { Metadata } from "next";
import Link from "next/link";
import { CtaArrow } from "@/components/CtaArrow";
import { Footer } from "@/components/Footer";
import { Frame } from "@/components/Frame";
import { Header } from "@/components/Header";
import { SectionLabel } from "@/components/SectionLabel";
import { EvolveArt, PrioritizeArt, SourcesArt, WorkspaceArt } from "@/components/training/ModuleArt";
import { AgentTeam, RobotIcon } from "@/components/training/AgentTeam";
import { CONTACT_URL, SITE_NAME, SITE_URL, TRAINING_WHATSAPP_URL } from "@/lib/content";
import { TRAINING_NAME, TRAINING_PATH } from "@/lib/training";

// Text: ops/cambios/2026-12-formacion-ia/copy.md

const DESCRIPTION =
  "Formación en IA para equipos de empresa: cada área aprende a elegir qué tareas llevar a la IA y termina con sus propios agentes trabajando.";

export const metadata: Metadata = {
  title: TRAINING_NAME,
  description: DESCRIPTION,
  alternates: { canonical: TRAINING_PATH },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: `${SITE_URL}${TRAINING_PATH}`,
    siteName: SITE_NAME,
    title: TRAINING_NAME,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TRAINING_NAME,
    description: DESCRIPTION,
  },
};

const NAV = [
  { href: "#programa", label: "Qué aprenden" },
  { href: "#resultado", label: "El resultado" },
  { href: "#para-quien", label: "Para quién es" },
  { href: "#proceso", label: "Proceso" },
];

const CTA = { href: CONTACT_URL, label: "Agendar llamada", external: true };

const MODULES = [
  {
    tag: "01",
    art: PrioritizeArt,
    title: "Elegir qué tareas llevar a la IA",
    body: "Medimos cada tarea con tres preguntas: cuánto tiempo le quita al equipo, cuánto mejora el resultado si la IA ayuda y cuánto cuesta prepararla. Con eso se ordena la lista y se empieza por donde más rinde.",
    takeaway: "Una lista priorizada de las tareas del área.",
  },
  {
    tag: "02",
    art: SourcesArt,
    title: "Conectar los datos que cada tarea necesita",
    body: "La información del área vive en lugares distintos: documentos, hojas de cálculo, un CRM o un ERP. Cada fuente pide un camino diferente, y el equipo aprende a reconocer cuál conviene en cada caso.",
    takeaway: "Un mapa de las fuentes del área y la forma de conectar cada una.",
  },
  {
    tag: "03",
    art: WorkspaceArt,
    title: "Armar el espacio de trabajo del área",
    body: "Construimos con el equipo un espacio donde la IA conoce cómo trabaja el área: sus reglas, su tono y los casos que quieren mejorar. Lo que antes vivía en la cabeza de una persona queda disponible para todos.",
    takeaway: "Su espacio de trabajo, funcionando con un caso real del área.",
  },
  {
    tag: "04",
    art: EvolveArt,
    title: "Preparar el trabajo para los próximos agentes",
    body: "Definen qué hace cada agente, quién revisa su trabajo y cómo se corrige cuando algo sale mal. Así cada uso deja al área un poco mejor preparada para el siguiente.",
    takeaway: "Una rutina de revisión y mejora, con responsables.",
  },
];

const PRINCIPLES = [
  {
    title: "Cada agente tiene un trabajo.",
    body: "Uno prepara propuestas y otro hace el seguimiento. Si algo falla, se sabe dónde.",
  },
  {
    title: "Nada avanza sin revisión.",
    body: "Alguien del equipo aprueba cada resultado antes de que siga. Un error se corrige ahí y no se arrastra al resto.",
  },
  {
    title: "Funciona con cualquier modelo.",
    body: "Lo que construye el equipo no depende de un proveedor. Si mañana cambias de IA, el trabajo del área sigue igual.",
  },
  {
    title: "Mejora con el uso.",
    body: "Cada corrección queda guardada para la próxima vez, así que el área no repite los mismos errores.",
  },
];

const FORMAT = [
  {
    title: "Por área",
    body: "Formamos a cada departamento por separado, porque las tareas y los datos de finanzas no se parecen a los de servicio al cliente.",
  },
  {
    title: "Con su propio trabajo",
    body: "Practican con documentos, hojas de cálculo y sistemas del área. Lo que construyen en la formación es lo que van a usar después.",
  },
  {
    title: "Virtual o presencial",
    body: "Se adapta a cómo trabaja tu empresa: en vivo por videollamada, en tus oficinas o combinando las dos.",
  },
  {
    title: "Con la IA que ya usan",
    body: "Si tu empresa ya paga ChatGPT, Claude, Gemini o Copilot, trabajamos con eso. Si todavía no tiene ninguna, te ayudamos a elegir.",
  },
];

const CRITERIA = [
  {
    title: "Tareas que se repiten",
    body: "El área hace el mismo tipo de trabajo cada semana: informes, propuestas, respuestas o revisiones.",
  },
  {
    title: "Ya usan IA por su cuenta",
    body: "Algunas personas ya prueban con un chat y el área quiere que eso se vuelva una forma de trabajar.",
  },
  {
    title: "Alguien que se haga cargo",
    body: "Una persona del área será la dueña del espacio de trabajo. Revisa resultados y decide los cambios.",
  },
  {
    title: "Tiempo para practicar",
    body: "El equipo puede dedicar horas de trabajo a construir sobre sus casos reales durante la formación.",
  },
];

const STEPS = [
  {
    tag: "1",
    title: "Llamada inicial",
    body: "Nos cuentas qué áreas quieres formar y qué esperas que cambie. La llamada no tiene costo.",
  },
  {
    tag: "2",
    title: "Diagnóstico de áreas",
    body: "Revisamos con cada área sus tareas, sus datos y la IA que ya usan, para escoger los casos de la formación.",
  },
  {
    tag: "3",
    title: "Propuesta",
    body: "Te damos los temas, la duración y el costo según el número de áreas y de personas.",
  },
  {
    tag: "4",
    title: "Formación",
    body: "Cada área construye su espacio de trabajo con un caso real y termina usándolo.",
  },
];

const FAQ = [
  {
    q: "¿En qué se diferencia de un curso de prompts?",
    a: "Un curso de prompts enseña a escribirle mejor a un chat. En esta formación cada área sale con agentes trabajando en sus tareas reales, con sus datos y con alguien que revisa. Eso sigue funcionando cuando cambia la persona o el modelo.",
  },
  {
    q: "¿Hace falta saber programar?",
    a: "No. La formación está pensada para quienes hacen el trabajo del área. Cuando una conexión de datos necesita a alguien técnico, lo identificamos y te decimos qué hace falta.",
  },
  {
    q: "¿Con qué IA funciona?",
    a: "Con la que uses. Lo que construye el equipo no depende de ningún proveedor, así que sirve Claude, GPT, Gemini u otro modelo.",
  },
  {
    q: "¿Cuánto dura y cuánto cuesta?",
    a: "Depende del número de áreas y de personas. Después del diagnóstico te damos la duración y el costo exactos.",
  },
  {
    q: "¿Dónde queda la información de mi empresa?",
    a: "Lo que construye el equipo vive en los equipos o en la nube de tu empresa. Es tuyo y sigue ahí cuando termina la formación.",
  },
  {
    q: "¿Y si después necesitamos conectar sistemas más grandes?",
    a: "Eso es lo que hacemos en infraestructura. Organizamos los datos de tus sistemas en una capa que cualquier modelo puede usar, sin migrarlos, y los espacios de trabajo de cada área se conectan a esa capa.",
    link: { href: "/", label: "Ver infraestructura" },
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: TRAINING_NAME,
      serviceType: "Formación corporativa en IA",
      url: `${SITE_URL}${TRAINING_PATH}`,
      description:
        "Formación a medida para los equipos de una empresa: cada área aprende a elegir qué tareas llevar a la IA, a conectar sus datos y a dejar sus propios agentes de IA trabajando con revisión, con cualquier modelo.",
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      areaServed: "Latinoamérica",
      availableLanguage: "es",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const h2 = "mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]";

function CheckMark() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/60 text-accent"
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
        <path d="M2.5 6.2 5 8.5 9.5 3.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

export default function TrainingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header nav={NAV} logoHref="/" cta={CTA} whatsappHref={TRAINING_WHATSAPP_URL} tab="formacion" />
      <main className="flex-1">
        {/* Hero */}
        <section id="top" className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-48 right-[-12%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(38_139_255/0.14),transparent)]" />
          </div>
          <div className="frame-col grid items-center gap-14 pt-40 pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-48 lg:pb-24">
            <div>
              <p className="pill-label text-xs sm:text-[0.8125rem]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" aria-hidden="true" />
                Formación para equipos
              </p>
              <h1 className="mt-7 max-w-3xl text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.03em] text-balance sm:text-[3.5rem] lg:text-[4rem]">
                Cada área de tu empresa arma su propio espacio de trabajo con IA.
              </h1>
              <p className="mt-7 max-w-[36rem] text-base leading-[1.65] text-muted sm:text-lg">
                Formamos a tus equipos para que elijan qué tareas vale la pena llevar a la IA y
                construyan sus propios agentes sobre ellas. Cada área trabaja con sus casos reales y
                termina con sus agentes funcionando.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Agendar llamada
                  <CtaArrow />
                </a>
                <a href={TRAINING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Tengo una pregunta
                </a>
              </div>
            </div>
            <AgentTeam
              label="Ejemplo de un área comercial: el equipo dirige tres agentes de IA (prospectos, propuestas y seguimiento) que usan la información del área. Una propuesta espera aprobación."
              className="lg:ml-auto lg:w-full lg:max-w-[28rem]"
            />
          </div>
        </section>

        {/* 01 */}
        <Frame id="problema">
          <SectionLabel number="01">EL PROBLEMA</SectionLabel>
          <h2 className={h2}>Casi todo tu equipo ya usa IA, pero cada persona lo hace a su manera.</h2>
          <div className="mt-8 grid max-w-4xl gap-6 leading-[1.65] text-muted md:grid-cols-2 md:gap-10">
            <p>
              Una persona guarda sus instrucciones en un documento y otra copia y pega desde un chat.
              Lo que funciona vive en la cabeza de quien lo descubrió, y cuando esa persona cambia de
              cargo el área vuelve a empezar.
            </p>
            <p>
              Así es difícil saber en qué tareas la IA de verdad ahorra tiempo. Y es casi imposible
              que un agente haga un trabajo completo, porque nadie dejó por escrito cómo se hace.
            </p>
          </div>
        </Frame>

        {/* 02 */}
        <Frame id="programa" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="02">QUÉ APRENDE TU EQUIPO</SectionLabel>
          <h2 className={h2}>
            Cuatro módulos que llevan a cada área desde su lista de tareas hasta un espacio de
            trabajo en uso.
          </h2>
          <p className="mt-6 max-w-[40rem] leading-[1.65] text-muted">
            Los módulos van en orden. Cada uno termina con algo que el equipo puede abrir, revisar y
            usar al día siguiente.
          </p>
          <ol className="cells mt-16 border-b-0 md:grid-cols-2">
            {MODULES.map((m) => (
              <li key={m.tag} className="cell flex flex-col">
                <m.art />
                <p className="mt-8 text-sm font-semibold text-accent tabular-nums">
                  <span className="sr-only">Módulo </span>
                  {m.tag}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.01em] text-foreground">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{m.body}</p>
                <div className="mt-auto pt-8">
                  <div className="border-t border-border pt-5">
                    <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-muted">SE LLEVAN</p>
                    <p className="mt-1.5 text-sm font-medium text-foreground">{m.takeaway}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Frame>

        {/* 03 */}
        <Frame id="resultado" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="03">EL RESULTADO</SectionLabel>
          <h2 className={h2}>
            Al terminar, cada área tiene agentes que conocen su trabajo y un equipo que sabe dirigirlos.
          </h2>
          <p className="mt-6 max-w-[40rem] leading-[1.65] text-muted">
            Lo que construye el equipo queda escrito y ordenado, así que no depende de una persona ni
            de una herramienta. Cuando alguien nuevo llega al área, o cuando quieren sumar otra tarea,
            parten de lo que ya existe.
          </p>
          <div className="cells mt-16 border-b-0 lg:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="cell flex gap-5">
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/40 text-accent shadow-[inset_0_0_14px_-4px_var(--accent)]"
                >
                  <RobotIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Frame>

        {/* 04 */}
        <Frame id="formato" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="04">CÓMO LA ARMAMOS</SectionLabel>
          <h2 className={h2}>Armamos cada formación alrededor de las tareas reales de tus áreas.</h2>
          <p className="mt-6 max-w-[40rem] leading-[1.65] text-muted">
            Antes de empezar revisamos con cada área qué quiere mejorar. Por eso no hay dos
            formaciones iguales, y el tiempo en sesión se usa para construir.
          </p>
          <ul className="cells mt-16 border-b-0 sm:grid-cols-2 lg:grid-cols-4">
            {FORMAT.map((f) => (
              <li key={f.title} className="cell">
                <span aria-hidden="true" className="block h-px w-8 bg-accent shadow-[0_0_8px_var(--accent)]" />
                <h3 className="mt-6 text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </Frame>

        {/* 05 */}
        <Frame id="para-quien" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="05">PARA QUIÉN ES</SectionLabel>
          <h2 className={h2}>Funciona mejor en áreas que reúnen estas cuatro condiciones.</h2>
          <p className="mt-6 max-w-[40rem] leading-[1.65] text-muted">
            Sirve para operaciones, finanzas, comercial, servicio al cliente, talento humano o legal.
            No hace falta saber programar, porque la formación está pensada para quienes hacen el
            trabajo del área.
          </p>
          <ul className="cells mt-16 border-b-0 sm:grid-cols-2">
            {CRITERIA.map((c) => (
              <li key={c.title} className="cell flex gap-5">
                <CheckMark />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Frame>

        {/* 06 */}
        <Frame id="proceso">
          <SectionLabel number="06">CÓMO TRABAJAMOS</SectionLabel>
          <h2 className={h2}>
            Así trabajamos, desde la primera llamada hasta que cada área usa su espacio de trabajo.
          </h2>
          <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden="true" className="absolute inset-x-0 top-5 hidden h-px bg-border lg:block" />
            <span
              aria-hidden="true"
              className="track-fill absolute inset-x-0 top-5 hidden h-px bg-accent shadow-[0_0_8px_var(--accent)] lg:block"
            />
            {STEPS.map((step) => (
              <li key={step.tag} className="relative">
                <span className="relative grid h-10 w-10 place-items-center rounded-[2px] border border-border bg-background text-sm font-semibold text-foreground">
                  {step.tag}
                </span>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Frame>

        {/* 07 */}
        <Frame id="preguntas">
          <SectionLabel number="07">PREGUNTAS</SectionLabel>
          <h2 className={h2}>Lo que más nos preguntan sobre la formación.</h2>
          <div className="mt-12 max-w-3xl border-t border-border">
            {FAQ.map((f) => (
              <details key={f.q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-foreground transition-colors hover:text-holo [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border text-muted transition-transform group-open:rotate-45 group-open:border-accent/60 group-open:text-accent"
                  >
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                </summary>
                <div className="pb-6 pr-12">
                  <p className="max-w-[40rem] leading-[1.65] text-muted">{f.a}</p>
                  {f.link && (
                    <Link
                      href={f.link.href}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-holo"
                    >
                      {f.link.label}
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </Frame>

        {/* 08 */}
        <Frame id="contacto" colClassName="text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-[80%] aspect-square w-[160%] -translate-x-1/2 rounded-full bg-background shadow-[0_-1px_0_rgb(159_208_255/0.5),0_-24px_70px_-12px_rgb(38_139_255/0.4),0_-70px_180px_-30px_rgb(13_71_255/0.35)]" />
          </div>
          <div className="relative pb-32">
            <SectionLabel number="08" className="justify-center">EMPECEMOS</SectionLabel>
            <h2 className="mx-auto mt-6 max-w-2xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[3.25rem]">
              Cuéntanos qué áreas quieres formar y te decimos por dónde empezar.
            </h2>
            <p className="mx-auto mt-6 max-w-md leading-[1.65] text-muted">
              La primera llamada no tiene costo. Si tiene sentido seguir, revisamos tus áreas y te
              enviamos una propuesta.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Agendar llamada
                <CtaArrow />
              </a>
              <a href={TRAINING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Tengo una pregunta
              </a>
            </div>
          </div>
        </Frame>
      </main>
      <Footer />
    </>
  );
}
