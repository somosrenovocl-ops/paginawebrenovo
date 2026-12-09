"use client";

import { useState } from "react";
import Image from "next/image";
import SilkBackground from "./SilkBackground";

const NAV = [
  { label: "Funciones", href: "#funciones" },
  { label: "Productos", href: "#productos" },
  { label: "Planes", href: "#plan-pro" },
  { label: "Contáctanos", href: "#contacto" },
];

const HERO_IMG = "/img/hero-stand.jpg";

function Logo() {
  return (
    <a href="#" className="font-display text-[28px] font-black text-white tracking-tight leading-none lg:text-[34px]">
      renovo
    </a>
  );
}

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-[#FBF2E0]">
      <SilkBackground className="-z-20" />
      {/* Oscurece el shader para igualar el tono del diseño */}
      <div className="absolute inset-0 -z-20 bg-ink/60" />
      {/* Degradado al final: funde la portada con el negro de la sección siguiente */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-48 bg-gradient-to-b from-transparent to-ink lg:h-56" />

      {/* Header */}
      <header className="flex items-center justify-between px-6 pt-6 lg:px-14 lg:pt-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-[17px] lg:flex">
          {NAV.map((n, i) => (
            <span key={n.href} className="flex items-center gap-7">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-[#FBF2E0]" />}
              <a href={n.href} className="hover:opacity-70">{n.label}</a>
            </span>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            aria-label="Abrir menú"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex flex-col gap-[6px] lg:hidden"
          >
            <span className="h-[2px] w-7 bg-[#FBF2E0]" />
            <span className="h-[2px] w-7 bg-[#FBF2E0]" />
            <span className="h-[2px] w-7 bg-[#FBF2E0]" />
          </button>
        </div>
      </header>

      {open && (
        <nav className="mx-6 mt-3 flex flex-col rounded-2xl bg-ink/95 p-4 text-lg lg:hidden">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2">
              {n.label}
            </a>
          ))}
        </nav>
      )}

      {/* Texto */}
      <div className="flex flex-1 flex-col px-6 pt-10 lg:justify-center lg:px-14 lg:pt-0">
        <h1 className="font-display text-[42px] font-black leading-[0.95] tracking-[-0.03em] lg:text-[clamp(56px,5.6vw,86px)]">
          Todo tu negocio,
          <br />a un toque de
          <br />tus clientes
        </h1>
        <p className="mt-3 max-w-[22rem] text-[17px] leading-snug lg:mt-5 lg:max-w-[34rem] lg:text-[clamp(22px,2.2vw,32px)] lg:leading-tight">
          Una sola plataforma que trabaja por tu negocio mientras tú atiendes.
        </p>
        <div className="mt-6 flex flex-col gap-3 lg:mt-10 lg:flex-row lg:gap-5">
          <a
            href="#productos"
            className="rounded-full bg-[#FBF2E0] py-3 text-center text-[16px] font-bold text-ink lg:px-12 lg:py-4 lg:text-[22px]"
          >
            Ver productos
          </a>
          <a
            href="#pruebalo"
            className="rounded-full border-2 border-[#FBF2E0] py-3 text-center text-[16px] font-bold lg:px-12 lg:py-4 lg:text-[22px]"
          >
            Pruébalo en tu celular
          </a>
        </div>
      </div>

      {/* Foto: abajo en celular, a la derecha en computador */}
      <div
        className="pointer-events-none relative -z-10 mx-auto mt-6 w-full max-w-[460px]
                   lg:absolute lg:mt-0 lg:mx-0 lg:bottom-0 lg:left-auto lg:right-0 lg:top-0 lg:w-[60%] lg:max-w-none lg:translate-x-0"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 22%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 22%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%)",
          WebkitMaskComposite: "source-in",
        }}
      >
        <Image
          src={HERO_IMG}
          alt="Celular acercándose al stand NFC de Renovo sobre un mesón"
          width={1609}
          height={977}
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="aspect-[4/3] w-full object-cover object-[78%_center] lg:aspect-auto lg:h-full lg:object-[80%_center]"
        />
      </div>

      {/* Franja inferior */}
      <p className="mt-auto px-6 pb-6 pt-4 text-center text-[14px] leading-snug lg:px-14 lg:pb-10 lg:pt-0 lg:text-left lg:text-[17px]">
        Envío gratis a todo Chile desde $29.990{" "}
        <span className="mx-1">•</span> Precio de lanzamiento hasta el 31 de diciembre
      </p>
    </section>
  );
}
