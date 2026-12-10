"use client";

import { useCallback, useEffect, useState } from "react";
import { IconoCarrito } from "./Carrito";
import QuienesSomos from "./QuienesSomos";
import Link from "next/link";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Funciones", href: "/#funciones" },
  { label: "Productos", href: "/productos" },
  { label: "Planes", href: "/#plan-pro" },
  { label: "Quiénes somos", href: "#quienes-somos" },
  { label: "Preguntas frecuentes", href: "/preguntas" },
  { label: "Contáctanos", href: "/contacto" },
];

// Huincha superior: en computador una barra con borde (logo | menú | envío);
// en celular logo, envío y menú de tres líneas con una línea debajo.
export default function SiteHeader({ espacio = true }: { espacio?: boolean }) {
  const [open, setOpen] = useState(false);
  const [bajo, setBajo] = useState(false);
  const [quienes, setQuienes] = useState(false);
  const cerrarQuienes = useCallback(() => setQuienes(false), []);

  // Al bajar, la cabecera toma fondo para que se lea sobre el contenido
  useEffect(() => {
    const onScroll = () => setBajo(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    {/* Reserva el espacio de la cabecera fija */}
    {espacio && <div aria-hidden className="h-[92px] lg:h-[86px]" />}
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-40 px-5 pb-2 pt-4 text-[#FBF2E0] transition-colors duration-300 lg:px-6 lg:pb-2",
        bajo && "bg-ink/85 backdrop-blur-md",
      )}
    >
      <header className="flex items-center gap-5 border-b border-[#FBF2E0]/60 pb-3 lg:gap-0 lg:rounded-2xl lg:border lg:border-[#FBF2E0]/40 lg:bg-ink/40 lg:px-6 lg:py-3.5 xl:px-10">
        <Link href="/" className="font-display text-[28px] font-black leading-none tracking-tight text-white lg:text-[30px] xl:text-[36px]">
          renovo
        </Link>

        <span className="hidden h-9 w-px bg-[#FBF2E0]/50 lg:mx-4 lg:block xl:mx-8" />
        <nav className="hidden shrink-0 items-center gap-3 text-[15px] lg:flex xl:gap-4 xl:text-[17px] 2xl:gap-5 2xl:text-[18px]">
          {NAV.map((n, i) => (
            <span key={n.href} className="flex items-center gap-3 xl:gap-4 2xl:gap-5">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-[#FBF2E0]" />}
              {n.href === "#quienes-somos" ? (
                <button type="button" onClick={() => setQuienes(true)} className="whitespace-nowrap hover:opacity-70">{n.label}</button>
              ) : (
                <Link href={n.href} className="whitespace-nowrap hover:opacity-70">{n.label}</Link>
              )}
            </span>
          ))}
        </nav>

        <IconoCarrito className="ml-auto lg:ml-5 2xl:ml-8" />

        <button
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex shrink-0 flex-col gap-[6px] lg:hidden"
        >
          <span className="h-[2px] w-7 bg-[#FBF2E0]" />
          <span className="h-[2px] w-7 bg-[#FBF2E0]" />
          <span className="h-[2px] w-7 bg-[#FBF2E0]" />
        </button>
      </header>
      <p className="pt-1.5 text-center text-[12px] text-[#FBF2E0]/85 lg:text-[14px]">
        Envío gratis a todo Chile desde $29.990
      </p>

      {open && (
        <nav className="absolute inset-x-5 mt-2 flex flex-col rounded-2xl border border-[#FBF2E0]/30 bg-ink/95 p-4 text-lg lg:hidden">
          {NAV.map((n) => (
            n.href === "#quienes-somos" ? (
              <button key={n.href} type="button" onClick={() => { setOpen(false); setQuienes(true); }} className="py-2 text-left">
                {n.label}
              </button>
            ) : (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2">
                {n.label}
              </Link>
            )
          ))}
        </nav>
      )}
    </div>
    <QuienesSomos abierto={quienes} cerrar={cerrarQuienes} />
    </>
  );
}
