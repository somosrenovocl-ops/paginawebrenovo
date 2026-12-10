"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

// TODO: cambiar por la foto del local con el stand cuando esté lista
const FOTO = "/img/hero-stand.jpg";

// Ventana "Quiénes somos": en computador un panel oscuro al centro;
// en celular una hoja marfil que sube desde abajo.
export default function QuienesSomos({ abierto, cerrar }: { abierto: boolean; cerrar: () => void }) {
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [abierto, cerrar]);

  return (
    <div
      className={cn("fixed inset-0 z-[70] transition-opacity duration-300", abierto ? "opacity-100" : "pointer-events-none opacity-0")}
      aria-hidden={!abierto}
    >
      <div className="absolute inset-0 bg-black/60" onClick={cerrar} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quienes-titulo"
        className={cn(
          "absolute inset-x-0 bottom-0 flex max-h-[92svh] flex-col overflow-y-auto rounded-t-[2rem] bg-[#FBF2E0] px-6 pb-10 pt-3 text-ink transition-transform duration-300",
          "lg:inset-auto lg:left-1/2 lg:top-1/2 lg:grid lg:w-[min(1060px,92vw)] lg:-translate-x-1/2 lg:grid-cols-2 lg:items-center lg:gap-12 lg:rounded-3xl lg:border lg:border-[#FBF2E0]/25 lg:bg-[#171717] lg:p-7 lg:pr-14 lg:text-[#FBF2E0]",
          abierto ? "translate-y-0 lg:-translate-y-1/2" : "translate-y-full lg:-translate-y-[45%]",
        )}
      >
        {/* Manija (solo celular) */}
        <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-ink/40 lg:hidden" />
        <button
          type="button"
          aria-label="Cerrar"
          onClick={cerrar}
          className="absolute right-5 top-5 rounded-full p-1 hover:opacity-70 lg:right-6 lg:top-6"
        >
          <X className="h-7 w-7" strokeWidth={1.8} />
        </button>

        <Image
          src={FOTO}
          alt="Stand Renovo sobre el mesón de un local"
          width={1609}
          height={977}
          sizes="(min-width: 1024px) 520px, 100vw"
          className="order-last mt-8 aspect-[16/10] w-full rounded-2xl object-cover lg:order-first lg:mt-0 lg:aspect-[4/4.1]"
        />

        <div className="pr-8 lg:pr-0">
          <p className="text-[17px] lg:text-[19px]">Hecho en Chile</p>
          <h2 id="quienes-titulo" className="mt-1 font-display text-[40px] font-extrabold leading-[1.05] tracking-[-0.02em] lg:text-[54px]">
            Quiénes somos
          </h2>
          <p className="mt-4 text-[18px] leading-snug lg:mt-6 lg:text-[21px]">
            Creamos Renovo para que puedas dedicar más tiempo a atender tu negocio.
          </p>
          <p className="mt-4 text-[18px] leading-snug lg:mt-6 lg:text-[21px]">
            Con un toque, tus clientes pueden ver tu carta, reservar una hora o juntar sellos para su próxima visita. Tú eliges qué ofrecerles.
          </p>
          <Link
            href="/contacto"
            onClick={cerrar}
            className="mt-6 hidden w-fit items-center gap-1 border-b-2 border-current pb-0.5 text-[22px] hover:opacity-70 lg:mt-12 lg:inline-flex"
          >
            Contáctanos <ArrowUpRight className="h-6 w-6" />
          </Link>
        </div>

        {/* En celular el enlace va después de la foto */}
        <Link
          href="/contacto"
          onClick={cerrar}
          className="order-last mt-8 inline-flex w-fit items-center gap-1 border-b-2 border-current pb-0.5 text-[22px] hover:opacity-70 lg:hidden"
        >
          Contáctanos <ArrowUpRight className="h-6 w-6" />
        </Link>
      </div>
    </div>
  );
}
