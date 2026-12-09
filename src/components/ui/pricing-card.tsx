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
import { Check, X } from "lucide-react";
import { PlanCarousel } from "@/components/ui/plan-carousel";
import { PlanDetails, type DetailItem } from "@/components/ui/plan-details";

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
  isPopular: boolean;
  badge?: string;
  /** Sin botón si no se indica (p. ej. la opción de referencia) */
  buttonLabel?: string;
  href?: string;
  features: Feature[];
  /** Resumen + lista desplegable (reemplaza la lista "Incluye") */
  details?: { summary: string; items: DetailItem[] };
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

  const cards = plans.map((plan) => {
        const isFeatured = plan.isPopular;
        const included = plan.features.filter((f) => f.isIncluded);
        const shown = included.length ? included.slice(0, 6) : plan.features.slice(0, 3);
        const rest = included.length - shown.length;

        return (
          <Card
            key={plan.id}
            className={cn(
              "flex h-full flex-col rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-white/5",
              isFeatured &&
                "ring-2 ring-primary shadow-xl shadow-primary/10 md:scale-[1.03] md:hover:scale-[1.05]",
              !plan.buttonLabel && "opacity-80",
            )}
          >
            <CardHeader className="p-6 pb-4">
              <div className="flex items-start justify-between gap-3">
                <CardTitle className="font-display text-2xl font-bold">{plan.name}</CardTitle>
                {plan.badge && (
                  <span className="whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {plan.badge}
                  </span>
                )}
              </div>
              <CardDescription className="mt-1 text-[15px]">{plan.description}</CardDescription>
              <div className="mt-4">
                <p className="font-display text-4xl font-extrabold text-foreground">
                  {plan.price}
                  {plan.priceSuffix && (
                    <span className="ml-1 font-sans text-base font-normal text-muted-foreground">
                      {plan.priceSuffix}
                    </span>
                  )}
                </p>
                {plan.priceNote && (
                  <p className="mt-1 text-sm text-muted-foreground">{plan.priceNote}</p>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-grow p-6 pt-0">
              {plan.details ? (
                <>
                  <p className="mb-4 mt-1 text-[15px] leading-snug text-foreground/90">{plan.details.summary}</p>
                  <PlanDetails items={plan.details.items} />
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
              <CardFooter className="p-6 pt-0">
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

  const ComparisonTable = (
    <div className="hidden overflow-x-auto rounded-2xl border shadow-sm md:block">
      <table className="min-w-full">
        <thead>
          <tr className="bg-muted/60">
            <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-foreground/80">
              Función
            </th>
            {plans.map((plan) => (
              <th
                key={`th-${plan.id}`}
                scope="col"
                className={cn(
                  "whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-foreground/80",
                  plan.isPopular && "bg-primary/10",
                )}
              >
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <React.Fragment key={group.title}>
              <tr className="border-t">
                <td
                  colSpan={plans.length + 1}
                  className="bg-muted/40 px-6 py-2.5 font-display text-sm font-bold tracking-wide text-foreground"
                >
                  {group.title}
                </td>
              </tr>
              {group.features.map((name) => (
                <tr key={name} className="border-t transition-colors hover:bg-accent/30">
                  <td className="px-6 py-3 text-left text-sm text-foreground/90">{name}</td>
                  {plans.map((plan) => {
                    const ok = isIncluded(plan, name);
                    const Icon = ok ? Check : X;
                    return (
                      <td
                        key={`${plan.id}-${name}`}
                        className={cn("px-6 py-3 text-center", plan.isPopular && "bg-primary/5")}
                      >
                        <Icon
                          className={cn("mx-auto h-5 w-5", ok ? "text-primary" : "text-muted-foreground/50")}
                          aria-label={ok ? "Incluido" : "No incluido"}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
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

      <section aria-label="Comparación detallada" className="mt-16">
        <h3 className="mb-6 hidden text-center font-display text-2xl font-bold text-foreground md:block">
          Comparación detallada
        </h3>
        {ComparisonTable}
      </section>
    </div>
  );
};

export default PricingComponent;
