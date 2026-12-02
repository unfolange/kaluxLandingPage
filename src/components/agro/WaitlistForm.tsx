"use client";

import { useActionState, useId, useState } from "react";
import { joinAgroWaitlist, type WaitlistState } from "@/app/agroindex-mcp/actions";
import { AGRO_NAME, AGRO_PROFILES } from "@/lib/agro";
import { CONTACT_EMAIL } from "@/lib/content";
import { CtaArrow } from "../CtaArrow";

const INITIAL: WaitlistState = { status: "idle" };

type WaitlistFormProps = {
  /** Where on the page the form sits; stored with the entry. */
  source: "hero" | "final";
  className?: string;
};

export function WaitlistForm({ source, className }: WaitlistFormProps) {
  const [state, action, pending] = useActionState(joinAgroWaitlist, INITIAL);
  const id = useId();
  // Controlled on purpose: React resets uncontrolled fields after every form
  // action, which would wipe what the person typed when we return an error.
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState("");
  const [consent, setConsent] = useState(false);

  if (state.status === "ok") {
    return (
      <div
        role="status"
        className={`flex gap-4 rounded-[2px] border border-accent/50 bg-accent-deep/10 p-5 ${className ?? ""}`}
      >
        <span
          aria-hidden="true"
          className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/60 text-accent"
        >
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
            <path d="M2.5 6.2 5 8.5 9.5 3.5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
        <div>
          <p className="font-semibold text-foreground">
            {state.duplicate ? "Ese correo ya está en la lista." : "Listo, estás en la lista."}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {state.duplicate || !state.email
              ? "Te escribimos cuando abramos el acceso."
              : `Te escribimos a ${state.email} cuando abramos el acceso.`}
          </p>
        </div>
      </div>
    );
  }

  const error = state.status === "error" ? state : null;
  const emailError = error?.field === "email";
  const consentError = error?.field === "consent";

  return (
    <form action={action} noValidate className={className}>
      <input type="hidden" name="source" value={source} />
      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          No llenar
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Tu correo
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="tu@empresa.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={emailError || undefined}
          aria-describedby={emailError ? `${id}-error` : undefined}
          className="field min-w-0 flex-1"
        />
        <button type="submit" disabled={pending} className="btn btn-primary shrink-0 disabled:opacity-70">
          {pending ? "Guardando…" : "Unirme a la lista de espera"}
          <CtaArrow />
        </button>
      </div>

      <div className="mt-3">
        <label htmlFor={`${id}-profile`} className="sr-only">
          ¿Desde dónde lo usarías? (opcional)
        </label>
        <select id={`${id}-profile`} name="profile" value={profile} onChange={(e) => setProfile(e.target.value)} className="field field-select w-full sm:w-auto">
          <option value="">¿Desde dónde lo usarías? (opcional)</option>
          {AGRO_PROFILES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <label className="mt-4 flex cursor-pointer items-start gap-3 text-left text-xs leading-relaxed text-muted">
        <input
          type="checkbox"
          name="consent"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          aria-invalid={consentError || undefined}
          aria-describedby={consentError ? `${id}-error` : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)]"
        />
        <span>
          Autorizo a Kaelux a usar mi correo solo para avisarme sobre {AGRO_NAME}. Puedo pedir que lo
          borren cuando quiera escribiendo a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline decoration-border underline-offset-2 hover:decoration-accent">
            {CONTACT_EMAIL}
          </a>
          .
        </span>
      </label>

      <p id={`${id}-error`} aria-live="polite" className="mt-3 min-h-5 text-left text-sm text-[#ff8a8a]">
        {error?.message}
      </p>

      <p className="text-left text-xs text-muted">
        Sin fecha de lanzamiento todavía. Te escribimos cuando abramos el acceso.
      </p>
    </form>
  );
}
