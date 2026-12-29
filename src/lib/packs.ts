// Arma packs automáticamente con los productos sueltos del carrito.
// La plataforma cobra por id (docs/integracion-con-la-plataforma.md), así que al pagar
// se envían los ids de los packs que salen de aquí. Los precios vienen de src/lib/precios.ts.

import { precioDe } from "./precios";

export const PACKS_AUTO = {
  "combo-local": { nombre: "Combo local", stand: 1, tarjeta: 0, mesa: 6 },
  "pack-stand-tarjeta": { nombre: "Stand + tarjeta", stand: 1, tarjeta: 1, mesa: 0 },
  "pack-3-tarjetas": { nombre: "Pack 3 tarjetas", stand: 0, tarjeta: 3, mesa: 0 },
  "pack-12-mesas": { nombre: "Pack 12 tarjetas de mesa", stand: 0, tarjeta: 0, mesa: 12 },
  "pack-6-mesas": { nombre: "Pack 6 tarjetas de mesa", stand: 0, tarjeta: 0, mesa: 6 },
} as const;
export type IdPackAuto = keyof typeof PACKS_AUTO;

interface Linea {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;
}

export interface PackAplicado {
  id: IdPackAuto;
  nombre: string;
  cantidad: number;
  /** Cuánto se ahorra en total con este pack (todas sus unidades) */
  ahorro: number;
}

const valorSuelto = (p: (typeof PACKS_AUTO)[IdPackAuto], lanzamiento: boolean) =>
  p.stand * precioDe("stand", lanzamiento) + p.tarjeta * precioDe("tarjeta", lanzamiento) + p.mesa * precioDe("mesa", lanzamiento);

/**
 * Busca la combinación de packs más barata para el cliente.
 * Devuelve los packs aplicados, las líneas a cobrar (packs + lo que sobra suelto + packs que ya venían)
 * y el total.
 */
export function aplicarPacks<T extends Linea>(items: T[], lanzamiento: boolean) {
  const suelto = { stand: precioDe("stand", lanzamiento), tarjeta: precioDe("tarjeta", lanzamiento), mesa: precioDe("mesa", lanzamiento) };
  const n = (id: string) => items.find((i) => i.id === id)?.cantidad ?? 0;
  const s = n("stand"), t = n("tarjeta"), m = n("mesa");

  let mejor = { costo: Infinity, cuenta: {} as Record<IdPackAuto, number>, resto: { stand: s, tarjeta: t, mesa: m } };
  // Combos con stand: se prueban todas las cantidades. El resto conviene siempre tomarlo al máximo.
  for (let cl = 0; cl <= Math.min(s, Math.floor(m / 6)); cl++) {
    for (let st = 0; st <= Math.min(s - cl, t); st++) {
      let tr = t - st;
      let mr = m - cl * 6;
      const t3 = Math.floor(tr / 3); tr -= t3 * 3;
      const m12 = Math.floor(mr / 12); mr -= m12 * 12;
      const m6 = Math.floor(mr / 6); mr -= m6 * 6;
      const sr = s - cl - st;
      const cuenta = { "combo-local": cl, "pack-stand-tarjeta": st, "pack-3-tarjetas": t3, "pack-12-mesas": m12, "pack-6-mesas": m6 };
      const costo =
        (Object.keys(cuenta) as IdPackAuto[]).reduce((c, id) => c + cuenta[id] * precioDe(id, lanzamiento), 0) +
        sr * suelto.stand + tr * suelto.tarjeta + mr * suelto.mesa;
      if (costo < mejor.costo) mejor = { costo, cuenta, resto: { stand: sr, tarjeta: tr, mesa: mr } };
    }
  }

  const packs: PackAplicado[] = (Object.keys(PACKS_AUTO) as IdPackAuto[])
    .filter((id) => mejor.cuenta[id] > 0)
    .map((id) => ({
      id,
      nombre: PACKS_AUTO[id].nombre,
      cantidad: mejor.cuenta[id],
      ahorro: mejor.cuenta[id] * (valorSuelto(PACKS_AUTO[id], lanzamiento) - precioDe(id, lanzamiento)),
    }));

  // Lo que se cobra: packs armados, sueltos que sobran y lo que ya venía (packs elegidos a mano)
  const lineas: Linea[] = [];
  const yaVenian = new Map(items.map((i) => [i.id, i]));
  for (const p of packs) {
    const previo = yaVenian.get(p.id);
    lineas.push({ id: p.id, nombre: p.nombre, precio: precioDe(p.id, lanzamiento), cantidad: p.cantidad + (previo?.cantidad ?? 0) });
  }
  for (const i of items) {
    if (i.id in mejor.resto) {
      const quedan = mejor.resto[i.id as keyof typeof mejor.resto];
      if (quedan > 0) lineas.push({ id: i.id, nombre: i.nombre, precio: i.precio, cantidad: quedan });
    } else if (!packs.some((p) => p.id === i.id)) {
      lineas.push({ id: i.id, nombre: i.nombre, precio: i.precio, cantidad: i.cantidad });
    }
  }

  const sinDescuento = items.reduce((c, i) => c + i.precio * i.cantidad, 0);
  const ahorro = packs.reduce((c, p) => c + p.ahorro, 0);
  return { packs, lineas, ahorro, sinDescuento, total: sinDescuento - ahorro };
}

/** Cuánto se ahorra con un pack frente a comprar sus productos sueltos. */
export function ahorroPack(id: string, lanzamiento: boolean): number {
  const p = PACKS_AUTO[id as IdPackAuto];
  return p ? valorSuelto(p, lanzamiento) - precioDe(id as IdPackAuto, lanzamiento) : 0;
}
