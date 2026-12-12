"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCarrito } from "./Carrito";

// Barra flotante «¿Te orientamos? →»: lleva a Contáctanos
export default function BotonOrientamos() {
  const pathname = usePathname();
  const { abierto: carritoAbierto, setAbierto } = useCarrito();

  // Ya estando en Contáctanos no hace falta
  if (pathname.startsWith("/contacto")) return null;

  const pago = pathname.startsWith("/checkout");

  return (
    <Link
      href="/contacto"
      onClick={() => setAbierto(false)}
      className={cn(
        "group fixed right-4 z-[65] flex items-center gap-2 rounded-full bg-[#FBF2E0] px-4 py-2.5 text-[15px] font-bold text-ink shadow-lg shadow-black/40",
        "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl lg:right-6 lg:gap-3 lg:px-7 lg:py-3.5 lg:text-[20px]",
        // Sobre la barra de pago (celular) o la parte baja del carrito
        carritoAbierto ? "bottom-44" : pago ? "bottom-48 lg:bottom-6" : "bottom-5 lg:bottom-6",
      )}
    >
      ¿Te orientamos?
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 lg:h-5 lg:w-5" strokeWidth={2.5} aria-hidden />
    </Link>
  );
}
