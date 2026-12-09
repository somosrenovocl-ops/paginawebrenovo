import PricingComponent, { type FeatureGroup, type PriceTier } from "@/components/ui/pricing-card";

const GROUPS: FeatureGroup[] = [
  {
    title: "Tu página y tu local",
    features: [
      "Página editable y link para compartir",
      "Reseñas, redes y WhatsApp",
      "Transferencia y envío de comprobante",
      "Carta, catálogo, servicios, mapa, horario y Wi-Fi",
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
    name: "Stand simple",
    description: "Un solo destino: un enlace al que tus clientes acceden con su celular.",
    price: "1 enlace",
    priceNote: "Lo que ofrece un stand común",
    isPopular: false,
    features: [
      { name: "Un solo enlace fijo", isIncluded: true },
      ...ALL.map((name) => ({ name, isIncluded: false })),
    ],
  },
  {
    id: "basico",
    name: "Renovo Básico",
    description: "Tu página editable con toda la información de tu local.",
    price: "$0",
    priceSuffix: "/mes",
    priceNote: "Incluido con tu compra · Sin mensualidad",
    isPopular: false,
    buttonLabel: "Comprar",
    href: "#productos",
    features: ALL.map((name) => ({ name, isIncluded: BASICO.has(name) })),
  },
  {
    id: "pro",
    name: "Renovo Pro",
    description: "Todo lo de Básico, más herramientas para vender más y que vuelvan.",
    price: "$19.990",
    priceSuffix: "/mes",
    priceNote: "30 días gratis",
    isPopular: true,
    badge: "Recomendado",
    buttonLabel: "Probar 30 días gratis",
    href: "#productos",
    features: ALL.map((name) => ({
      name,
      isIncluded: true,
      note:
        name === "Agenda por profesional y recordatorios"
          ? "Recibe tus reservas del día en un solo resumen. Tú eliges si te llega la noche anterior o esa misma mañana."
          : undefined,
    })),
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
        subtitle="Con tu compra ya tienes Renovo Básico. Cuando quieras más, activas el Plan Pro."
      />
    </section>
  );
}
