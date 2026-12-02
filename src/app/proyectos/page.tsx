import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaArrow } from "@/components/CtaArrow";
import { Footer } from "@/components/Footer";
import { Frame } from "@/components/Frame";
import { Header } from "@/components/Header";
import { SectionLabel } from "@/components/SectionLabel";
import { CONTACT_URL, SITE_NAME, SITE_URL } from "@/lib/content";
import { PROJECTS, PROJECTS_PATH, PROJECT_STATUS_LABEL } from "@/lib/projects";

// Text: ops/cambios/2026-12-pagina-proyectos/copy.md · List: src/lib/projects.ts

const TITLE = "Proyectos de Kaelux";
const DESCRIPTION =
  "Productos propios de Kaelux: nuestra tesis de infraestructura aplicada a datos reales, lista para que cualquier modelo de IA la use.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PROJECTS_PATH },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: `${SITE_URL}${PROJECTS_PATH}`,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITLE,
  url: `${SITE_URL}${PROJECTS_PATH}`,
  description: DESCRIPTION,
  inLanguage: "es",
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${SITE_URL}${p.href}`,
    })),
  },
};

const NAV = [
  { href: "/#metodologia", label: "Cómo lo hacemos" },
  { href: "/#proceso", label: "Proceso" },
];

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header nav={NAV} logoHref="/" />
      <main className="flex-1">
        {/* Hero */}
        <section id="top" className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-48 right-[-12%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(38_139_255/0.14),transparent)]" />
          </div>
          <div className="frame-col pt-32 pb-16 lg:pt-40 lg:pb-20">
            <p className="pill-label text-xs sm:text-[0.8125rem]">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" aria-hidden="true" />
              Productos propios
            </p>
            <h1 className="mt-7 max-w-3xl text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.03em] text-balance sm:text-[3.5rem] lg:text-[4rem]">
              Lo que construimos con nuestros propios datos.
            </h1>
            <p className="mt-7 max-w-[38rem] text-base leading-[1.65] text-muted sm:text-lg">
              La misma tesis que aplicamos en cada empresa —información organizada en una capa que
              cualquier modelo de IA puede usar— llevada a productos propios.
            </p>
          </div>
        </section>

        {/* 01 */}
        <Frame id="lista" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="01">PROYECTOS</SectionLabel>
          <h2 className="mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]">
            Cada uno, una capa de datos lista para cualquier IA.
          </h2>
          <ul className="cells mt-16 border-b-0 md:grid-cols-2">
            {PROJECTS.map((p) => (
              <li key={p.href} className="cell flex flex-col">
                {p.logo && (
                  <Link
                    href={p.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="mb-8 block overflow-hidden rounded-[2px] border border-border"
                  >
                    <Image
                      src={p.logo.src}
                      width={p.logo.width}
                      height={p.logo.height}
                      alt=""
                      sizes="(min-width: 1024px) 30rem, (min-width: 768px) 45vw, 90vw"
                      className="h-auto w-full"
                    />
                  </Link>
                )}
                <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {PROJECT_STATUS_LABEL[p.status]}
                </p>
                {/* The logo already shows the name: keep the heading for screen readers and search only. */}
                <h3 className={p.logo ? "sr-only" : "mt-5 text-2xl font-semibold tracking-[-0.01em] text-foreground"}>
                  {p.name}
                </h3>
                <p className={`${p.logo ? "mt-4" : "mt-3"} text-sm leading-relaxed text-muted`}>{p.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Etiquetas">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
                <Link href={p.href} className="btn btn-primary mt-8 self-start py-1.5 pl-4 text-[0.8125rem]">
                  Ver proyecto
                  <CtaArrow />
                </Link>
              </li>
            ))}
            {/* With an odd count the two-column grid leaves a hole that shows the
                grid's line colour; fill it with the "next project" cell. */}
            {PROJECTS.length % 2 === 1 && (
              <li className="cell hidden flex-col items-center justify-center text-center md:flex">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 place-items-center rounded-full border border-dashed border-border text-muted"
                >
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </span>
                <p className="mt-6 text-lg font-semibold text-foreground">Más proyectos en camino</p>
                <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-muted">
                  Cada capa de datos nueva que construyamos aparecerá aquí.
                </p>
              </li>
            )}
          </ul>
        </Frame>

        {/* 02 */}
        <Frame id="contacto" colClassName="text-center">
          <SectionLabel number="02" className="justify-center">TU EMPRESA</SectionLabel>
          <h2 className="mx-auto mt-6 max-w-2xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]">
            Lo mismo, sobre los datos de tu empresa.
          </h2>
          <p className="mx-auto mt-6 max-w-md leading-[1.65] text-muted">
            Construimos esta capa sobre tus sistemas actuales, sin migrarlos y sin atarte a un proveedor.
          </p>
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-10 pl-5"
          >
            Agendar diagnóstico
            <CtaArrow />
          </a>
        </Frame>
      </main>
      <Footer />
    </>
  );
}
