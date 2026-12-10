import Hero from "@/components/Hero";
import SiteHeader from "@/components/SiteHeader";
import Productos from "@/components/Productos";
import Planes from "@/components/Planes";
import HechoEnChile from "@/components/HechoEnChile";
import { Funciones } from "@/components/Beneficios";

export default function Home() {
  return (
    <main>
      <SiteHeader espacio={false} />
      <Hero />
      <Funciones />
      <Productos />
      <Planes />
      <HechoEnChile />
    </main>
  );
}
