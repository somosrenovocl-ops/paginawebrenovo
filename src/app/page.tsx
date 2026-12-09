import SilkBackground from "@/components/SilkBackground";
import Hero from "@/components/Hero";
import Plataforma from "@/components/Plataforma";
import Comparativa from "@/components/Comparativa";

export default function Home() {
  return (
    <main className="relative isolate">
      {/* Fondo animado fijo para toda la página */}
      <SilkBackground className="fixed inset-0 -z-10" />
      <div className="fixed inset-0 -z-10 bg-ink/60" />
      <Hero />
      <Plataforma />
      <Comparativa />
    </main>
  );
}
