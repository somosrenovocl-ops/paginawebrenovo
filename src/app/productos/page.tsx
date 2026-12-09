import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import Catalogo from "@/components/Catalogo";

export const metadata: Metadata = {
  title: "Productos y packs · Renovo",
};

export default function ProductosPage() {
  return (
    <main className="min-h-svh bg-ink text-[#FBF2E0]">
      <SiteHeader />
      <Catalogo />
    </main>
  );
}
