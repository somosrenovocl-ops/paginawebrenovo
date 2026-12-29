import PricingComponent, { type FeatureGroup, type PriceTier } from "@/components/ui/pricing-card";

// Plan Pro en pausa (Matías, 28-12-2026): se muestra como “Próximamente” y no se vende hasta que
// sus funciones estén en el panel nuevo. Los precios quedan en el historial de este archivo.
const GROUPS: FeatureGroup[] = [
  {
    title: "Tu página y tu local",
    features: [
      "Tu página, editable cuando quieras",
      "Link propio y código QR único",
      "Se abre con un toque o con el QR, sin app",
      "Botón para dejar reseña en Google",
      "Tus redes sociales y WhatsApp a un toque",
      "Datos de transferencia para copiar",
      "Carta o catálogo con fotos y precios",
      "Servicios, horario y ubicación en el mapa",
    ],
  },
  {
    title: "Atención y fidelización",
    features: [
      "Carrito por WhatsApp y pedidos por mesa",
      "Agenda por profesional y recordatorios",
      "Lista de espera y resumen del día",
      "Sellos digitales y regalo de cumpleaños",
      "Promoción destacada y carta por horario",
    ],
  },
  {
    title: "Gestión",
    features: ["Estadísticas completas y resumen semanal", "20 % de descuento en reposición"],
  },
];

const ALL = GROUPS.flatMap((g) => g.features);
const BASICO = new Set(GROUPS[0].features);

const PLANS: [PriceTier, PriceTier, PriceTier] = [
  {
    id: "simple",
    name: "Stand común",
    description: "Lleva a un solo lugar, como tu Instagram, y nada más.",
    price: "1 enlace",
    priceNote: "Lo que ofrecen la mayoría de las marcas",
    isPopular: false,
    features: [
      { name: "Un solo enlace fijo", isIncluded: true },
      ...ALL.map((name) => ({ name, isIncluded: false })),
    ],
  },
  {
    id: "basico",
    name: "Stand Renovo",
    description: "Tu página editable con toda la información de tu local.",
    price: "$0",
    priceSuffix: "/mes",
    priceNote: "Sin mensualidad",
    isPopular: false,
    buttonLabel: "Comprar",
    href: "#productos",
    features: ALL.map((name) => ({ name, isIncluded: BASICO.has(name) })),
  },
  {
    id: "pro",
    name: "Plan Pro",
    description: "Lo que estamos preparando para que vendas más y tus clientes vuelvan.",
    price: "Próximamente",
    priceNote: "Lo anunciaremos en esta página",
    highlights: [
      "Todo lo incluido con tu compra",
      "Pedidos por WhatsApp y por mesa",
      "Agenda por profesional",
      "Sellos digitales y premios",
    ],
    isPopular: true,
    features: ALL.map((name) => ({ name, isIncluded: true })),
  },
];

export default function Planes() {
  return (
    <section id="plan-pro" className="bg-background text-foreground">
      <PricingComponent
        plans={PLANS}
        groups={GROUPS}
        title={
          <>
            Un stand simple, una función.
            <br />
            <span className="text-muted-foreground">Con Renovo, toda una plataforma.</span>
          </>
        }
        subtitle="Tu compra ya incluye tu página, sin mensualidad. El Plan Pro viene en camino."
      />
    </section>
  );
}
