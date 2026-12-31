import Image from "next/image";
import { cn } from "@/lib/utils";

export type Foto = "stand" | "tarjeta" | "mesa";
export const IMG: Record<Foto, string> = {
  stand: "/img/producto-stand.webp",
  tarjeta: "/img/producto-tarjeta.webp",
  mesa: "/img/producto-mesa.webp",
};

/** Fotos de cada producto o pack, por el id que usa el carrito. */
export const FOTOS_POR_ID: Record<string, Foto[]> = {
  stand: ["stand"],
  tarjeta: ["tarjeta"],
  mesa: ["mesa"],
  "pack-stand-tarjeta": ["stand", "tarjeta"],
  "pack-3-tarjetas": ["tarjeta"],
  "pack-6-mesas": ["mesa"],
  "pack-12-mesas": ["mesa"],
  "combo-local": ["stand", "mesa"],
};

// Miniatura: una foto, o dos superpuestas cuando el pack combina productos
export function Miniatura({ fotos, className }: { fotos: Foto[]; className?: string }) {
  if (fotos.length === 1) {
    return (
      <Image src={IMG[fotos[0]]} alt="" width={716} height={724} sizes="40vw"
        className={cn("aspect-[4/3] rounded-xl object-cover", className)} />
    );
  }
  return (
    <div className={cn("flex aspect-[4/3] items-center overflow-hidden rounded-xl bg-[#FFFFFF]", className)}>
      {/* Mismo fondo marfil que las fotos: se ven como una sola imagen */}
      <Image src={IMG[fotos[0]]} alt="" width={1254} height={1254} sizes="20vw"
        className="h-full w-[42%] scale-[1.35] object-contain" />
      <Image src={IMG[fotos[1]]} alt="" width={1254} height={1254} sizes="20vw"
        className="h-full w-[58%] scale-[1.2] object-contain" />
    </div>
  );
}

