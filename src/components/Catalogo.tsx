"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, X } from "lucide-react";
import { pesos, useCarrito } from "./Carrito";
import { ahorroPack, type IdPackAuto } from "@/lib/packs";
import { precioDe, useLanzamiento, type IdPrecio } from "@/lib/precios";
import { sePuedeComprar, VENTAS_ABIERTAS } from "@/lib/venta";
import { IMG, Miniatura, type Foto } from "./FotoProducto";
import { cn } from "@/lib/utils";

interface Ficha {
  uso: string;
  medidas: string;
  material: string;
  chip: string;
  otros: string;
  peso: string;
  compatibilidad: string;
}

const COMPATIBLE =
  "Funciona con un toque en iPhone XS o más nuevo y en Android con NFC; cualquier celular puede escanear el QR. No necesita app ni batería.";

const PRODUCTOS: {
  id: Foto;
  nombre: string;
  uso: string;
  ficha: Ficha;
}[] = [
  {
    id: "stand",
    nombre: "Stand",
    uso: "Para el mesón o la caja.",
    ficha: { uso: "Se apoya sola en el mesón o junto a la caja.", medidas: "Placa de 105 × 148 mm (tamaño A6) y base de 60 mm de fondo. Esquinas superiores redondeadas.", material: "Acrílico negro esmerilado (mate), una sola pieza doblada en L. Impresión UV blanca y gris al frente.", chip: "NFC NXP NTAG213 original", otros: "Código QR único por unidad (25 mm).", peso: "68 g", compatibilidad: COMPATIBLE },
  },
  {
    id: "tarjeta",
    nombre: "Tarjeta",
    uso: "Para llevar contigo y compartir tu negocio.",
    ficha: { uso: "Cabe en la billetera: la acercas al celular de tu cliente.", medidas: "85,6 × 54 mm (tamaño de tarjeta bancaria).", material: "PVC negro mate con laminado mate. Impresión UV blanca y gris, frente y dorso.", chip: "NFC NXP NTAG213 original", otros: "Código QR único por unidad (18 mm).", peso: "6 g", compatibilidad: COMPATIBLE },
  },
  {
    id: "mesa",
    nombre: "Tarjeta de mesa",
    uso: "Adhesiva, para abrir la carta desde la mesa.",
    ficha: { uso: "Se pega en la mesa y abre la carta.", medidas: "85,6 × 54 mm.", material: "PVC negro mate con laminado mate, adhesivo 3M 9080A y capa anti-metal. Impresión UV blanca y gris, una cara.", chip: "NFC NXP NTAG213 original", otros: "Código QR único por unidad (18 mm).", peso: "11 g", compatibilidad: COMPATIBLE },
  },
];

const PACKS: {
  /** id que entiende la plataforma (docs/integracion-con-la-plataforma.md) */
  id: IdPackAuto;
  nombre: string;
  detalle?: string;
  fotos: Foto[];
  recomendado?: boolean;
}[] = [
  { id: "pack-stand-tarjeta", nombre: "Stand + tarjeta", fotos: ["stand", "tarjeta"], recomendado: true },
  { id: "pack-3-tarjetas", nombre: "Pack 3 tarjetas", fotos: ["tarjeta"] },
  { id: "pack-6-mesas", nombre: "Pack 6 tarjetas de mesa", fotos: ["mesa"] },
  { id: "pack-12-mesas", nombre: "Pack 12 tarjetas de mesa", fotos: ["mesa"] },
  { id: "combo-local", nombre: "Combo local", detalle: "1 stand + 6 tarjetas de mesa", fotos: ["stand", "mesa"] },
];

export function BotonCarrito({ id, nombre, className }: { id: IdPrecio; nombre: string; className?: string }) {
  const { agregar, cambiar, items, setAbierto } = useCarrito();
  const lanzamiento = useLanzamiento();
  const cantidad = items.find((i) => i.id === id)?.cantidad ?? 0;
  const sumar = () => agregar({ id, nombre, precio: precioDe(id, lanzamiento) });

  if (!sePuedeComprar(id)) {
    return (
      <Link
        href="/contacto"
        aria-label={`Avísame cuando esté disponible: ${nombre}`}
        className={cn("flex items-center justify-center whitespace-nowrap rounded-2xl border border-[#FBF2E0]/80 font-bold text-[#FBF2E0] transition-colors hover:bg-[#FBF2E0]/10", className)}
      >
        Avísame cuando esté
      </Link>
    );
  }

  // Ya está en el carrito: elegir cantidad (− n +) y botón para ver el carrito.
  // Con − hasta 0 sale del carrito y vuelve "Agregar al carrito".
  if (cantidad > 0) {
    const paso = "grid h-full w-[2.2em] place-items-center transition-opacity hover:opacity-70";
    return (
      <div className={cn("flex items-stretch gap-2 rounded-2xl p-0 font-bold", className)}>
        <div role="group" aria-label={`Cantidad de ${nombre}`} className="flex shrink-0 items-center rounded-[inherit] border border-[#FBF2E0]/80 text-[#FBF2E0]">
          <button type="button" onClick={() => cambiar(id, -1)} aria-label={`Quitar una unidad de ${nombre}`} className={paso}>
            <Minus className="h-[1em] w-[1em]" strokeWidth={2.6} aria-hidden />
          </button>
          <span aria-live="polite" className="min-w-[1.4em] text-center tabular-nums">{cantidad}</span>
          <button type="button" onClick={sumar} aria-label={`Agregar una unidad de ${nombre}`} className={paso}>
            <Plus className="h-[1em] w-[1em]" strokeWidth={2.6} aria-hidden />
          </button>
        </div>
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[inherit] bg-[#FBF2E0] px-3 py-[0.6em] text-ink transition-opacity hover:opacity-90"
        >
          <ShoppingCart className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={2.2} aria-hidden />
          Ver carrito
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={sumar}
      className={cn(
        "flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#FBF2E0] font-bold text-ink transition-opacity hover:opacity-90",
        className,
      )}
    >
      <ShoppingCart className="h-5 w-5 shrink-0 lg:h-6 lg:w-6" strokeWidth={2.2} aria-hidden />
      Agregar al carrito
    </button>
  );
}

export default function Catalogo() {
  const [tab, setTab] = useState<"productos" | "packs">("productos");
  const [ficha, setFicha] = useState<(typeof PRODUCTOS)[number] | null>(null);

  const lanzamiento = useLanzamiento();

  // Cierra la ficha con Escape
  useEffect(() => {
    if (!ficha) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFicha(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ficha]);

  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-14 pt-6 text-[#FBF2E0] lg:px-10 lg:pt-8">
      <h1 className="font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.02em] lg:text-[60px]">
        Productos y packs
      </h1>
      <p className="mt-1 text-[17px] text-[#FBF2E0]/90 lg:text-[24px]">
        Tu compra incluye tu página, sin mensualidad.
      </p>

      <div className="mt-5 flex flex-col gap-3 border-[#FBF2E0]/60 lg:flex-row lg:items-center lg:justify-between lg:border-b lg:pb-3">
        <div role="tablist" className="flex gap-2.5">
          {(["productos", "packs"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "w-[44%] rounded-xl border py-2.5 text-[18px] font-semibold capitalize transition-colors sm:w-48 lg:text-[20px]",
                tab === t ? "border-[#FBF2E0] bg-[#FBF2E0] text-ink" : "border-[#FBF2E0]/60 text-[#FBF2E0] hover:bg-[#FBF2E0]/10",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        {!VENTAS_ABIERTAS && <p className="text-[15px] text-[#FBF2E0]/90 lg:text-[17px]">Muy pronto a la venta</p>}
        {VENTAS_ABIERTAS && lanzamiento && <p className="text-[15px] text-[#FBF2E0]/90 lg:text-[17px]">Precios de lanzamiento hasta el 31 de diciembre</p>}
      </div>

      {tab === "productos" ? (
        <ul className="mt-6 grid gap-4 md:grid-cols-3 lg:gap-6">
          {PRODUCTOS.map((p) => (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-[#FBF2E0]/50 text-center transition-all duration-300 md:hover:border-[#FBF2E0] md:hover:ring-2 md:hover:ring-[#FBF2E0]">
              <Image src={IMG[p.id]} alt={p.nombre} width={716} height={724} sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[3/2] w-full bg-[#FBF2E0] object-contain" />
              <div className="flex flex-1 flex-col items-center px-5 pb-5 pt-4">
                <h2 className="font-display text-[26px] font-bold lg:text-[30px]">{p.nombre}</h2>
                <p className="mt-1 text-[15px] leading-snug text-[#FBF2E0]/90 md:min-h-[2.75em] lg:text-[17px]">{p.uso}</p>
                <p className="mt-3 font-display text-[44px] font-extrabold leading-none lg:text-[54px]">{pesos(precioDe(p.id, lanzamiento))}</p>
                <p className="mb-4 mt-2 min-h-[1.4em] whitespace-nowrap text-[15px] text-[#FBF2E0]/85 lg:text-[17px]">
                  {VENTAS_ABIERTAS && lanzamiento && precioDe(p.id, false) !== precioDe(p.id, true) && `Desde el 1 de enero, ${pesos(precioDe(p.id, false))}`}
                </p>
                <BotonCarrito id={p.id} nombre={p.nombre} className="mt-auto w-full max-w-[22rem] py-3 text-[18px] lg:text-[22px]" />
                <button type="button" onClick={() => setFicha(p)} className="mt-3 text-[16px] underline underline-offset-4 hover:opacity-70 lg:text-[18px]">
                  Ver ficha
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-6 grid gap-3 lg:grid-cols-2 lg:gap-5">
          {PACKS.map((p) => (
            <li key={p.nombre} className="flex items-center gap-3 rounded-2xl border border-[#FBF2E0]/50 p-3 transition-all duration-300 sm:gap-5 md:hover:border-[#FBF2E0] md:hover:ring-2 md:hover:ring-[#FBF2E0]">
              <Miniatura fotos={p.fotos} className="w-[34%] shrink-0 sm:w-[38%]" />
              <div className="min-w-0 flex-1">
                <h2 className="whitespace-nowrap font-display text-[17px] font-bold leading-tight sm:text-[22px]">{p.nombre}</h2>
                {p.detalle && <p className="whitespace-nowrap text-[13px] text-[#FBF2E0]/90 sm:text-[15px]">{p.detalle}</p>}
                {p.recomendado && (
                  <span className="mt-1 inline-block rounded-lg bg-[#FBF2E0] px-2.5 py-0.5 text-[12px] font-bold text-ink sm:text-[13px]">
                    Recomendado
                  </span>
                )}
                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <p className="font-display text-[28px] font-extrabold leading-none sm:text-[34px]">{pesos(precioDe(p.id, lanzamiento))}</p>
                  {ahorroPack(p.id, lanzamiento) > 0 && (
                    <span className="whitespace-nowrap rounded-lg border border-[#FBF2E0]/80 px-2 py-0.5 text-[12px] font-bold sm:text-[14px]">
                      Ahorras {pesos(ahorroPack(p.id, lanzamiento))}
                    </span>
                  )}
                </div>
                {VENTAS_ABIERTAS && lanzamiento && <p className="mt-1 whitespace-nowrap text-[12px] text-[#FBF2E0]/85 sm:text-[14px]">Desde el 1 de enero, {pesos(precioDe(p.id, false))}</p>}
                <BotonCarrito id={p.id} nombre={p.nombre} className="mt-2.5 w-full max-w-[15rem] py-2 text-[14px] sm:text-[16px]" />
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-8 text-center text-[16px] text-[#FBF2E0]/90 lg:text-[19px]">Boleta o factura, como prefieras: la pides al comprar.</p>

      {/* Ficha: panel que se cierra y deja al cliente donde estaba */}
      {ficha && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center" onClick={() => setFicha(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Ficha de ${ficha.nombre}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[#FBF2E0]/40 bg-ink p-6 sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-[28px] font-bold">{ficha.nombre}</h2>
              <button type="button" aria-label="Cerrar" onClick={() => setFicha(null)} className="rounded-full p-1 hover:bg-[#FBF2E0]/10">
                <X className="h-6 w-6" />
              </button>
            </div>
            <dl className="mt-4 divide-y divide-[#FBF2E0]/20 text-[16px]">
              {([
                ["Uso", ficha.ficha.uso],
                ["Medidas", ficha.ficha.medidas],
                ["Material", ficha.ficha.material],
                ["Chip", ficha.ficha.chip],
                ["Además", ficha.ficha.otros],
                ["Peso", ficha.ficha.peso],
                ["Compatibilidad", ficha.ficha.compatibilidad],
              ] as const).map(([k, v]) => (
                <div key={k} className="py-3">
                  <dt className="text-[13px] font-semibold uppercase tracking-wider text-[#FBF2E0]/60">{k}</dt>
                  <dd className="mt-1 leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <BotonCarrito id={ficha.id} nombre={ficha.nombre} className="mt-4 w-full py-3 text-[18px]" />
          </div>
        </div>
      )}
    </div>
  );
}
