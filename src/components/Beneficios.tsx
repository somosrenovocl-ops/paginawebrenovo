"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BookOpenText,
  ChevronDown,
  CreditCard,
  Star,
  ShoppingCart,
  CalendarDays,
  Stamp,
  Users,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";

const FUNCIONES = [
  { Icon: CreditCard, title: "Recibe pagos", text: "Tus clientes copian tus datos de transferencia." },
  { Icon: BookOpenText, title: "Muestra tu carta o catálogo", text: "Comparte tus productos con fotos y precios." },
  { Icon: CalendarDays, title: "Recibe reservas", text: "Tus clientes eligen un horario disponible.", pro: true },
  { Icon: Stamp, title: "Fideliza con sellos", text: "Tus clientes juntan sellos y canjean premios.", pro: true },
  { Icon: Star, title: "Consigue reseñas", text: "Te dejan su reseña en Google al terminar." },
  { Icon: ShoppingCart, title: "Recibe pedidos", text: "Arman su carrito y te llega por WhatsApp.", pro: true },
  { Icon: Users, title: "Suma seguidores", text: "Tus redes y tu WhatsApp, a un toque." },
  { Icon: MapPin, title: "Que te encuentren", text: "Tu horario, ubicación y Wi-Fi en un lugar." },
];

const USOS = [
  { img: "/img/uso-instagram.jpg", title: "Vendes por Instagram", text: "Del catálogo en tu bio al pedido por WhatsApp." },
  { img: "/img/uso-barberia.jpg", title: "Atiendes con hora", text: "Reservan un corte y suman un sello al volver." },
  { img: "/img/uso-comida.jpg", title: "Vendes comida", text: "Abren la carta y piden desde su mesa." },
  { img: "/img/uso-ferias.jpg", title: "Vendes en ferias", text: "Copian tus datos para transferir mientras atiendes." },
];

// Línea de luz curva que separa los bloques
function Onda({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className={cn("h-10 w-full lg:h-14", className)} aria-hidden>
      <defs>
        <linearGradient id="onda-g" x1="0" x2="1">
          <stop offset="0" stopColor="#f6f1e7" stopOpacity="0" />
          <stop offset="0.45" stopColor="#f6f1e7" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f6f1e7" stopOpacity="0" />
        </linearGradient>
        <filter id="onda-blur"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <path d="M0 50 C 300 50, 420 8, 640 10 S 1000 30, 1200 22" stroke="url(#onda-g)" strokeWidth="6" fill="none" filter="url(#onda-blur)" opacity="0.6" />
      <path d="M0 50 C 300 50, 420 8, 640 10 S 1000 30, 1200 22" stroke="url(#onda-g)" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function Funciones() {
  // Tarjeta destacada: la que tocas (celular) o la que tiene el mouse (computador)
  const [activa, setActiva] = useState(3);
  const [todas, setTodas] = useState(false);
  const visibles = todas ? FUNCIONES : FUNCIONES.slice(0, 4);

  return (
    <section id="funciones" className="relative overflow-hidden bg-ink pb-12 text-[#FBF2E0] lg:pb-16">
      <Onda className="mb-4" />

      <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
        <h2 className="font-display text-[44px] font-extrabold leading-[0.98] tracking-[-0.02em] lg:text-[64px]">
          Lo que Renovo <br className="lg:hidden" />
          hace por ti
        </h2>
        <p className="mt-3 text-[17px] leading-snug text-[#FBF2E0]/90 lg:text-[24px]">
          Puedes combinar las funciones a tu gusto.
        </p>

        <ul className="mt-7 grid grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {visibles.map(({ Icon, title, text, pro }, i) => {
            const on = i === activa;
            return (
              <li
                key={title}
                onMouseEnter={() => setActiva(i)}
                onClick={() => setActiva(i)}
                className={cn(
                  "flex cursor-pointer flex-col rounded-2xl border px-4 py-5 transition-colors duration-300 lg:px-7 lg:py-7",
                  on ? "border-[#FBF2E0] bg-[#FBF2E0] text-ink" : "border-[#FBF2E0]/70 bg-ink text-[#FBF2E0]",
                )}
              >
                <Icon className="h-10 w-10 lg:h-14 lg:w-14" strokeWidth={1.6} />
                <h3 className="mt-3 font-display text-[19px] font-bold leading-tight lg:mt-5 lg:text-[26px]">{title}</h3>
                <p className={cn("mt-1.5 text-[14px] leading-snug lg:mt-2 lg:text-[18px]", on ? "text-ink/85" : "text-[#FBF2E0]/85")}>
                  {text}
                </p>
                {pro && (
                  <span
                    className={cn(
                      "mt-3 w-fit rounded-full border px-3 py-0.5 text-[12px] font-semibold lg:text-[14px]",
                      on ? "border-ink/70" : "border-[#FBF2E0]/70",
                    )}
                  >
                    Plan Pro
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex justify-center lg:mt-10">
          <button
            type="button"
            aria-expanded={todas}
            onClick={() => setTodas(!todas)}
            className="flex items-center gap-2 rounded-full border-2 border-[#FBF2E0] px-10 py-3 text-[17px] font-bold transition-colors hover:bg-[#FBF2E0]/10 lg:px-14 lg:py-4 lg:text-[22px]"
          >
            {todas ? "Ver menos" : `Ver las ${FUNCIONES.length} funciones`}
            <ChevronDown className={cn("h-5 w-5 transition-transform duration-300", todas && "rotate-180")} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Beneficios() {
  return (
    <section className="relative overflow-hidden bg-ink pb-10 lg:pb-14">
      <Onda className="mb-2" />

      <div className="mx-auto max-w-[1140px] lg:px-6">
        <h2 className="px-4 font-display text-[26px] font-extrabold lg:text-center lg:text-[44px]">
          Así se usa en tu negocio
        </h2>

        {/* Celular: se desliza hacia el lado. Computador: las cuatro en fila */}
        <ul className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[11%] pb-2 [scrollbar-width:none] lg:mt-8 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {USOS.map((u) => (
            <li
              key={u.title}
              className="w-[78%] shrink-0 snap-center snap-always overflow-hidden rounded-xl border border-cream/25 bg-[#1a1a1a] lg:w-auto"
            >
              <Image src={u.img} alt="" width={1536} height={1024} sizes="(min-width: 1024px) 25vw, 78vw" className="aspect-[3/2] w-full object-cover" />
              <div className="px-4 py-2.5 lg:px-5 lg:py-3">
                <h3 className="font-display text-[19px] font-bold leading-tight lg:text-[20px]">{u.title}</h3>
                <p className="mt-0.5 text-[14px] leading-snug text-cream/90 lg:text-[16px]">{u.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-center text-[12px] text-cream/90 lg:text-[18px]">
          ¿Lo mejor? Puedes combinar las funciones a tu gusto.
        </p>
      </div>
    </section>
  );
}
