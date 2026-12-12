import { FAQ, type FAQEntry } from "@/components/ui/faq-tabs";

const CATEGORIAS = {
  productos: "Productos",
  planes: "Planes",
  compras: "Compras y envíos",
};

const PREGUNTAS: Record<keyof typeof CATEGORIAS, FAQEntry[]> = {
  productos: [
    {
      question: "¿Cómo funciona Renovo?",
      answer:
        "Tu cliente acerca su celular al stand o a la tarjeta y se abre tu página: pagos, carta, reseñas, redes y todo lo que hayas elegido mostrar. No necesita descargar ninguna aplicación.",
    },
    {
      question: "¿Funciona con cualquier celular?",
      answer:
        "Los celulares con NFC la abren con solo acercarlos. Si el celular no tiene NFC, tu cliente escanea el código QR con la cámara y llega a la misma página.",
    },
    {
      question: "¿Qué producto me conviene?",
      answer:
        "El stand va en el mesón o la caja, la tarjeta la llevas contigo para compartir tu negocio y la tarjeta de mesa se pega en cada mesa para abrir la carta. Si tienes un local con mesas, el Combo local trae ambos.",
    },
    {
      question: "¿Puedo cambiar lo que muestra mi página después de comprar?",
      answer:
        "Sí. Agregas, quitas y ordenas las funciones desde tu celular cuando quieras, sin cambiar el producto.",
    },
  ],
  planes: [
    {
      question: "¿Tengo que pagar una mensualidad?",
      answer:
        "No. Todos los productos incluyen tu página sin mensualidad: tu página editable, link para compartir, reseñas, redes, WhatsApp, datos de transferencia, carta y catálogo.",
    },
    {
      question: "¿Qué agrega el Plan Pro?",
      answer:
        "Reservas por profesional, carrito por WhatsApp y pedidos por mesa, lista de espera, sellos digitales, promociones, estadísticas y 20 % de descuento en reposición.",
    },
    {
      question: "¿Cómo pruebo el Plan Pro?",
      answer: "Tienes 30 días gratis. Después eliges cómo pagarlo: $22.990 al mes, $59.990 por 3 meses o $219.990 al año.",
    },
  ],
  compras: [
    {
      question: "¿Cuánto cuesta el envío?",
      answer: "El envío es gratis a todo Chile en compras desde $29.990.",
    },
    {
      question: "¿Puedo pedir factura?",
      answer: "Sí. Pídela al momento de comprar.",
    },
    {
      question: "¿Hasta cuándo duran los precios de lanzamiento?",
      answer: "Hasta el 31 de diciembre. Desde el 1 de enero rigen los precios normales que ves en cada producto.",
    },
  ],
};

export default function Preguntas() {
  return (
    <FAQ
      id="preguntas"
      title="Preguntas frecuentes"
      subtitle="Resolvemos tus dudas"
      categories={CATEGORIAS}
      faqData={PREGUNTAS}
      className="bg-ink pb-16 pt-8 text-[#FBF2E0] lg:pb-24 lg:pt-12"
    />
  );
}
