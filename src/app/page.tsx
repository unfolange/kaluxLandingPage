import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IdealClient } from "@/components/IdealClient";
import { Journey } from "@/components/journey/Journey";
import { Methodology } from "@/components/Methodology";
import { ModelAgnostic } from "@/components/ModelAgnostic";
import { Philosophy } from "@/components/Philosophy";
import { Problem } from "@/components/Problem";
import { Process } from "@/components/Process";

export default function Home() {
  return (
    <>
      <Header tab="infraestructura" />
      <main className="flex-1">
        <Journey />
        <Problem />
        <Methodology />
        <Philosophy />
        <ModelAgnostic />
        <IdealClient />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
