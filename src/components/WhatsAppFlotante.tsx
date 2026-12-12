"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCarrito } from "./Carrito";
import { WhatsAppIcon } from "./ui/contact-with-globe";

const NUMERO = "56933157989";
const VISTO = "renovo-wsp-visto";

// Mensajes automáticos según la página (editables)
const MENSAJES = {
  inicio: "¡Hola! Me gustaría conocer más sobre Renovo.",
  productos: "¡Hola! Necesito ayuda para elegir un producto.",
  planPro: "¡Hola! Tengo una consulta sobre el Plan Pro.",
  carrito: "¡Hola! Necesito ayuda con mi compra.",
  pago: "¡Hola! Tengo una duda antes de finalizar mi compra.",
};

export default function WhatsAppFlotante() {
  const pathname = usePathname();
  const { abierto: carritoAbierto } = useCarrito();
  const [burbuja, setBurbuja] = useState(false);

  // «¿Te ayudamos?»: aparece a los 4 s, se recoge a los 8 s, una vez por sesión
  useEffect(() => {
    if (sessionStorage.getItem(VISTO)) return;
    const mostrar = setTimeout(() => {
      sessionStorage.setItem(VISTO, "1");
      setBurbuja(true);
    }, 4000);
    const ocultar = setTimeout(() => setBurbuja(false), 12000);
    return () => {
      clearTimeout(mostrar);
      clearTimeout(ocultar);
    };
  }, []);

  const pago = pathname.startsWith("/checkout");
  const mensaje = carritoAbierto
    ? MENSAJES.carrito
    : pago
      ? MENSAJES.pago
      : pathname.startsWith("/productos")
        ? MENSAJES.productos
        : MENSAJES.inicio;
  // En el inicio, si el cliente está viendo los planes, pregunta por el Plan Pro
  const [enPlanes, setEnPlanes] = useState(false);
  useEffect(() => {
    if (pathname !== "/") return;
    const el = document.getElementById("plan-pro");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setEnPlanes(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => {
      io.disconnect();
      setEnPlanes(false);
    };
  }, [pathname]);
  const texto = pathname === "/" && enPlanes && !carritoAbierto ? MENSAJES.planPro : mensaje;

  return (
    <div
      className={cn(
        "fixed right-4 z-[65] flex items-center gap-3 transition-[bottom] duration-300 lg:right-6",
        // Sobre la barra de pago (celular) o la parte baja del carrito
        carritoAbierto ? "bottom-44" : pago ? "bottom-36 lg:bottom-6" : "bottom-5 lg:bottom-6",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 rounded-full border border-[#FBF2E0] bg-ink/90 py-2 pl-4 pr-2 text-[15px] text-[#FBF2E0] shadow-lg backdrop-blur transition-all duration-500 lg:text-[17px]",
          burbuja ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-3 opacity-0",
        )}
        aria-hidden={!burbuja}
      >
        <a href={`https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`} target="_blank" rel="noopener noreferrer">
          ¿Te ayudamos?
        </a>
        <button type="button" aria-label="Cerrar" onClick={() => setBurbuja(false)} className="rounded-full p-1 hover:bg-[#FBF2E0]/10">
          <X className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>

      <a
        href={`https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#FBF2E0] text-ink shadow-lg shadow-black/40 transition-transform hover:scale-105 lg:h-[60px] lg:w-[60px]"
      >
        <WhatsAppIcon className="h-7 w-7 lg:h-8 lg:w-8" />
      </a>
    </div>
  );
}
