"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SilkBackground from "./SilkBackground";
import { BotonCarrito } from "./Catalogo";
import { pesos } from "./Carrito";
import { precioDe, useLanzamiento } from "@/lib/precios";
import { VENTAS_ABIERTAS } from "@/lib/venta";

const PRODUCTOS = [
  { id: "stand", nombre: "Stand", img: "/img/producto-stand.webp", alt: "Stand NFC Renovo negro con código QR" },
  { id: "tarjeta", nombre: "Tarjeta", img: "/img/producto-tarjeta.webp", alt: "Tarjeta NFC Renovo negra con código QR" },
  { id: "mesa", nombre: "Tarjeta de mesa", img: "/img/producto-mesa.webp", alt: "Tarjeta de mesa Renovo para ver la carta" },
] as const;

export default function Productos() {
  const lanzamiento = useLanzamiento();
  return (
    <section id="productos" className="relative isolate overflow-hidden bg-ink py-14 text-[#FBF2E0] lg:py-20">
      {/* Mismo fondo de la portada */}
      <SilkBackground className="-z-20" />
      <div className="absolute inset-0 -z-10 bg-ink/60" />
      {/* Funde arriba y abajo con el negro de las secciones vecinas */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-ink via-ink/70 to-transparent lg:h-80" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink via-ink/60 to-transparent lg:h-64" />

      <div className="mx-auto max-w-[1180px] px-4 lg:px-8">
        <h2 className="text-center font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.02em] lg:text-[64px]">
          Elige tu producto
        </h2>
        <p className="mt-2 text-center text-[16px] leading-snug text-[#FBF2E0]/90 lg:text-[22px]">
          Todos traen tu página <strong className="font-semibold text-[#FBF2E0]">sin mensualidad.</strong>
        </p>

        <ul className="mt-7 flex flex-col gap-3 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-5">
          {PRODUCTOS.map((p) => (
            <li
              key={p.nombre}
              className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-[#FBF2E0]/70 bg-ink/80 p-2.5 lg:flex-col lg:flex-nowrap lg:items-stretch lg:gap-0 lg:overflow-hidden lg:p-0"
            >
              <Image
                src={p.img}
                alt={p.alt}
                width={716}
                height={724}
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="aspect-[4/3] w-[44%] shrink-0 rounded-xl bg-[#FBF2E0] object-contain lg:aspect-[4/3] lg:w-full lg:rounded-none lg:border-b lg:border-[#FBF2E0]/70"
              />
              <div className="min-w-0 flex-1 lg:flex-none lg:px-7 lg:pt-5">
                <h3 className="font-display whitespace-nowrap text-[19px] font-bold leading-tight sm:text-[22px] lg:text-[30px]">{p.nombre}</h3>
                <p className="mt-1 font-display text-[34px] font-extrabold leading-none lg:text-[48px]">{pesos(precioDe(p.id, lanzamiento))}</p>
                {VENTAS_ABIERTAS && lanzamiento && precioDe(p.id, false) !== precioDe(p.id, true) && (
                  <p className="mt-2 text-[13px] leading-snug text-[#FBF2E0]/85 lg:text-[17px]">
                    Desde el 1 de enero, {pesos(precioDe(p.id, false))}
                  </p>
                )}
              </div>
              {/* En el celular va a lo ancho, bajo la foto; en el computador, al pie y alineado entre tarjetas */}
              <div className="w-full lg:mt-auto lg:px-7 lg:pb-6 lg:pt-5">
                <BotonCarrito
                  id={p.id}
                  nombre={p.nombre}
                  className="w-full rounded-xl py-3 text-[16px] lg:text-[19px]"
                />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center lg:mt-10">
          <Link
            href="/productos"
            className="flex items-center gap-3 rounded-full bg-[#FBF2E0] px-10 py-3.5 text-[17px] font-bold text-ink transition-opacity hover:opacity-90 lg:px-14 lg:py-4 lg:text-[22px]"
          >
            Ver más detalles
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
        <p className="mt-4 text-center text-[14px] text-[#FBF2E0]/90 lg:text-[17px]">
          Envío gratis a todo Chile desde $29.990 · Boleta o factura, como prefieras
        </p>
      </div>
    </section>
  );
}
