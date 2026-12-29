"use client";

// Precios de la web, en un solo lugar. Son los mismos que cobra la plataforma
// (CATALOGO en plataforma/src/tienda.ts): si cambia uno, hay que cambiar el otro.
// El cambio de lanzamiento a normal es automático, con la hora de Chile, igual que en la plataforma.

import { useSyncExternalStore } from "react";

export const PRECIOS = {
  stand: { lanzamiento: 19990, normal: 24990 },
  tarjeta: { lanzamiento: 9990, normal: 12990 },
  mesa: { lanzamiento: 8990, normal: 8990 },
  "pack-stand-tarjeta": { lanzamiento: 26990, normal: 32990 },
  "pack-3-tarjetas": { lanzamiento: 24990, normal: 29990 },
  "pack-6-mesas": { lanzamiento: 34990, normal: 39990 },
  "pack-12-mesas": { lanzamiento: 59990, normal: 69990 },
  "combo-local": { lanzamiento: 49990, normal: 54990 },
} as const;
export type IdPrecio = keyof typeof PRECIOS;

/** Último día con precio de lanzamiento (FIN_LANZAMIENTO en la plataforma). */
const FIN_LANZAMIENTO = "2026-12-31";

const diaChile = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

function enLanzamiento(): boolean {
  // Para revisar antes de tiempo en pruebas: ?precios=normales. En somosrenovo.cl no hace nada.
  if (location.hostname !== "somosrenovo.cl" && new URLSearchParams(location.search).get("precios") === "normales") return false;
  return diaChile() <= FIN_LANZAMIENTO;
}

// Si la página queda abierta al cambiar el día, los precios se actualizan solos
function suscribir(avisar: () => void) {
  const reloj = setInterval(avisar, 30_000);
  return () => clearInterval(reloj);
}

/** ¿Rige el precio de lanzamiento? El HTML parte con lo que valía al construir la web (next.config.ts). */
export function useLanzamiento(): boolean {
  return useSyncExternalStore(suscribir, enLanzamiento, () => process.env.LANZAMIENTO_AL_CONSTRUIR === "si");
}

export const precioDe = (id: IdPrecio, lanzamiento: boolean): number => PRECIOS[id][lanzamiento ? "lanzamiento" : "normal"];
