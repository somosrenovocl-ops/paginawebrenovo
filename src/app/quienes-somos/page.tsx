import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Quiénes somos · Renovo",
};

// TODO: cambiar por la foto del local con el stand cuando esté lista
const FOTO = "/img/hero-stand.jpg";

export default function QuienesSomosPage() {
  return (
    <main className="min-h-svh bg-ink text-[#FBF2E0]">
      <SiteHeader />
      <section className="mx-auto flex max-w-[1180px] flex-col gap-8 px-5 pb-16 pt-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-10 lg:pb-24 lg:pt-12">
        <div className="lg:order-last">
          <p className="text-[17px] lg:text-[19px]">Hecho en Chile</p>
          <h1 className="mt-1 font-display text-[40px] font-extrabold leading-[1.05] tracking-[-0.02em] lg:text-[60px]">
            Quiénes somos
          </h1>
          <p className="mt-4 text-[18px] leading-snug text-[#FBF2E0]/90 lg:mt-6 lg:text-[22px]">
            Creamos Renovo para que puedas dedicar más tiempo a atender tu negocio.
          </p>
          <p className="mt-4 text-[18px] leading-snug text-[#FBF2E0]/90 lg:mt-6 lg:text-[22px]">
            Con un toque, tus clientes pueden ver tu carta, reservar una hora o juntar sellos para su próxima visita. Tú eliges qué ofrecerles.
          </p>
          <Link
            href="/contacto"
            className="mt-10 hidden w-fit items-center gap-1 border-b-2 border-current pb-0.5 text-[22px] hover:opacity-70 lg:inline-flex"
          >
            Contáctanos <ArrowUpRight className="h-6 w-6" />
          </Link>
        </div>

        <Image
          src={FOTO}
          alt="Stand Renovo sobre el mesón de un local"
          width={1609}
          height={977}
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[16/10] w-full rounded-2xl border border-[#FBF2E0]/20 object-cover lg:aspect-square"
        />

        <Link
          href="/contacto"
          className="inline-flex w-fit items-center gap-1 border-b-2 border-current pb-0.5 text-[22px] hover:opacity-70 lg:hidden"
        >
          Contáctanos <ArrowUpRight className="h-6 w-6" />
        </Link>
      </section>
    </main>
  );
}
