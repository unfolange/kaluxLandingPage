"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { PROJECTS, PROJECTS_PATH, PROJECT_STATUS_LABEL } from "@/lib/projects";

/**
 * The header's "Proyectos" item: opens on hover (pointer) or click/Enter
 * (touch, keyboard) and lists every project in src/lib/projects.ts, plus a
 * link to the /proyectos page. Closes on Escape, outside click or focus out.
 */
export function ProjectsMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors hover:bg-panel hover:text-foreground xl:px-4 ${
          open ? "bg-panel text-foreground" : "text-muted"
        }`}
      >
        Proyectos
        <svg
          viewBox="0 0 12 12"
          className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          aria-hidden="true"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>

      {/* pt-3 bridges the gap to the button so hover isn't lost on the way down. */}
      <div id={panelId} hidden={!open} className="absolute top-full left-1/2 w-[22rem] -translate-x-1/2 pt-3">
        <div className="rounded-[2px] border border-border bg-panel/95 p-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)] backdrop-blur-md">
          <ul>
            {PROJECTS.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-[2px] px-3 py-2.5 transition-colors hover:bg-panel-raised focus-visible:bg-panel-raised"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-foreground">{p.name}</span>
                    <span className="text-[0.6875rem] font-semibold tracking-[0.12em] text-accent uppercase">
                      {PROJECT_STATUS_LABEL[p.status]}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">{p.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={PROJECTS_PATH}
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center justify-between border-t border-border px-3 pt-3 pb-2 text-[0.8125rem] font-medium text-muted transition-colors hover:text-foreground"
          >
            Ver todos los proyectos
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
