import Hero from "@/components/Hero";
import SiteHeader from "@/components/SiteHeader";
import Productos from "@/components/Productos";
import Planes from "@/components/Planes";
import Preguntas from "@/components/Preguntas";
import { Funciones } from "@/components/Beneficios";

export default function Home() {
  return (
    <main>
      <SiteHeader espacio={false} />
      <Hero />
      <Funciones />
      <Productos />
      <Planes />
      <Preguntas />
    </main>
  );
}
