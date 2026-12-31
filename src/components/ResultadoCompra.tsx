"use client";

// Pantallas de vuelta de Mercado Pago (/compra/exito, /compra/pendiente y /compra/error).
// Versión simple hecha por Claude para poder publicar: Valentina puede rediseñarlas a su gusto.
// Lo que manda es el estado que responde la plataforma, no la página a la que volvió el cliente.
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { pesos, useCarrito } from "./Carrito";
import { PLATAFORMA } from "@/lib/plataforma";

type Estado = "cargando" | "pagado" | "pendiente" | "rechazado" | "desconocido";
interface Pedido { pedido: string; estado: Exclude<Estado, "cargando" | "desconocido">; total: number; envio: string }

export default function ResultadoCompra({ inicial }: { inicial: "pagado" | "pendiente" | "rechazado" }) {
  const codigo = (useSearchParams().get("pedido") ?? "").toUpperCase();
  const { vaciar } = useCarrito();
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [estado, setEstado] = useState<Estado>(codigo ? "cargando" : "desconocido");

  useEffect(() => {
    if (!codigo) return;
    let vueltas = 0;
    let parar = false;
    const consultar = async () => {
      try {
        const r = await fetch(`${PLATAFORMA}/api/pedido/${encodeURIComponent(codigo)}`);
        if (!r.ok) { setEstado("desconocido"); return; }
        const d: Pedido = await r.json();
        setPedido(d);
        setEstado(d.estado);
        // a veces Mercado Pago vuelve antes de confirmar: se reintenta durante un minuto
        if (d.estado === "pendiente" && ++vueltas < 12 && !parar) setTimeout(consultar, 5000);
      } catch {
        setEstado(inicial);
      }
    };
    consultar();
    return () => { parar = true; };
  }, [codigo, inicial]);

  useEffect(() => {
    if (estado === "pagado") vaciar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado]);

  const textos: Record<Estado, { titulo: string; texto: string }> = {
    cargando: { titulo: "Revisando tu pago…", texto: "Esto toma unos segundos." },
    pagado: {
      titulo: "¡Gracias por tu compra!",
      texto: "Te enviamos el detalle a tu correo. Si pagaste antes de las 18:00, tu pedido sale hoy; si no, mañana. Cuando llegue, acerca tu celular y sigue los pasos para dejar tu página lista. Si necesitas ayuda, escríbenos por WhatsApp.",
    },
    pendiente: {
      titulo: "Tu pago está en revisión",
      texto: "Tu pedido queda reservado. Te avisamos por correo apenas Mercado Pago lo confirme.",
    },
    rechazado: {
      titulo: "El pago no se completó",
      texto: "No se cobró nada. Tu carrito sigue guardado para que lo intentes de nuevo.",
    },
    desconocido: {
      titulo: "No encontramos tu pedido",
      texto: "Si pagaste, revisa tu correo o escríbenos a hola@somosrenovo.cl y lo vemos.",
    },
  };
  const t = textos[estado];

  return (
    <div className="mx-auto max-w-xl px-5 py-20 text-center">
      <h1 className="font-display text-[34px] font-extrabold leading-tight lg:text-[44px]">{t.titulo}</h1>
      {pedido && <p className="mt-3 text-[17px] text-[#FFFFFF]/80">Pedido {pedido.pedido} · {pesos(pedido.total)}</p>}
      <p className="mt-4 text-[17px] leading-relaxed text-[#FFFFFF]/90">{t.texto}</p>
      <Link
        href={estado === "rechazado" ? "/checkout" : "/"}
        className="mt-8 inline-block rounded-xl bg-[#FFFFFF] px-8 py-3 text-[17px] font-bold text-ink"
      >
        {estado === "rechazado" ? "Intentar de nuevo" : "Volver al inicio"}
      </Link>
    </div>
  );
}
