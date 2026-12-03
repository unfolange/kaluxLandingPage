"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { PROJECTS, PROJECTS_PATH, PROJECT_STATUS_LABEL } from "@/lib/projects";
import { CtaArrow } from "./CtaArrow";

type NavLink = { href: string; label: string };

type MobileMenuProps = {
  nav: NavLink[];
  cta: NavLink & { external?: boolean };
  whatsappHref: string;
};

/**
 * The header's menu below the lg breakpoint, where the desktop nav is hidden:
 * a button that opens a panel under the header with the page anchors, the
 * projects, and both CTAs. Closes on link tap, Escape, or widening past lg.
 */
export function MobileMenu({ nav, cta, whatsappHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((o) => !o)}
        className="grid h-9 w-9 place-items-center rounded-full border border-border/70 bg-background/40 text-foreground transition-colors hover:bg-panel"
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
          {open ? (
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.5" />
          ) : (
            <path d="M2 4.5h12M2 8h12M2 11.5h12" stroke="currentColor" strokeWidth="1.5" />
          )}
        </svg>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100svh-100%)] overflow-y-auto border-t border-border/50 bg-background/95 backdrop-blur-md"
      >
        <nav className="mx-auto flex max-w-6xl flex-col px-6 py-6">
          <ul className="border-b border-border pb-4">
            {nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  className="block py-3 text-lg font-medium text-foreground transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-muted">PROYECTOS</p>
          <ul className="mt-2">
            {PROJECTS.map((p) => (
              <li key={p.href}>
                <Link href={p.href} onClick={close} className="block py-3">
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-foreground">{p.name}</span>
                    <span className="text-[0.6875rem] font-semibold tracking-[0.12em] text-accent uppercase">
                      {PROJECT_STATUS_LABEL[p.status]}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted">{p.tagline}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={PROJECTS_PATH}
                onClick={close}
                className="flex items-center justify-between py-3 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                Ver todos los proyectos
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>

          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
            <a
              href={cta.href}
              onClick={close}
              {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn btn-primary"
            >
              {cta.label}
              <CtaArrow />
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Tengo una pregunta
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
