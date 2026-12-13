import PricingComponent, { type FeatureGroup, type PriceTier } from "@/components/ui/pricing-card";

const GROUPS: FeatureGroup[] = [
  {
    title: "Tu página y tu local",
    features: [
      "Tu página, editable cuando quieras",
      "Link propio y código QR único",
      "Se abre con un toque o con el QR, sin app",
      "Botón para dejar reseña en Google",
      "Tus redes sociales y WhatsApp a un toque",
      "Datos de transferencia para copiar y envío de comprobante",
      "Carta o catálogo con fotos y precios",
      "Servicios, horario, ubicación en el mapa y Wi-Fi",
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
    name: "Stand de otras marcas",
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
    description: "Todo lo incluido con tu compra, más herramientas para vender más y que vuelvan.",
    price: "$22.990",
    priceSuffix: "/mes",
    priceNote: "30 días gratis",
    periodos: [
      { label: "Mensual", price: "$22.990", suffix: "/ mes", lineas: ["Cancela cuando quieras."] },
      { label: "3 meses", price: "$59.990", suffix: "/ 3 meses", lineas: ["Equivale a $20.000 al mes", "Ahorras $8.980"] },
      {
        label: "Anual",
        price: "$219.990",
        suffix: "/ año",
        lineas: ["Equivale a $18.330 al mes", "Ahorras $55.890", "Puedes pagar en cuotas con tarjeta de crédito."],
        badge: "Más conveniente",
      },
    ],
    highlights: [
      "Todo lo incluido con tu compra",
      "Pedidos por WhatsApp y por mesa",
      "Agenda por profesional",
      "Sellos digitales y premios",
    ],
    isPopular: true,
    buttonLabel: "Probar 30 días gratis",
    buttonNote: "Sin tarjeta de crédito",
    href: "#productos",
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
        subtitle="Tu compra ya incluye tu página. Cuando quieras más, activas el Plan Pro."
      />
    </section>
  );
}
