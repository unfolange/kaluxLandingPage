import { CONTACT_URL, WHATSAPP_URL } from "@/lib/content";
import { CtaArrow } from "./CtaArrow";
import { Frame } from "./Frame";
import { SectionLabel } from "./SectionLabel";

export function CTA() {
  return (
    <Frame id="contacto" colClassName="text-center">
      {/* A horizon, echoing the hero's globe: the page ends where it began. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[80%] aspect-square w-[160%] -translate-x-1/2 rounded-full bg-background shadow-[0_-1px_0_rgb(159_208_255/0.5),0_-24px_70px_-12px_rgb(38_139_255/0.4),0_-70px_180px_-30px_rgb(13_71_255/0.35)]" />
      </div>
      <div className="relative pb-32">
        <SectionLabel number="07" className="justify-center">EMPECEMOS</SectionLabel>
        <h2 className="mx-auto mt-6 max-w-2xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[3.25rem]">
          Cuéntanos qué tienes. Te decimos qué se puede construir.
        </h2>
        <p className="mx-auto mt-6 max-w-md leading-[1.65] text-muted">
          Una llamada, sin costo, para entender tu operación. El diagnóstico
          y la estimación vienen después, hechos a tu medida.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Agendar diagnóstico
            <CtaArrow />
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Tengo una pregunta
          </a>
        </div>
      </div>
    </Frame>
  );
}
