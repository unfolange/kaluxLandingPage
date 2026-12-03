import Link from "next/link";
import { Logo } from "./Logo";
import { CtaArrow } from "./CtaArrow";
import { CONTACT_URL, WHATSAPP_URL } from "@/lib/content";
import { ProjectsMenu } from "./ProjectsMenu";
import { MobileMenu } from "./MobileMenu";
import { SiteTabs, type SiteTab } from "./SiteTabs";

type NavLink = { href: string; label: string };

const HOME_NAV: NavLink[] = [
  { href: "#problema", label: "El problema" },
  { href: "#metodologia", label: "Cómo lo hacemos" },
  { href: "#clientes", label: "Para quién es" },
  { href: "#proceso", label: "Proceso" },
];

type HeaderProps = {
  /** Page anchors; defaults to the home page's. The "Proyectos" menu always follows them. */
  nav?: NavLink[];
  /** Where the logo goes: "#top" on the home page, "/" elsewhere. */
  logoHref?: string;
  /** Replaces the default "Agendar diagnóstico" CTA; `external` opens it in a new tab. */
  cta?: NavLink & { external?: boolean };
  /** Secondary "Tengo una pregunta" link; defaults to the general WhatsApp message. */
  whatsappHref?: string;
  /** Shows the "Infraestructura | Formación" switch under the bar, with this tab selected. */
  tab?: SiteTab;
};

export function Header({ nav = HOME_NAV, logoHref = "#top", cta, whatsappHref = WHATSAPP_URL, tab }: HeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/55 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-8">
        <Link href={logoHref} aria-label="Kaelux, inicio">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border/70 bg-background/40 p-1 lg:flex">
          {nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-panel hover:text-foreground xl:px-4"
            >
              {link.label}
            </Link>
          ))}
          <ProjectsMenu />
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary hidden px-4 py-2 font-medium xl:inline-flex"
          >
            Tengo una pregunta
          </a>
          {cta ? (
            <a
              href={cta.href}
              {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn btn-primary hidden py-1.5 pl-4 text-[0.8125rem] sm:inline-flex"
            >
              {cta.label}
              <CtaArrow />
            </a>
          ) : (
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden py-1.5 pl-4 text-[0.8125rem] sm:inline-flex"
            >
              Agendar diagnóstico
              <CtaArrow />
            </a>
          )}
          <MobileMenu
            nav={nav}
            cta={cta ?? { href: CONTACT_URL, label: "Agendar diagnóstico", external: true }}
            whatsappHref={whatsappHref}
          />
        </div>
      </div>
      {tab && <SiteTabs current={tab} />}
    </header>
  );
}
