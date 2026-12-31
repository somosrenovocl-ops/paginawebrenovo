"use client";

import { FAQ, type FAQEntry } from "@/components/ui/faq-tabs";
import { useLanzamiento } from "@/lib/precios";
import { VENTAS_ABIERTAS } from "@/lib/venta";

const CATEGORIAS = {
  productos: "Productos",
  planes: "Planes",
  compras: "Compras y envíos",
};

const LANZAMIENTO = "¿Hasta cuándo duran los precios de lanzamiento?";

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
        "El stand va en el mesón o la caja, la tarjeta la llevas contigo para compartir tu negocio y la tarjeta de mesa se pega en cada mesa para abrir la carta. Si tienes un local con mesas, el Combo local trae el stand y 6 tarjetas de mesa.",
    },
    {
      question: "¿Puedo cambiar lo que muestra mi página después de comprar?",
      answer:
        "Sí. Cambias tus productos, tus datos y tus botones desde tu celular cuando quieras, y el stand o la tarjeta siguen siendo los mismos.",
    },
  ],
  planes: [
    {
      question: "¿Tengo que pagar una mensualidad?",
      answer:
        "No. Todos los productos incluyen tu página sin mensualidad: tu página editable, link para compartir, reseñas, redes, WhatsApp, datos de transferencia, carta y catálogo.",
    },
    {
      question: "¿Qué es el Plan Pro?",
      answer:
        "Lo estamos preparando. Va a sumar una agenda para que reserven solos, sellos digitales y estadísticas. Tu página funciona sin él.",
    },
    {
      question: "¿Cuándo estará el Plan Pro?",
      answer: "Todavía no tiene fecha. Lo anunciaremos en esta página y será opcional.",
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
      question: "¿Puedo devolverlo si me arrepiento?",
      answer:
        "Sí. Tienes 10 días desde que lo recibes, siempre que no lo hayas activado. Nos escribes, lo envías de vuelta en buen estado y con su empaque, y te devolvemos todo lo que pagaste. El envío de vuelta es por tu cuenta.",
    },
    {
      question: "¿Tiene garantía?",
      answer: "Sí, 6 meses. Si falla, eliges entre un cambio, la reparación o la devolución de tu dinero.",
    },
    {
      question: LANZAMIENTO,
      answer: "Hasta el 31 de diciembre. Desde el 1 de enero rigen los precios normales que ves en cada producto.",
    },
  ],
};

const SIN_LANZAMIENTO = { ...PREGUNTAS, compras: PREGUNTAS.compras.filter((p) => p.question !== LANZAMIENTO) };

export default function Preguntas() {
  const lanzamiento = useLanzamiento();
  return (
    <FAQ
      id="preguntas"
      title="Preguntas frecuentes"
      subtitle="Resolvemos tus dudas"
      categories={CATEGORIAS}
      faqData={VENTAS_ABIERTAS && lanzamiento ? PREGUNTAS : SIN_LANZAMIENTO}
      className="bg-ink pb-16 pt-8 text-[#FFFFFF] lg:pb-24 lg:pt-12"
    />
  );
}
