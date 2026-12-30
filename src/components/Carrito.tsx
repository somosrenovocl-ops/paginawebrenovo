"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingCart, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { FOTOS_POR_ID, Miniatura } from "./FotoProducto";
import { aplicarPacks } from "@/lib/packs";
import { precioDe, PRECIOS, useLanzamiento, type IdPrecio } from "@/lib/precios";
import { sePuedeComprar } from "@/lib/venta";

export interface ItemCarrito {
  id: string;
  nombre: string;
  /** Precio en pesos, sin puntos */
  precio: number;
  cantidad: number;
}

interface CarritoCtx {
  items: ItemCarrito[];
  total: number;
  agregar: (item: Omit<ItemCarrito, "cantidad">) => void;
  cambiar: (id: string, delta: number) => void;
  vaciar: () => void;
  /** Reemplaza todo el carrito (link del correo del día siguiente). */
  reemplazar: (items: ItemCarrito[]) => void;
  abierto: boolean;
  setAbierto: (v: boolean) => void;
}

const Ctx = createContext<CarritoCtx | null>(null);
const KEY = "renovo-carrito";
const KEY_ID = "renovo-carrito-id";

/** Identificador de este carrito en la plataforma (posibles clientes). Se crea la primera vez y se borra al pagar. */
export function idCarrito(nuevo?: string): string {
  try {
    if (nuevo) localStorage.setItem(KEY_ID, nuevo);
    let id = localStorage.getItem(KEY_ID);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(KEY_ID, id);
    }
    return id;
  } catch {
    return nuevo ?? "";
  }
}
export const ENVIO_GRATIS = 29990;

export const pesos = (n: number) => "$" + n.toLocaleString("es-CL");

export function CarritoProvider({ children }: { children: React.ReactNode }) {
  const [guardados, setItems] = useState<ItemCarrito[]>([]);
  const lanzamiento = useLanzamiento();
  // Un carrito guardado antes del cambio de precios se muestra siempre con el precio de hoy
  const items = useMemo(
    () => guardados.filter((i) => sePuedeComprar(i.id)).map((i) => (i.id in PRECIOS ? { ...i, precio: precioDe(i.id as IdPrecio, lanzamiento) } : i)),
    [guardados, lanzamiento],
  );
  const [abierto, setAbierto] = useState(false);

  // Se guarda en el navegador para no perderlo al cambiar de página
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (guardado) setItems(JSON.parse(guardado));
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CarritoCtx>(() => {
    const agregar: CarritoCtx["agregar"] = (item) =>
      setItems((prev) => {
        const hay = prev.find((i) => i.id === item.id);
        return hay
          ? prev.map((i) => (i.id === item.id ? { ...i, cantidad: i.cantidad + 1 } : i))
          : [...prev, { ...item, cantidad: 1 }];
      });
    const cambiar: CarritoCtx["cambiar"] = (id, delta) =>
      setItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, cantidad: i.cantidad + delta } : i)).filter((i) => i.cantidad > 0),
      );
    const vaciar = () => {
      setItems([]);
      try { localStorage.removeItem(KEY_ID); } catch {}
    };
    const reemplazar = (nuevos: ItemCarrito[]) => setItems(nuevos);
    return {
      items,
      total: items.reduce((s, i) => s + i.cantidad, 0),
      agregar,
      cambiar,
      vaciar,
      reemplazar,
      abierto,
      setAbierto,
    };
  }, [items, abierto]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <PanelCarrito />
    </Ctx.Provider>
  );
}

export function useCarrito() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  return c;
}

export function IconoCarrito({ className }: { className?: string }) {
  const { total, setAbierto } = useCarrito();
  return (
    <button
      type="button"
      onClick={() => setAbierto(true)}
      aria-label={total ? `Abrir carrito, ${total} productos` : "Abrir carrito"}
      className={cn("relative shrink-0 rounded-full p-1 hover:opacity-80", className)}
    >
      <ShoppingCart className="h-7 w-7" strokeWidth={2} />
      {total > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FBF2E0] px-1 text-[12px] font-bold text-ink">
          {total}
        </span>
      )}
    </button>
  );
}

// Camión con reloj: aún falta para el envío gratis
function CamionReloj({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M11.5 17H14V7a1 1 0 0 0-1-1h-1.2" />
      <path d="M3 12.5V16a1 1 0 0 0 1 1h1" />
      <path d="M14 9h3.6a1 1 0 0 1 .8.4l2.4 3.2a1 1 0 0 1 .2.6V16a1 1 0 0 1-1 1h-1" />
      <circle cx="7.5" cy="17.5" r="1.8" />
      <circle cx="16.5" cy="17.5" r="1.8" />
      <circle cx="6.5" cy="6.5" r="4.2" />
      <path d="M6.5 4.6v2l1.3 1" />
    </svg>
  );
}

// Camión en movimiento: envío gratis conseguido
function CamionRapido({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M2 8h4M1 11h5M3 14h3" />
      <path d="M9 17h5V6a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1" />
      <path d="M14 9h3.6a1 1 0 0 1 .8.4l2.4 3.2a1 1 0 0 1 .2.6V16a1 1 0 0 1-1 1h-1" />
      <circle cx="7.5" cy="17.5" r="1.8" />
      <circle cx="16.5" cy="17.5" r="1.8" />
    </svg>
  );
}

function PanelCarrito() {
  const { items, abierto, setAbierto, cambiar } = useCarrito();
  const router = useRouter();
  // Si los productos sueltos forman un pack, se aplica su precio solo (src/lib/packs.ts)
  const { packs, total: subtotal } = aplicarPacks(items, useLanzamiento());

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto, setAbierto]);

  return (
    <div
      className={cn("fixed inset-0 z-[60] transition-opacity", abierto ? "opacity-100" : "pointer-events-none opacity-0")}
      aria-hidden={!abierto}
    >
      <div className="absolute inset-0 bg-black/70" onClick={() => setAbierto(false)} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrito"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-[#FBF2E0]/30 bg-ink text-[#FBF2E0] transition-transform duration-300",
          abierto ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-[#FBF2E0]/20 px-6 py-5">
          <h2 className="font-display text-[26px] font-bold">Tu carrito</h2>
          <button type="button" aria-label="Cerrar carrito" onClick={() => setAbierto(false)} className="rounded-full p-1 hover:bg-[#FBF2E0]/10">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Barra de envío gratis */}
        <div className="border-b border-[#FBF2E0]/20 px-6 py-4" aria-live="polite">
          <p className="flex items-center gap-2.5 text-[15px] leading-snug">
            {subtotal >= ENVIO_GRATIS ? <CamionRapido className="h-6 w-6 shrink-0" /> : <CamionReloj className="h-6 w-6 shrink-0" />}
            {subtotal >= ENVIO_GRATIS ? (
              <strong className="font-bold">¡Conseguiste el envío gratis!</strong>
            ) : (
              <span>
                Te faltan <strong className="font-bold">{pesos(ENVIO_GRATIS - subtotal)}</strong> para el envío gratis.
              </span>
            )}
          </p>
          <div
            className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-[#FBF2E0]/15"
            role="progressbar"
            aria-label="Avance hacia el envío gratis"
            aria-valuemin={0}
            aria-valuemax={ENVIO_GRATIS}
            aria-valuenow={Math.min(subtotal, ENVIO_GRATIS)}
          >
            <div
              className="h-full rounded-full bg-[#FBF2E0] transition-[width] duration-500"
              style={{ width: `${Math.min(100, (subtotal / ENVIO_GRATIS) * 100)}%` }}
            />
          </div>
        </div>

        {items.length === 0 ? (
          <p className="flex-1 px-6 py-10 text-center text-[17px] text-[#FBF2E0]/80">Tu carrito está vacío.</p>
        ) : (
          <ul className="flex-1 divide-y divide-[#FBF2E0]/15 overflow-y-auto px-6">
            {items.map((i) => (
              <li key={i.id} className="flex items-center gap-4 py-4">
                {FOTOS_POR_ID[i.id] && <Miniatura fotos={FOTOS_POR_ID[i.id]} className="w-20 shrink-0 bg-[#FBF2E0] object-contain" />}
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[18px] font-bold leading-tight">{i.nombre}</p>
                  <p className="text-[15px] text-[#FBF2E0]/80">{pesos(i.precio)}</p>
                </div>
                <div className="flex items-center rounded-full border border-[#FBF2E0]/50">
                  <button type="button" aria-label={`Quitar un ${i.nombre}`} onClick={() => cambiar(i.id, -1)} className="p-2 hover:opacity-70">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center font-semibold">{i.cantidad}</span>
                  <button type="button" aria-label={`Agregar un ${i.nombre}`} onClick={() => cambiar(i.id, 1)} className="p-2 hover:opacity-70">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
            {packs.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 py-3 text-[15px]">
                <span>
                  <strong className="font-bold">Precio de pack aplicado:</strong> {p.cantidad > 1 && `${p.cantidad} × `}{p.nombre}
                </span>
                <span className="shrink-0 font-semibold">−{pesos(p.ahorro)}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="border-t border-[#FBF2E0]/20 px-6 py-5">
          <div className="flex items-baseline justify-between">
            <span className="text-[17px]">Subtotal</span>
            <span className="font-display text-[28px] font-extrabold">{pesos(subtotal)}</span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              setAbierto(false);
              router.push("/checkout");
            }}
            className="mt-4 w-full rounded-2xl bg-[#FBF2E0] py-3.5 text-[18px] font-bold text-ink transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            Continuar al pago
          </button>
        </div>
      </aside>
    </div>
  );
}
