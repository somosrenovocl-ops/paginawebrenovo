import Hero from "@/components/Hero";
import Productos from "@/components/Productos";
import Planes from "@/components/Planes";
import { Funciones } from "@/components/Beneficios";

export default function Home() {
  return (
    <main>
      <Hero />
      <Funciones />
      <Productos />
      <Planes />
    </main>
  );
}
