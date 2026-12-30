"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { REGIONES } from "@/lib/chile";
import { aplicarPacks } from "@/lib/packs";
import { useLanzamiento } from "@/lib/precios";
import { VENTAS_ABIERTAS } from "@/lib/venta";
import { ENVIO_GRATIS, idCarrito, pesos, useCarrito, type ItemCarrito } from "./Carrito";
import { PLATAFORMA } from "@/lib/plataforma";
import CampoDireccion from "./CampoDireccion";

// Aviso legal: la ley pide que no sea más chico que el precio de al lado (docs/textos-legales/LEEME.md)
const RETRACTO = (
  <>
    Tienes 10 días de derecho a retracto si el producto no se ha activado.{" "}
    <Link href="/cambios-y-devoluciones" className="underline underline-offset-2">Condiciones</Link>
    {" y "}
    <Link href="/terminos-de-venta" className="underline underline-offset-2">términos de venta</Link>.
  </>
);

const campo =
  "w-full rounded-xl border border-[#FBF2E0]/60 bg-transparent px-4 py-3 text-[16px] text-[#FBF2E0] outline-none transition-colors placeholder:text-[#FBF2E0]/70 focus:border-[#FBF2E0] focus:ring-2 focus:ring-[#FBF2E0]/20";

function Select({ value, onChange, placeholder, opciones, disabled }: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  opciones: string[];
  disabled?: boolean;
}) {
  return (
    <span className="relative block">
      <select
        required
        aria-label={placeholder}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={cn(campo, "appearance-none pr-10 disabled:opacity-50 [&>option]:bg-ink", !value && "text-[#FBF2E0]/70")}
      >
        <option value="" disabled>{placeholder}</option>
        {opciones.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2" aria-hidden />
    </span>
  );
}

type Prellenado = { nombre: string; correo: string; telefono: string; calle: string; depto: string };
const VACIO: Prellenado = { nombre: "", correo: "", telefono: "", calle: "", depto: "" };
const PATRON_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export default function Checkout() {
  const { items, setAbierto, reemplazar } = useCarrito();
  const formulario = useRef<HTMLFormElement>(null);
  const ultimoGuardado = useRef("");
  const restaurado = useRef(false);
  const [restaurando, setRestaurando] = useState(false);
  const [prellenado, setPrellenado] = useState<Prellenado>(VACIO);
  const [version, setVersion] = useState(0); // vuelve a dibujar los campos con lo prellenado
  const [region, setRegion] = useState("");
  const [comuna, setComuna] = useState("");
  const [factura, setFactura] = useState(false);
  const [verPedido, setVerPedido] = useState(false);
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);

  // Los productos sueltos que forman un pack se cobran como pack (src/lib/packs.ts)
  const cobro = aplicarPacks(items, useLanzamiento());
  const subtotal = cobro.total;
  const unidades = items.reduce((s, i) => s + i.cantidad, 0);
  const envioGratis = subtotal >= ENVIO_GRATIS;
  const comunas = REGIONES.find((r) => r.nombre === region)?.comunas ?? [];

  // Link del correo del día siguiente (/checkout?carrito=…): arma de nuevo el carrito y los datos. Ver docs/integracion-con-la-plataforma.md
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("carrito")?.toLowerCase() ?? "";
    if (!PATRON_ID.test(id) || restaurado.current) return;
    restaurado.current = true;
    setRestaurando(true);
    fetch(`${PLATAFORMA}/api/carrito/${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        idCarrito(id);
        reemplazar((d.items as ItemCarrito[]).map((i) => ({ id: i.id, nombre: i.nombre, precio: i.precio, cantidad: i.cantidad })));
        const e = d.entrega ?? {};
        if (e.region) setRegion(e.region);
        if (e.comuna) setComuna(e.comuna);
        setPrellenado({ nombre: d.cliente?.nombre ?? "", correo: d.cliente?.correo ?? "", telefono: d.cliente?.telefono ?? "", calle: e.calle ?? "", depto: e.depto ?? "" });
        setVersion((v) => v + 1);
      })
      .catch(() => {})
      .finally(() => setRestaurando(false));
  }, [reemplazar]);

  // Apenas hay un correo o un WhatsApp, el carrito queda guardado en la plataforma (posibles clientes)
  const guardar = () => {
    if (!formulario.current || items.length === 0) return;
    const f = new FormData(formulario.current);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const correoOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("correo"));
    const telefonoOk = v("telefono").replace(/\D/g, "").length >= 8;
    if (!correoOk && !telefonoOk) return;
    const cuerpo = JSON.stringify({
      id: idCarrito(),
      items: items.map((i) => ({ id: i.id, cantidad: i.cantidad })),
      cliente: { nombre: v("nombre"), correo: v("correo"), telefono: v("telefono") },
      entrega: { region, comuna, calle: v("calle"), depto: v("depto") },
    });
    if (cuerpo === ultimoGuardado.current) return;
    ultimoGuardado.current = cuerpo;
    fetch(`${PLATAFORMA}/api/carrito`, { method: "POST", headers: { "Content-Type": "application/json" }, body: cuerpo, keepalive: true }).catch(() => {});
  };

  if (items.length === 0 && restaurando) {
    return <p className="mx-auto max-w-xl px-5 py-20 text-center text-[17px]">Cargando tu carrito…</p>;
  }

  if (!VENTAS_ABIERTAS) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <h1 className="font-display text-[34px] font-extrabold">Muy pronto a la venta</h1>
        <p className="mt-2 text-[17px] text-[#FBF2E0]/80">Estamos afinando los últimos detalles. Déjanos tus datos y te avisamos.</p>
        <Link href="/contacto" className="mt-6 inline-block rounded-xl bg-[#FBF2E0] px-8 py-3 text-[17px] font-bold text-ink">
          Avísame cuando esté
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <h1 className="font-display text-[34px] font-extrabold">Tu carrito está vacío</h1>
        <p className="mt-2 text-[17px] text-[#FBF2E0]/80">Agrega un producto para finalizar tu compra.</p>
        <Link href="/productos" className="mt-6 inline-block rounded-xl bg-[#FBF2E0] px-8 py-3 text-[17px] font-bold text-ink">
          Ver productos
        </Link>
      </div>
    );
  }

  // El pedido lo crea la plataforma (calcula los precios) y devuelve el link de Mercado Pago.
  // Ver docs/integracion-con-la-plataforma.md
  const pagar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviando) return;
    if (!region || !comuna) {
      setAviso("Elige tu región y comuna.");
      return;
    }
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (!/\d/.test(v("calle"))) {
      setAviso("Agrega el número de tu dirección.");
      return;
    }
    setAviso("");
    setEnviando(true);
    try {
      const r = await fetch(`${PLATAFORMA}/api/pedido`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carrito: idCarrito(),
          items: cobro.lineas.map((i) => ({ id: i.id, cantidad: i.cantidad })),
          cliente: { nombre: v("nombre"), correo: v("correo"), telefono: v("telefono") },
          entrega: { region, comuna, calle: v("calle"), depto: v("depto") },
          factura: factura ? { rut: v("rut"), razon: v("razon"), giro: v("giro") } : null,
        }),
      });
      const datos = await r.json().catch(() => ({}));
      if (r.ok && datos.url) {
        window.location.assign(datos.url);
        return;
      }
      setAviso(datos.error ?? "No pudimos abrir Mercado Pago. Intenta de nuevo en un momento.");
    } catch {
      setAviso("No pudimos conectarnos. Revisa tu internet e intenta de nuevo.");
    }
    setEnviando(false);
  };

  const lineas = (
    <ul className="space-y-3 text-[17px] lg:text-[19px]">
      {cobro.lineas.map((i) => (
        <li key={i.id} className="flex justify-between gap-4">
          <span>{i.cantidad} × {i.nombre}</span>
          <span className="shrink-0">{pesos(i.precio * i.cantidad)}</span>
        </li>
      ))}
      {cobro.ahorro > 0 && (
        <li className="text-[15px] text-[#FBF2E0]/80 lg:text-[17px]">Ahorras {pesos(cobro.ahorro)} con precio de pack.</li>
      )}
    </ul>
  );

  const totales = (
    <div className="space-y-2 text-[17px] lg:text-[19px]">
      <div className="flex justify-between"><span>Subtotal</span><span>{pesos(subtotal)}</span></div>
      <div className="flex justify-between">
        <span>Envío</span>
        <span className="text-right">{envioGratis ? "Gratis" : "Por pagar al recibir"}</span>
      </div>
    </div>
  );

  return (
    <form ref={formulario} onSubmit={pagar} onBlur={guardar} className="mx-auto max-w-[1180px] px-5 pb-40 pt-2 lg:px-10 lg:pb-20 lg:pt-6">
      <Link
        href="/productos"
        onClick={() => setAbierto(true)}
        className="inline-flex items-center gap-2 text-[16px] underline underline-offset-4 hover:opacity-80 lg:text-[19px]"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden /> Volver al carrito
      </Link>
      <h1 className="mt-2 font-display text-[34px] font-extrabold leading-tight lg:mt-4 lg:text-[52px]">Finaliza tu compra</h1>

      {/* Celular: pedido desplegable */}
      <div className="mt-4 rounded-xl border border-[#FBF2E0]/60 lg:hidden">
        <button
          type="button"
          aria-expanded={verPedido}
          onClick={() => setVerPedido(!verPedido)}
          className="flex w-full items-center justify-between px-4 py-3 text-[17px] font-semibold"
        >
          Ver pedido ({unidades} {unidades === 1 ? "producto" : "productos"})
          <ChevronDown className={cn("h-5 w-5 transition-transform", verPedido && "rotate-180")} aria-hidden />
        </button>
        {verPedido && (
          <div className="space-y-4 border-t border-[#FBF2E0]/20 px-4 py-4">
            {lineas}
            <div className="border-t border-[#FBF2E0]/20 pt-3">{totales}</div>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-14">
        <div className="space-y-8">
          <fieldset className="space-y-3">
            <legend className="mb-3 font-display text-[22px] font-bold lg:text-[26px]">Contacto</legend>
            <input key={`nombre-${version}`} required name="nombre" autoComplete="name" placeholder="Nombre y apellido" defaultValue={prellenado.nombre} className={campo} />
            <input key={`correo-${version}`} required name="correo" type="email" autoComplete="email" placeholder="Correo electrónico" defaultValue={prellenado.correo} className={campo} />
            <input key={`telefono-${version}`} required name="telefono" type="tel" autoComplete="tel" placeholder="Teléfono" defaultValue={prellenado.telefono} className={campo} />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="mb-3 font-display text-[22px] font-bold lg:text-[26px]">Dirección de envío</legend>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              <Select value={region} onChange={(v) => { setRegion(v); setComuna(""); }} placeholder="Región" opciones={REGIONES.map((r) => r.nombre)} />
              <Select value={comuna} onChange={setComuna} placeholder="Comuna" opciones={comunas} disabled={!region} />
            </div>
            <CampoDireccion key={`calle-${version}`} inicial={prellenado.calle} comuna={comuna} className={campo} />
            <input key={`depto-${version}`} defaultValue={prellenado.depto} name="depto" autoComplete="address-line2" placeholder="Depto. u oficina (opcional)" className={campo} />
          </fieldset>

          <div className="space-y-3">
            <label className="flex w-fit cursor-pointer items-center gap-3 text-[17px] lg:text-[19px]">
              <input
                type="checkbox"
                checked={factura}
                onChange={(e) => setFactura(e.target.checked)}
                className="h-6 w-6 appearance-none rounded-md border-2 border-[#FBF2E0]/70 bg-transparent checked:border-[#FBF2E0] checked:bg-[#FBF2E0] checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23101010%22 stroke-width=%223%22><path d=%22M5 12l5 5L20 7%22/></svg>')] bg-center bg-no-repeat"
              />
              Necesito factura (si no, te enviamos boleta)
            </label>
            {factura && (
              <div className="space-y-3">
                <input required name="rut" placeholder="RUT de la empresa" className={campo} />
                <input required name="razon" placeholder="Razón social" className={campo} />
                <input required name="giro" placeholder="Giro" className={campo} />
              </div>
            )}
          </div>

          {aviso && <p aria-live="polite" className="rounded-xl border border-[#FBF2E0]/40 px-4 py-3 text-[16px]">{aviso}</p>}
        </div>

        {/* Computador: resumen del pedido */}
        <aside className="hidden rounded-2xl border border-[#FBF2E0]/60 p-8 lg:sticky lg:top-28 lg:block">
          <h2 className="font-display text-[28px] font-bold">Resumen del pedido</h2>
          <div className="mt-5">{lineas}</div>
          <div className="mt-5 border-t border-[#FBF2E0]/30 pt-5">{totales}</div>
          <div className="mt-5 flex items-baseline justify-between border-t border-[#FBF2E0]/30 pt-5">
            <span className="font-display text-[26px] font-bold">Total</span>
            <span className="font-display text-[30px] font-extrabold">{pesos(subtotal)}</span>
          </div>
          <p className="mt-6 text-[17px] leading-snug text-[#FBF2E0]">{RETRACTO}</p>
          <button type="submit" disabled={enviando} className="mt-4 w-full rounded-2xl bg-[#FBF2E0] py-4 text-[22px] font-bold text-ink transition-opacity hover:opacity-90 disabled:opacity-60">
            {enviando ? "Abriendo Mercado Pago…" : "Ir a pagar"}
          </button>
        </aside>
      </div>

      {/* Celular: barra fija abajo */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#FBF2E0]/25 bg-ink px-5 pb-5 pt-3 lg:hidden">
        <div className="flex justify-between text-[17px] font-semibold">
          <span>{envioGratis ? "Envío gratis" : "Envío por pagar"}</span>
          <span>Total {pesos(subtotal)}</span>
        </div>
        <p className="mt-1.5 text-[17px] leading-snug text-[#FBF2E0]">{RETRACTO}</p>
        <button type="submit" disabled={enviando} className="mt-2 w-full rounded-2xl bg-[#FBF2E0] py-3.5 text-[20px] font-bold text-ink disabled:opacity-60">
          {enviando ? "Abriendo Mercado Pago…" : "Ir a pagar"}
        </button>
      </div>
    </form>
  );
}
