import Link from "next/link";
import { TRAINING_PATH } from "@/lib/training";

export type SiteTab = "infraestructura" | "formacion";

const TABS: { id: SiteTab; href: string; label: string }[] = [
  { id: "infraestructura", href: "/", label: "Infraestructura" },
  { id: "formacion", href: TRAINING_PATH, label: "Formación" },
];

/**
 * The two things Kaelux offers, as a segmented switch under the header bar:
 * each tab is its own page, so the switch is plain links with aria-current.
 */
export function SiteTabs({ current }: { current: SiteTab }) {
  return (
    <nav aria-label="Qué ofrecemos" className="site-tabs border-t border-border/40">
      <div className="mx-auto flex max-w-6xl justify-center px-6 py-1.5 lg:px-8">
        <ul className="inline-flex gap-0.5 rounded-full border border-border/70 bg-background/40 p-0.5">
          {TABS.map((tab) => {
            const active = tab.id === current;
            return (
              <li key={tab.id}>
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-full px-4 py-1 text-[0.8125rem] font-medium transition-colors ${
                    active
                      ? "bg-panel-raised text-foreground shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
                      : "text-muted hover:bg-panel hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${active ? "bg-accent shadow-[0_0_8px_var(--accent)]" : "bg-border"}`}
                  />
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
