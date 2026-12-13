"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, ChevronDown, Minus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PlanCarousel } from "@/components/ui/plan-carousel";

// Adaptado del componente de precios de shadcn para Renovo.
// Sin selector mensual/anual: Renovo no tiene precio anual.

export interface Feature {
  name: string;
  isIncluded: boolean;
}

export interface PriceTier {
  id: string;
  name: string;
  description: string;
  /** Texto grande del precio, p. ej. "$19.990" o "$0" */
  price: string;
  /** Texto al lado del precio, p. ej. "/mes" */
  priceSuffix?: string;
  /** Línea chica bajo el precio, p. ej. "30 días gratis" */
  priceNote?: string;
  /** Formas de pago (Mensual, 3 meses, Anual): muestra un selector en la tarjeta */
  periodos?: { label: string; price: string; suffix: string; lineas: string[]; badge?: string }[];
  /** Funciones destacadas en la tarjeta (en vez de la lista completa) + enlace «Ver todas las funciones» */
  highlights?: string[];
  /** Línea chica bajo el botón, p. ej. "Sin tarjeta de crédito" */
  buttonNote?: string;
  isPopular: boolean;
  badge?: string;
  /** Sin botón si no se indica (p. ej. la opción de referencia) */
  buttonLabel?: string;
  href?: string;
  features: Feature[];
}

export interface FeatureGroup {
  title: string;
  features: string[];
}

interface PricingComponentProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  plans: [PriceTier, PriceTier, PriceTier];
  /** Filas de la tabla comparativa, agrupadas */
  groups: FeatureGroup[];
  title: React.ReactNode;
  subtitle?: React.ReactNode;
}

// Precio de la tarjeta; si el plan tiene formas de pago, permite elegir entre ellas
const PrecioPlan: React.FC<{ plan: PriceTier; i: number; setI: (i: number) => void }> = ({ plan, i, setI }) => {
  const p = plan.periodos?.[i];
  const price = p?.price ?? plan.price;
  const suffix = p?.suffix ?? plan.priceSuffix;
  const lineas = p?.lineas ?? (plan.priceNote ? [plan.priceNote] : []);
  return (
    <div className="mt-4">
      {plan.periodos && (
        <div role="radiogroup" aria-label="Forma de pago" className="mb-3 flex rounded-full border border-border p-1">
          {plan.periodos.map((op, j) => (
            <button
              key={op.label}
              type="button"
              role="radio"
              aria-checked={i === j}
              onClick={() => setI(j)}
              className={cn(
                "flex-1 rounded-full px-2 py-1.5 text-[13px] font-semibold transition-colors",
                i === j ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {op.label}
            </button>
          ))}
        </div>
      )}
      <p className="font-display text-4xl font-extrabold text-foreground">
        {price}
        {suffix && <span className="ml-1 font-sans text-base font-normal text-muted-foreground">{suffix}</span>}
      </p>
      {/* Alto fijo cuando hay formas de pago: la tarjeta no salta al cambiar */}
      <div className={cn("mt-1 space-y-0.5 text-sm text-muted-foreground", plan.periodos && "min-h-[4.25rem]")}>
        {lineas.map((l, k) => (
          <p key={l} className={cn(k > 0 && l.startsWith("Ahorras") && "font-semibold text-foreground")}>{l}</p>
        ))}
      </div>
    </div>
  );
};

const FeatureItem: React.FC<{ feature: Feature }> = ({ feature }) => {
  const Icon = feature.isIncluded ? Check : X;
  return (
    <li className="flex items-start gap-3 py-1.5">
      <Icon
        className={cn(
          "mt-0.5 h-4 w-4 flex-shrink-0",
          feature.isIncluded ? "text-primary" : "text-muted-foreground/60",
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "text-[15px] leading-snug",
          feature.isIncluded ? "text-foreground" : "text-muted-foreground/70 line-through decoration-1",
        )}
      >
        {feature.name}
      </span>
    </li>
  );
};

const PricingComponent: React.FC<PricingComponentProps> = ({
  plans,
  groups,
  title,
  subtitle,
  className,
  ...props
}) => {
  const isIncluded = (plan: PriceTier, name: string) =>
    plan.features.find((f) => f.name === name)?.isIncluded ?? false;

  const [periodo, setPeriodo] = React.useState(0);
  const cards = plans.map((plan) => {
        const badge = plan.periodos?.[periodo]?.badge ?? plan.badge;
        const isFeatured = plan.isPopular;
        const included = plan.features.filter((f) => f.isIncluded);
        const shown = included.length ? included.slice(0, 6) : plan.features.slice(0, 3);
        const rest = included.length - shown.length;

        return (
          <Card
            key={plan.id}
            className={cn(
              "flex h-full flex-col rounded-2xl transition-all duration-300 shadow-md",
              // Computador: se destaca la tarjeta bajo el mouse
              "md:hover:scale-[1.03] md:hover:shadow-xl md:hover:shadow-primary/10 md:hover:ring-2 md:hover:ring-primary",
              !plan.buttonLabel && "opacity-80",
            )}
          >
            <CardHeader className="p-6 pb-4">
              <div className="flex items-start justify-between gap-3">
                <CardTitle className="font-display text-2xl font-bold">{plan.name}</CardTitle>
                {badge && (
                  <span className="whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {badge}
                  </span>
                )}
              </div>
              <CardDescription className="mt-1 text-[15px]">{plan.description}</CardDescription>
              <PrecioPlan plan={plan} i={periodo} setI={setPeriodo} />
            </CardHeader>
            <CardContent className="flex-grow p-6 pt-0">
              {plan.highlights ? (
                <>
                  <ul className="list-none">
                    {plan.highlights.map((h) => (
                      <FeatureItem key={h} feature={{ name: h, isIncluded: true }} />
                    ))}
                  </ul>
                  <a
                    href="#comparar"
                    onClick={() => {
                      const d = document.getElementById("comparar") as HTMLDetailsElement | null;
                      if (d) d.open = true;
                    }}
                    className="mt-3 block text-center text-[15px] underline underline-offset-4 hover:opacity-80"
                  >
                    Ver todas las funciones
                  </a>
                </>
              ) : (
                <>
                  <h4 className="mb-2 mt-2 text-sm font-semibold text-foreground/80">Incluye:</h4>
                  <ul className="list-none">
                    {shown.map((feature) => (
                      <FeatureItem key={feature.name} feature={feature} />
                    ))}
                    {rest > 0 && (
                      <li className="mt-2 text-sm text-muted-foreground">+ {rest} funciones más</li>
                    )}
                  </ul>
                </>
              )}
            </CardContent>
            {plan.buttonLabel && (
              <CardFooter className="flex-col gap-2 p-6 pt-0">
                <Button
                  asChild
                  size="lg"
                  className={cn(
                    "w-full rounded-full text-base font-bold transition-all duration-200",
                    isFeatured
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
                      : "border border-input bg-transparent text-foreground hover:bg-muted",
                  )}
                >
                  <a href={plan.href ?? "#productos"}>{plan.buttonLabel}</a>
                </Button>
                {plan.buttonNote && <p className="text-sm text-muted-foreground">{plan.buttonNote}</p>}
              </CardFooter>
            )}
          </Card>
        );
      });

  const PricingCards = (
    <>
      {/* Celular: carrusel giratorio */}
      <PlanCarousel className="md:hidden" initial={1}>
        {cards}
      </PlanCarousel>
      {/* Computador: las tres lado a lado */}
      <div className="hidden gap-5 md:grid md:grid-cols-3 lg:gap-8">{cards}</div>
    </>
  );

  // Nombres cortos para la tabla en celular
  const shortName = (name: string) =>
    name.replace(/^Stand de otras marcas$/, "Otras marcas").replace(/^Stand Renovo$/, "Renovo");

  // Tabla desplegable: cerrada por defecto, se abre al tocar "Comparar todas las funciones".
  // En celular se usa la misma tabla, más compacta y con nombres cortos.
  const ComparisonTable = (
    <details id="comparar" className="group scroll-mt-32 overflow-hidden rounded-2xl border shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/40 md:px-6 md:py-5 [&::-webkit-details-marker]:hidden">
        <span className="font-display text-lg font-bold text-foreground md:text-2xl">
          Comparar todas las funciones
        </span>
        <ChevronDown
          className="h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      {/* Estilo basado en Comparison 02 de Hirael (MIT, Mohammad Shehadeh) */}
      <div className="border-t px-2 pb-4 pt-2 md:px-6 md:pb-6 md:pt-4">
        <table className="w-full table-fixed border-collapse text-start md:table-auto">
          <caption className="sr-only">Comparación de funciones entre Stand de otras marcas, Stand Renovo y Plan Pro</caption>
          <colgroup>
            <col />
            {plans.map((plan) => (
              <col key={`col-${plan.id}`} className="w-[3.75rem] sm:w-24 md:w-[22%]" />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="p-2 text-start align-bottom md:p-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  Función
                </span>
              </th>
              {plans.map((plan) => (
                <th
                  key={`th-${plan.id}`}
                  scope="col"
                  className={cn(
                    "p-2 text-center align-bottom md:p-4 md:text-start",
                    plan.isPopular && "rounded-t-xl border border-b-0 border-border bg-card",
                  )}
                >
                  <span className="flex items-center justify-center gap-2 md:justify-start">
                    <span className="text-xs font-semibold md:text-base">
                      <span className="md:hidden">{shortName(plan.name)}</span>
                      <span className="hidden md:inline">{plan.name}</span>
                    </span>
                    {plan.badge && (
                      <Badge
                        variant="secondary"
                        className="hidden text-[10px] uppercase tracking-[0.1em] lg:inline-flex"
                      >
                        {plan.badge}
                      </Badge>
                    )}
                  </span>
                  <span className="mt-1 hidden text-sm font-normal text-muted-foreground md:block">
                    {plan.price}
                    {plan.priceSuffix && ` ${plan.priceSuffix}`}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <React.Fragment key={group.title}>
                <tr className="border-t border-border">
                  <th
                    scope="colgroup"
                    className="px-2 pb-2 pt-6 text-start font-display text-sm font-bold text-foreground md:px-4"
                  >
                    {group.title}
                  </th>
                  {plans.map((plan) => (
                    <td
                      key={`g-${group.title}-${plan.id}`}
                      className={cn(plan.isPopular && "border-x border-border bg-card")}
                    />
                  ))}
                </tr>
                {group.features.map((name) => (
                  <tr key={name} className="border-t border-border">
                    <th
                      scope="row"
                      className="p-2 text-start text-[13px] font-normal leading-snug text-foreground/90 md:p-4 md:text-sm"
                    >
                      {name}
                    </th>
                    {plans.map((plan) => {
                      const ok = isIncluded(plan, name);
                      return (
                        <td
                          key={`${plan.id}-${name}`}
                          className={cn(
                            "p-2 align-middle md:p-4",
                            plan.isPopular && "border-x border-border bg-card",
                          )}
                        >
                          <span className="flex items-center justify-center md:justify-start">
                            {ok ? (
                              <Check aria-hidden className="size-4 text-foreground" />
                            ) : (
                              <Minus aria-hidden className="size-4 text-muted-foreground/50" />
                            )}
                            <span className="sr-only">{ok ? "Incluido" : "No incluido"}</span>
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </React.Fragment>
            ))}
            <tr className="border-t border-border">
              <td />
              {plans.map((plan) => (
                <td
                  key={`cta-${plan.id}`}
                  className={cn(
                    "p-1.5 md:p-4",
                    plan.isPopular && "rounded-b-xl border-x border-b border-border bg-card",
                  )}
                >
                  {plan.isPopular && plan.buttonLabel && (
                    <Button asChild size="sm" className="w-full rounded-full px-1 text-xs font-bold md:text-sm">
                      <a href={plan.href ?? "#productos"}>
                        <span className="md:hidden">Probar</span>
                        <span className="hidden md:inline">{plan.buttonLabel}</span>
                      </a>
                    </Button>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  );

  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 py-14 md:py-20 lg:px-8", className)} {...props}>
      <header className="mb-10 text-center md:mb-14">
        <h2 className="font-display text-[32px] font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-[17px] text-muted-foreground md:text-lg">{subtitle}</p>
        )}
      </header>

      <section aria-label="Planes">{PricingCards}</section>

      <section aria-label="Comparación detallada" className="mt-10 md:mt-16">
        {ComparisonTable}
      </section>
    </div>
  );
};

export default PricingComponent;
