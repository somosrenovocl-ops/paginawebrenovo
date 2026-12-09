import Hero from "@/components/Hero";
import Productos from "@/components/Productos";
import Plataforma from "@/components/Plataforma";
import Planes from "@/components/Planes";
import Beneficios, { Funciones } from "@/components/Beneficios";
import Pruebalo from "@/components/Pruebalo";

export default function Home() {
  return (
    <main>
      <Hero />
      <Funciones />
      <Productos />
      <Plataforma />
      <Planes />
      <Beneficios />
      <Pruebalo />
    </main>
  );
}
