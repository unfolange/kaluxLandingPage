import type { Metadata } from "next";
import Link from "next/link";
import { ForecastExplorer } from "@/components/agro/ForecastExplorer";
import { MarketSpread } from "@/components/agro/MarketSpread";
import { MoversChart } from "@/components/agro/MoversChart";
import { ProduceIcon } from "@/components/agro/ProduceIcon";
import { RecipeCost } from "@/components/agro/RecipeCost";
import { SeasonCalendar } from "@/components/agro/SeasonCalendar";
import { SeasonPicker } from "@/components/agro/SeasonPicker";
import { SignalCards } from "@/components/agro/SignalCards";
import { Ticker } from "@/components/agro/Ticker";
import { WaitlistForm } from "@/components/agro/WaitlistForm";
import { Footer } from "@/components/Footer";
import { Frame } from "@/components/Frame";
import { Header } from "@/components/Header";
import { SectionLabel } from "@/components/SectionLabel";
import { AGRO_NAME, AGRO_PATH } from "@/lib/agro";
import type { IconName } from "@/lib/agro-data";
import { AGRO_WHATSAPP_URL, SITE_NAME, SITE_URL } from "@/lib/content";

// Text: ops/cambios/2026-12-agro-mcp-waitlist/copy.md · Data: src/lib/agro-data.ts

const TITLE = `${AGRO_NAME}: precios de alimentos para tu IA`;
const DESCRIPTION =
  "Precios mayoristas de alimentos en Colombia (DANE SIPSA) y pronósticos con su margen de error, listos para cualquier IA vía MCP. Únete a la lista de espera.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: AGRO_PATH },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: `${SITE_URL}${AGRO_PATH}`,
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
  "@type": "SoftwareApplication",
  name: AGRO_NAME,
  url: `${SITE_URL}${AGRO_PATH}`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Cualquiera (servidor MCP)",
  description: DESCRIPTION,
  inLanguage: "es",
  areaServed: "Colombia",
  isBasedOn: "DANE SIPSA (Sistema de Información de Precios y Abastecimiento del Sector Agropecuario)",
  creativeWorkStatus: "Lista de espera",
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

const NAV = [
  { href: "#mercado", label: "El mercado" },
  { href: "#temporadas", label: "Temporadas" },
  { href: "#pronosticos", label: "Pronósticos" },
  { href: "#recetas", label: "Recetas" },
];

const STATS = [
  { value: "371", label: "productos" },
  { value: "107", label: "mercados" },
  { value: "2017", label: "desde" },
];

/* A loose garden of produce around the hero; decorative. */
const HERO_ICONS: { name: IconName; className: string }[] = [
  { name: "aguacate", className: "left-[4%] top-[18%] h-10 w-10 rotate-[-12deg]" },
  { name: "tomate", className: "left-[44%] top-[13%] h-8 w-8 rotate-[8deg]" },
  { name: "mazorca", className: "right-[6%] top-[11%] h-9 w-9 rotate-[18deg]" },
  { name: "pescado", className: "left-[2%] bottom-[14%] h-9 w-9 rotate-[-6deg]" },
  { name: "limon", className: "left-[38%] bottom-[6%] h-8 w-8 rotate-[22deg]" },
  { name: "huevo", className: "right-[3%] bottom-[10%] h-8 w-8 rotate-[-14deg]" },
  { name: "zanahoria", className: "left-[54%] top-[44%] hidden h-8 w-8 rotate-[4deg] lg:block" },
];

const AUDIENCES: { title: string; body: string; icon: IconName }[] = [
  { title: "Restaurantes y cocinas", icon: "aguacate", body: "Cuánto cuesta cada receta hoy y en los próximos meses, y cuándo conviene comprar." },
  { title: "Compras y distribución", icon: "papa", body: "Dónde está más barato cada producto y si es momento de comprar o de esperar." },
  { title: "Agroindustria", icon: "mazorca", body: "El costo de tus materias primas y el riesgo de precio para armar el presupuesto." },
  { title: "Análisis y datos", icon: "res", body: "Historia, temporadas y comparaciones entre mercados, listas para tu propio agente o modelo." },
];

const DOES = [
  "Historia, comparación entre mercados y temporadas para 371 productos.",
  "Pronósticos con intervalos para aguacate en Bogotá y Medellín.",
  "Cada patrón dice cuántos años lo respaldan.",
];

const DOES_NOT = [
  "Pronósticos para todos los productos: hoy solo aguacate. Si necesitas otro, lo pides y se prioriza por demanda.",
  "Precios al consumidor: son precios mayoristas.",
  "Ahorros garantizados: es apoyo para decidir, junto con tus cotizaciones.",
];

const STEPS = [
  { tag: "1", title: "Te damos acceso", body: "Cuando abramos, quienes estén en la lista reciben su acceso primero." },
  { tag: "2", title: "Lo conectas", body: "A Claude, ChatGPT o cualquier cliente compatible con MCP, en unos minutos." },
  { tag: "3", title: "Preguntas", body: "Precios, mercados, temporadas, pronósticos y costo de recetas, en español." },
];

const H2 = "mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[2.75rem]";
const LEAD = "mt-6 max-w-[42rem] leading-[1.65] text-muted";

/** The question someone would type, as a chat bubble: every chart below answers one. */
function Ask({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-8 mb-6 flex max-w-xl items-start gap-3 text-sm leading-relaxed">
      <span className="mt-0.5 shrink-0 rounded-full border border-border px-2 py-0.5 text-[0.6875rem] font-semibold tracking-[0.12em] text-muted uppercase">
        Tú
      </span>
      <span className="rounded-2xl rounded-tl-[2px] border border-border bg-panel-raised px-4 py-2.5 text-foreground/90">
        {children}
      </span>
    </p>
  );
}

export default function AgroPage() {
  return (
    <div className="theme-agro flex min-h-full flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header
        nav={NAV}
        logoHref="/"
        cta={{ href: "#lista", label: "Unirme a la lista" }}
        whatsappHref={AGRO_WHATSAPP_URL}
      />
      <main className="flex-1">
        {/* Hero */}
        <section id="top" className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-48 right-[-12%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(166_216_95/0.16),transparent)]" />
            <div className="absolute bottom-[-20%] left-[-14%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(229_121_43/0.10),transparent)]" />
            {HERO_ICONS.map((i) => (
              <span key={i.name} className={`absolute text-accent/25 ${i.className}`}>
                <ProduceIcon name={i.name} className="h-full w-full" />
              </span>
            ))}
          </div>
          <div className="frame-col pt-32 pb-20 lg:pt-40 lg:pb-24">
            <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
              <div>
                <p className="pill-label text-xs sm:text-[0.8125rem]">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" aria-hidden="true" />
                  Producto Kaelux · Lista de espera abierta
                </p>
                <h1 className="mt-7 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.03em] text-balance sm:text-[3.5rem] lg:text-[4rem]">
                  Los precios de los alimentos en Colombia, listos para tu IA.
                </h1>
                <p className="mt-7 max-w-[36rem] text-base leading-[1.65] text-muted sm:text-lg">
                  {AGRO_NAME} conecta tu asistente de IA con los precios mayoristas oficiales del DANE.
                  Pregúntale en español dónde comprar, cuándo y cuánto te va a costar. Todo lo que ves en
                  esta página salió de ahí.
                </p>
                <dl className="mt-8 flex gap-8">
                  {STATS.map((s) => (
                    <div key={s.label}>
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="text-[2rem] font-semibold leading-none tracking-[-0.02em] text-foreground">{s.value}</dd>
                      <dd aria-hidden="true" className="mt-1.5 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                        {s.label}
                      </dd>
                    </div>
                  ))}
                </dl>
                <WaitlistForm source="hero" className="mt-9 max-w-[36rem]" />
              </div>
              <SeasonPicker />
            </div>
          </div>
        </section>

        <Ticker />

        {/* 01 */}
        <Frame id="mercado" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="01">EL MERCADO ESTA SEMANA</SectionLabel>
          <h2 className={H2}>Qué subió y qué bajó, de la verdura a la carne.</h2>
          <p className={LEAD}>
            El cambio de precio de las últimas cuatro semanas en los mercados mayoristas, con el contexto
            que hace falta para entenderlo. Toca un producto para ver su año.
          </p>
          <Ask>¿Qué productos se movieron más este mes en Corabastos?</Ask>
          <MoversChart />
        </Frame>

        {/* 02 */}
        <Frame id="mercados" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="02">DÓNDE COMPRAR</SectionLabel>
          <h2 className={H2}>El mismo kilo, la misma semana, hasta tres veces más caro.</h2>
          <p className={LEAD}>
            El mismo producto en todos los mercados que lo reportan, del más barato al más caro.
          </p>
          <Ask>¿Dónde está más barato el aguacate hass esta semana?</Ask>
          <MarketSpread />
        </Frame>

        {/* 03 */}
        <Frame id="temporadas" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="03">CUÁNDO COMPRAR</SectionLabel>
          <h2 className={H2}>Cada producto tiene su calendario. Nueve años lo muestran.</h2>
          <p className={LEAD}>
            Cuánto se aleja el precio de su tendencia en cada mes del año, sin la inflación. Verde
            azulado, más barato de lo normal; naranja, más caro.
          </p>
          <Ask>¿En qué meses suele estar más barato el mango?</Ask>
          <SeasonCalendar />
        </Frame>

        {/* 04 */}
        <Frame id="pronosticos" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="04">PRONÓSTICOS</SectionLabel>
          <h2 className={H2}>No te vendemos certezas. Te mostramos el margen de error.</h2>
          <p className={LEAD}>
            Cada pronóstico llega con su intervalo y con cuánto se equivocó el modelo en datos que nunca
            vio, comparado con suponer que el precio se queda igual. Hoy hay modelos para aguacate en
            Bogotá y Medellín: el diario se equivoca entre 19% y 29% menos que esa referencia.
          </p>
          <Ask>¿Cuánto va a costar el aguacate en Medellín en un mes?</Ask>
          <ForecastExplorer />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[2px] border border-accent/30 bg-accent/[0.06] p-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-accent">LO QUE HACE HOY</p>
              <ul className="mt-5 space-y-3">
                {DOES.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                    <span className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[2px] border border-border p-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-muted">LO QUE TODAVÍA NO</p>
              <ul className="mt-5 space-y-3">
                {DOES_NOT.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-[0.65rem] h-px w-3 shrink-0 bg-border" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Frame>

        {/* 05 */}
        <Frame id="senal" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="05">¿COMPRO O ESPERO?</SectionLabel>
          <h2 className={H2}>Una respuesta directa, con la evidencia a la vista.</h2>
          <p className={LEAD}>
            La señal junta el modelo y la temporada, y dice cuándo no coinciden. No decide por ti: te
            muestra por qué.
          </p>
          <Ask>Tengo que comprar aguacate. ¿Lo hago ya o espero?</Ask>
          <SignalCards />
        </Frame>

        {/* 06 */}
        <Frame id="recetas" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="06">CUÁNTO CUESTA TU RECETA</SectionLabel>
          <h2 className={H2}>El mismo plato, un precio distinto cada mes.</h2>
          <p className={LEAD}>
            Dale tu receta y te dice cuánto cuesta hoy a precio mayorista, cuánto ha variado y qué
            ingrediente pesa más.
          </p>
          <Ask>¿Cuánto me cuesta hoy una tanda de guacamole y cómo ha cambiado?</Ask>
          <RecipeCost />
        </Frame>

        {/* 07 */}
        <Frame id="para-quien" colClassName="pb-0 lg:pb-0">
          <SectionLabel number="07">PARA QUIÉN ES</SectionLabel>
          <h2 className={H2}>Para quien compra, vende o analiza alimentos.</h2>
          <div className="cells mt-16 border-b-0 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="cell">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/50 text-accent">
                  <ProduceIcon name={a.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
              </div>
            ))}
          </div>
        </Frame>

        {/* 08 */}
        <Frame id="como-funciona">
          <SectionLabel number="08">CÓMO SE USA</SectionLabel>
          <h2 className={H2}>Se conecta a la IA que ya usas.</h2>
          <p className={LEAD}>
            {AGRO_NAME} funciona con el Model Context Protocol (MCP), el estándar abierto para que los
            modelos de IA consulten fuentes externas. Lo agregas a tu asistente y le preguntas como a un
            analista.
          </p>
          <ol className="relative mt-16 grid gap-10 sm:grid-cols-3 lg:gap-8">
            <span aria-hidden="true" className="absolute inset-x-0 top-5 hidden h-px bg-border sm:block" />
            <span
              aria-hidden="true"
              className="track-fill absolute inset-x-0 top-5 hidden h-px bg-accent shadow-[0_0_8px_var(--accent)] sm:block"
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
          <p className="mt-16 max-w-[40rem] border-l border-accent pl-5 text-sm leading-relaxed text-muted">
            Es lo mismo que Kaelux hace en cada empresa, aplicado a nuestros propios datos: información
            organizada en una capa que sirve a cualquier modelo.{" "}
            <Link href="/" className="font-medium text-foreground underline decoration-accent/60 underline-offset-4 hover:decoration-accent">
              Conoce Kaelux
            </Link>
          </p>
        </Frame>

        {/* 09 */}
        <Frame id="lista" colClassName="text-center">
          {/* The horizon, as on the home page's closing section, at sunrise over the field. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-[86%] aspect-square w-[160%] -translate-x-1/2 rounded-full bg-background shadow-[0_-1px_0_rgb(226_244_182/0.5),0_-24px_70px_-12px_rgb(166_216_95/0.35),0_-70px_180px_-30px_rgb(229_121_43/0.25)]" />
          </div>
          <div className="relative pb-24">
            <div aria-hidden="true" className="mb-8 flex justify-center gap-5 text-accent/60">
              {(["mango", "brocoli", "papa", "pollo", "platano"] as IconName[]).map((n) => (
                <ProduceIcon key={n} name={n} className="h-7 w-7" />
              ))}
            </div>
            <SectionLabel number="09" className="justify-center">LISTA DE ESPERA</SectionLabel>
            <h2 className="mx-auto mt-6 max-w-2xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[3.25rem]">
              Sé de los primeros en usarlo.
            </h2>
            <p className="mx-auto mt-6 max-w-md leading-[1.65] text-muted">
              Todavía no tiene fecha de lanzamiento. Déjanos tu correo y te escribimos cuando abramos el
              acceso. Nada más.
            </p>
            <WaitlistForm source="final" className="mx-auto mt-10 max-w-xl" />
            <a href={AGRO_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-6">
              Tengo una pregunta
            </a>
          </div>
        </Frame>

        <p className="frame-col py-8 text-xs leading-relaxed text-muted">
          Fuente: DANE, SIPSA. Precios mayoristas en pesos colombianos por kilo, salvo los huevos (por
          unidad). Boletín diario al 27 de noviembre de 2026 y semanal a la semana del 9 de noviembre de
          2026. Las temporadas son estadística de años pasados, no pronósticos.
        </p>
      </main>
      <Footer />
    </div>
  );
}
