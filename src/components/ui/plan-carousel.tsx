"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Carrusel giratorio: la tarjeta activa al frente y las otras
 * asomándose atrás a cada lado. Se desliza con el dedo y gira en ciclo.
 */
export function PlanCarousel({
  children,
  initial = 0,
  className,
}: {
  children: React.ReactNode[];
  initial?: number;
  className?: string;
}) {
  const n = children.length;
  const [active, setActive] = React.useState(initial);
  const startX = React.useRef<number | null>(null);

  const go = (dir: 1 | -1) => setActive((a) => (a + dir + n) % n);

  return (
    <div className={cn("select-none", className)}>
      <div
        className="grid touch-pan-y overflow-hidden px-[11%] py-6"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      >
        {children.map((child, i) => {
          // posición relativa: 0 = frente, 1 = derecha, -1 = izquierda
          let pos = (i - active + n) % n;
          if (pos > n / 2) pos -= n;
          const front = pos === 0;
          return (
            <div
              key={i}
              onClick={() => !front && go(pos > 0 ? 1 : -1)}
              aria-hidden={!front}
              className={cn(
                "col-start-1 row-start-1 h-full transition-all duration-500 ease-out",
                front ? "z-20" : "z-10 cursor-pointer",
              )}
              style={{
                transform: front
                  ? "translateX(0) scale(1)"
                  : `translateX(${pos * 62}%) scale(0.82)`,
                opacity: front ? 1 : 0.45,
                filter: front ? "none" : "blur(0.5px)",
                pointerEvents: front ? "auto" : undefined,
              }}
            >
              <div
                className={cn(
                  "h-full rounded-2xl transition-shadow duration-500",
                  // Celular: se destaca la tarjeta que queda al frente
                  front ? "ring-2 ring-primary" : "pointer-events-none",
                )}
              >
                {child}
              </div>
            </div>
          );
        })}
      </div>

      {/* Puntos */}
      <div className="mt-2 flex justify-center gap-2">
        {children.map((_, i) => (
          <button
            key={i}
            aria-label={`Ver plan ${i + 1}`}
            onClick={() => setActive(i)}
            className={cn(
              "h-2 rounded-full transition-all",
              i === active ? "w-6 bg-primary" : "w-2 bg-primary/30",
            )}
          />
        ))}
      </div>
    </div>
  );
}
