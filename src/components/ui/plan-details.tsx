"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DetailItem {
  icon: React.ReactNode;
  title: string;
  text: string;
}

/** Botón "Ver todas las funciones" que despliega la lista con íconos. */
export function PlanDetails({ items }: { items: DetailItem[] }) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-xl border border-input px-4 py-3 text-left text-[16px] font-medium transition-colors hover:bg-muted"
      >
        {open ? "Ocultar detalle" : "Ver todas las funciones"}
        <ChevronDown className={cn("h-5 w-5 transition-transform duration-300", open && "rotate-180")} />
      </button>

      <div
        id={id}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <ul className="overflow-hidden">
          {items.map((it, i) => (
            <li
              key={it.title}
              className={cn("flex gap-4 py-3", i > 0 && "border-t border-border", i === 0 && "mt-2")}
            >
              <span className="mt-0.5 shrink-0 [&>svg]:h-7 [&>svg]:w-7">{it.icon}</span>
              <div>
                <p className="font-display text-[16px] font-bold">{it.title}</p>
                <p className="text-[14px] leading-snug text-foreground/85">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
