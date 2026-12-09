import Hero from "@/components/Hero";
import Plataforma from "@/components/Plataforma";
import Planes from "@/components/Planes";
import Beneficios, { Funciones } from "@/components/Beneficios";
import Pruebalo from "@/components/Pruebalo";

export default function Home() {
  return (
    <main>
      <Hero />
      <Funciones />
      <Plataforma />
      <Planes />
      <Beneficios />
      <Pruebalo />
    </main>
  );
}
