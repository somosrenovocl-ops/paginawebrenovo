import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import Preguntas from "@/components/Preguntas";

export const metadata: Metadata = {
  title: "Preguntas frecuentes · Renovo",
};

export default function PreguntasPage() {
  return (
    <main className="min-h-svh bg-ink text-[#FBF2E0]">
      <SiteHeader />
      <Preguntas />
    </main>
  );
}
