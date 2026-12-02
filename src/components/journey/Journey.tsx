"use client";

import { useEffect, useRef } from "react";
import { CONTACT_URL } from "@/lib/content";
import { CtaArrow } from "../CtaArrow";
import type { Journey as Scene } from "./scene";

/*
 * Hero + "la infraestructura, capa por capa".
 *
 * One sticky canvas sits behind six screens of text: the hero and five
 * steps. As each screen crosses the middle of the viewport, the scene moves
 * to it (setFocus). Without WebGL, or before it loads, the text stands on
 * its own and the hero shows a CSS horizon instead.
 */

const STEPS = [
  {
    id: "personas",
    kicker: "Capa 4",
    title: "Tu equipo y tus clientes",
    body: "Al final de la infraestructura están las personas. Tu equipo trabaja con más contexto y menos trabajo manual repetitivo. Tus clientes acceden a ella desde donde estén.",
    legend: true,
  },
  {
    id: "modelos",
    kicker: "Capa 3",
    title: "Cualquier modelo o herramienta",
    body: "Claude, GPT, Gemini, Llama o el que venga después. El modelo se puede cambiar — la base que construimos contigo, no.",
  },
  {
    id: "capa-kaelux",
    kicker: "Capa 2",
    title: "Capa Kaelux",
    body: "Organizamos la información de tu empresa de una forma simple y clara, para que cualquier modelo de IA pueda entenderla y usarla. No mueve ni reemplaza lo que ya tienes.",
  },
  {
    id: "sistemas",
    kicker: "Capa 1",
    title: "Tus sistemas actuales",
    body: "CRM, ERP, bases de datos, documentos, sistemas internos. Se quedan donde están: construimos al lado, sin migrarlos.",
  },
  {
    id: "conectado",
    kicker: "",
    title: "Conectado de punta a punta",
    body: "De tus sistemas a cada persona que usa la IA, sobre una base que es tuya y que crece con tu empresa.",
    cta: true,
  },
] as const;

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Journey() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const screensRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || !webglAvailable()) return;

    let scene: Scene | null = null;
    let disposed = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Which screen is at the middle of the viewport, as a fraction.
    const focusNow = () => {
      const mid = window.innerHeight / 2;
      const screens = screensRef.current;
      for (let i = 0; i < screens.length; i++) {
        const el = screens[i];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.height <= 0) continue; // not laid out yet
        if (mid >= r.top && mid < r.bottom) return i + (mid - r.top) / r.height - 0.5;
      }
      return screens[0] && screens[0].getBoundingClientRect().top > mid ? 0 : screens.length - 1;
    };
    const onScroll = () => {
      const f = Math.max(0, focusNow());
      root.style.setProperty("--journey", String(Math.min(1, f)));
      scene?.setFocus(f);
    };
    const onPointer = (e: PointerEvent) =>
      scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    // Clicking empty space sends a pulse of data up through the layers.
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("a, button, h1, h2, h3, p, li")) scene?.pulse();
    };

    import("./scene").then(({ createJourney }) => {
      if (disposed) return;
      scene = createJourney({ canvas, reducedMotion });
      root.dataset.journey = "on";
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      window.addEventListener("pointermove", onPointer, { passive: true });
      root.addEventListener("click", onClick);
    });

    return () => {
      disposed = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      root.removeEventListener("click", onClick);
      scene?.destroy();
      delete root.dataset.journey;
    };
  }, []);

  return (
    <div ref={rootRef} className="journey relative">
      {/* Sticky stage: the canvas, the CSS horizon fallback, the text scrim. */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden" aria-hidden="true">
        <div className="journey-horizon" />
        <canvas ref={canvasRef} className="journey-canvas absolute inset-0 h-full w-full" />
        <div className="journey-scrim" />
      </div>

      <div className="relative -mt-[100svh]">
        {/* Hero */}
        <section
          id="top"
          ref={(el) => {
            screensRef.current[0] = el;
          }}
          className="flex min-h-[100svh] flex-col items-center px-6 pt-28 text-center sm:pt-36"
        >
          <p className="pill-label text-xs sm:text-[0.8125rem]">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Infraestructura de IA para empresas de Latinoamérica
          </p>
          <h1 className="mt-7 max-w-[70rem] text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] text-balance sm:text-[4rem] lg:text-[4.75rem]">
            No compres agentes.
            <br />
            Construye infraestructura.
          </h1>
          <p className="mt-7 max-w-[36rem] text-base leading-[1.65] text-muted sm:text-lg">
            Kaelux construye la base que le permite a tu empresa implementar
            y seguir desarrollando soluciones de IA sobre sus propios
            sistemas — sin migrar tus datos y sin quedar atada a un modelo
            o proveedor específico.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Agendar diagnóstico
              <CtaArrow />
            </a>
            <a href="#recorrido" className="btn btn-secondary">
              Cómo lo hacemos
            </a>
          </div>
        </section>

        {/* The layers, one screen each */}
        <div id="recorrido" className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="sr-only">La infraestructura, capa por capa</h2>
          {STEPS.map((step, i) => (
            <section
              key={step.id}
              id={step.id}
              ref={(el) => {
                screensRef.current[i + 1] = el;
              }}
              className="flex min-h-[100svh] items-end pb-16 lg:items-center lg:pb-0"
            >
              <div className="journey-card w-full max-w-md">
                {i === 0 && (
                  <p className="mb-8 text-sm font-medium text-muted" aria-hidden="true">
                    La infraestructura, capa por capa
                  </p>
                )}
                {step.kicker && (
                  <p className="text-sm font-semibold text-accent">{step.kicker}</p>
                )}
                <h3 className="mt-2 text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2.625rem]">
                  {step.title}
                </h3>
                <p className="mt-5 leading-[1.65] text-muted">{step.body}</p>
                {"legend" in step && (
                  <ul className="mt-6 flex gap-6 text-sm text-foreground/90">
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-foreground shadow-[0_0_10px_var(--foreground)]" aria-hidden="true" />
                      Tu equipo
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" aria-hidden="true" />
                      Tus clientes
                    </li>
                  </ul>
                )}
                {"cta" in step && (
                  <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
                    Agendar diagnóstico
                    <CtaArrow />
                  </a>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
