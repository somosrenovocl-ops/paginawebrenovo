"use client";

// Calle y número con sugerencias de OpenStreetMap (las entrega la plataforma en /api/tienda/direcciones).
// Si el mapa no responde, se escribe a mano como siempre. Ver docs/integracion-con-la-plataforma.md
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { PLATAFORMA } from "@/lib/plataforma";

type Sugerencia = { texto: string; calle: string };

const puedeBuscar = (q: string, elegida: boolean) => !elegida && q.length >= 4 && /\d/.test(q);

export default function CampoDireccion({ comuna, className, inicial = "" }: { comuna: string; className: string; inicial?: string }) {
  const [valor, setValor] = useState(inicial);
  const [encontradas, setEncontradas] = useState<Sugerencia[]>([]);
  const [abierta, setAbierta] = useState(false);
  const [elegida, setElegida] = useState(inicial !== ""); // la que viene guardada no se vuelve a buscar
  const [buscada, setBuscada] = useState(""); // última búsqueda que respondió
  const [activa, setActiva] = useState(-1);
  const pedido = useRef(0);

  useEffect(() => {
    const q = valor.trim();
    if (!puedeBuscar(q, elegida)) return;
    const n = ++pedido.current;
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`${PLATAFORMA}/api/tienda/direcciones?q=${encodeURIComponent(q)}&comuna=${encodeURIComponent(comuna)}`);
        const datos: Sugerencia[] = r.ok ? await r.json() : [];
        if (n !== pedido.current) return;
        setEncontradas(datos);
        setActiva(-1);
        setAbierta(true);
        setBuscada(r.ok ? q : "");
      } catch {
        // sin sugerencias: se escribe a mano
      }
    }, 350);
    return () => clearTimeout(t);
  }, [valor, comuna, elegida]);

  const elegir = (s: Sugerencia) => {
    setValor(s.calle);
    setElegida(true);
    setAbierta(false);
  };

  const lista = puedeBuscar(valor.trim(), elegida) ? encontradas : [];
  const sinNumero = valor.trim().length >= 4 && !/\d/.test(valor);
  const noEncontrada = !elegida && buscada !== "" && buscada === valor.trim() && lista.length === 0;

  return (
    <div className="relative">
      <input
        required
        name="calle"
        autoComplete="address-line1"
        placeholder="Calle y número"
        value={valor}
        role="combobox"
        aria-expanded={abierta && lista.length > 0}
        aria-controls="sugerencias-direccion"
        aria-autocomplete="list"
        onChange={(e) => { setValor(e.target.value); setElegida(false); }}
        onBlur={() => setTimeout(() => setAbierta(false), 150)}
        onFocus={() => lista.length > 0 && setAbierta(true)}
        onKeyDown={(e) => {
          if (!abierta || lista.length === 0) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActiva((a) => (a + 1) % lista.length); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActiva((a) => (a <= 0 ? lista.length - 1 : a - 1)); }
          else if (e.key === "Enter" && activa >= 0) { e.preventDefault(); elegir(lista[activa]); }
          else if (e.key === "Escape") setAbierta(false);
        }}
        className={className}
      />
      {abierta && lista.length > 0 && (
        <ul id="sugerencias-direccion" role="listbox" className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-[#FBF2E0]/60 bg-ink">
          {lista.map((s, i) => (
            <li key={s.texto} role="option" aria-selected={i === activa}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => elegir(s)}
                className={cn("w-full px-4 py-3 text-left text-[16px] hover:bg-[#FBF2E0]/10", i === activa && "bg-[#FBF2E0]/10")}
              >
                {s.texto}
              </button>
            </li>
          ))}
        </ul>
      )}
      {sinNumero && <p className="mt-1.5 text-[14px] text-[#FBF2E0]/80">Agrega el número de la dirección.</p>}
      {noEncontrada && (
        <p className="mt-1.5 text-[14px] text-[#FBF2E0]/80">No la encontramos en el mapa, pero puede estar bien. Revísala antes de pagar, porque con ella hacemos el envío.</p>
      )}
    </div>
  );
}
