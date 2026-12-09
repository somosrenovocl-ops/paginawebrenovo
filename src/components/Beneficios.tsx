"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CreditCard,
  Star,
  ShoppingBag,
  ShoppingCart,
  CalendarDays,
  Stamp,
  Users,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Tarjeta con ondas de contacto (pago)
function PagoIcon({ className = "" }: { className?: string; strokeWidth?: number }) {
  return (
    <span className={cn("flex items-center gap-0.5", className, "w-auto")}>
      <CreditCard className="h-7 w-7 lg:h-12 lg:w-12" strokeWidth={1.6} />
      <svg viewBox="0 0 16 24" className="h-5 w-auto lg:h-8" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
        <path d="M3 8a6 6 0 0 1 0 8" />
        <path d="M7 5a10 10 0 0 1 0 14" />
        <path d="M11 2a14 14 0 0 1 0 20" />
      </svg>
    </span>
  );
}

const FUNCIONES = [
  { Icon: PagoIcon, title: "Que te paguen rápido", text: "Copian tus datos y te envían el comprobante." },
  { Icon: Star, title: "Más reseñas en Google", text: "Pide la reseña al terminar la atención." },
  { Icon: ShoppingBag, title: "Mostrar lo que vendes", text: "Carta, catálogo o servicios con foto y precio." },
  { Icon: ShoppingCart, title: "Vender a cualquier hora", text: "Recibe el carrito por WhatsApp." },
  { Icon: CalendarDays, title: "Agendar sin mensajes", text: "Ven tus horas libres y reservan solos." },
  { Icon: Stamp, title: "Que tus clientes vuelvan", text: "Juntan sellos en su celular y canjean su premio." },
  { Icon: Users, title: "Más seguidores y contactos", text: "Tus redes y tu WhatsApp, a un toque." },
  { Icon: MapPin, title: "Que te encuentren", text: "Comparte horario, ubicación y Wi-Fi." },
];

// TODO: reemplazar por las fotos originales en alta resolución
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

export default function Beneficios() {
  // Tarjeta destacada: la que tocas (celular) o la que tiene el mouse (computador)
  const [activa, setActiva] = useState(5);

  return (
    <section id="funciones" className="relative overflow-hidden bg-ink pb-10 lg:pb-14">
      <Onda className="mb-2" />

      <div className="mx-auto max-w-[1100px] px-4 lg:px-8">
        <h2 className="text-center font-display text-[32px] font-extrabold leading-[1.05] lg:text-[56px]">
          Lo que Renovo <br className="lg:hidden" />
          hace por ti
        </h2>
        <p className="mx-auto mt-3 max-w-[22rem] text-center text-[14px] leading-snug text-cream/90 lg:max-w-none lg:text-[20px]">
          Elige lo que quieres lograr. Tu página muestra solo eso, en el orden que tú decides.
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-2.5 lg:mt-9 lg:grid-cols-4 lg:gap-4">
          {FUNCIONES.map(({ Icon, title, text }, i) => {
            const on = i === activa;
            return (
              <li
                key={title}
                onMouseEnter={() => setActiva(i)}
                onClick={() => setActiva(i)}
                className={cn(
                  "cursor-pointer rounded-xl border px-3.5 py-3 transition-colors duration-300 lg:rounded-2xl lg:px-6 lg:py-5",
                  on ? "border-cream bg-cream text-ink" : "border-cream/60 bg-ink text-cream",
                )}
              >
                <Icon className="h-7 w-7 lg:h-12 lg:w-12" strokeWidth={1.6} />
                <h3 className="mt-2 font-display text-[14px] font-bold leading-tight lg:mt-3 lg:text-[22px]">{title}</h3>
                <p className={cn("mt-1 text-[11px] leading-snug lg:mt-3 lg:text-[16px]", on ? "text-ink/85" : "text-cream/85")}>
                  {text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      <Onda className="mt-6 lg:mt-8" />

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
              <Image src={u.img} alt="" width={210} height={145} className="aspect-[3/2] w-full object-cover" />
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
