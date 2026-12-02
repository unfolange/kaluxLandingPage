"use server";

import { AGRO_PROFILES } from "@/lib/agro";
import { addToWaitlist, WaitlistUnavailableError } from "@/lib/waitlist";

export type WaitlistState =
  | { status: "idle" }
  | { status: "ok"; email: string; duplicate: boolean }
  | { status: "error"; field?: "email" | "consent"; message: string };

// Deliberately simple: one "@", a dot in the domain, no spaces. The real
// check is that we can write to the address later.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PROFILE_VALUES = new Set<string>(AGRO_PROFILES.map((p) => p.value));

/**
 * Public, unauthenticated by design (it's a sign-up form): every input is
 * validated here and only the fields we need are stored.
 */
export async function joinAgroWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  // Honeypot: a field real people never see. Bots that fill it get a fake success.
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "ok", email: "", duplicate: false };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) {
    return { status: "error", field: "email", message: "Escribe un correo válido." };
  }

  if (formData.get("consent") !== "on") {
    return { status: "error", field: "consent", message: "Marca la casilla para poder guardarlo." };
  }

  const rawProfile = String(formData.get("profile") ?? "");
  const profile = PROFILE_VALUES.has(rawProfile) ? rawProfile : null;
  const source = String(formData.get("source") ?? "") === "final" ? "final" : "hero";

  try {
    const added = await addToWaitlist("agro", {
      email,
      profile,
      createdAt: new Date().toISOString(),
      source,
    });
    return { status: "ok", email, duplicate: !added };
  } catch (err) {
    console.error(
      err instanceof WaitlistUnavailableError
        ? "[waitlist] no storage configured in production: set KV_REST_API_URL/KV_REST_API_TOKEN"
        : "[waitlist] could not save entry",
      err,
    );
    return {
      status: "error",
      message:
        "No pudimos guardar tu correo. Intenta de nuevo en un momento o escríbenos por WhatsApp.",
    };
  }
}
