import { ArrowUpRight } from "lucide-react";

// Cafetería de ejemplo en la plataforma (ficticia, la mantiene Claude)
const EJEMPLO_URL = "https://somosrenovo.cl/cafe-aurora";

export default function Pruebalo() {
  return (
    <section id="pruebalo" className="relative overflow-hidden bg-[#141414]">
      {/* Línea de luz curva arriba a la derecha */}
      <svg
        viewBox="0 0 1000 400"
        preserveAspectRatio="none"
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[55%] w-[85%] lg:h-[60%] lg:w-[70%]"
      >
        <defs>
          <linearGradient id="pr-g" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f6f1e7" stopOpacity="0" />
            <stop offset="0.55" stopColor="#f6f1e7" stopOpacity="0.95" />
            <stop offset="1" stopColor="#f6f1e7" stopOpacity="0.1" />
          </linearGradient>
          <filter id="pr-blur"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        <path d="M0 400 C 250 220, 600 80, 1000 20" stroke="url(#pr-g)" strokeWidth="14" fill="none" filter="url(#pr-blur)" opacity="0.45" />
        <path d="M0 400 C 250 220, 600 80, 1000 20" stroke="url(#pr-g)" strokeWidth="2.5" fill="none" />
      </svg>

      <div className="relative mx-auto flex max-w-[1200px] flex-col px-6 pt-24 pb-24 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-24 lg:pt-56 lg:pb-64">
        <div className="max-w-[40rem]">
          <h2 className="font-display text-[44px] font-extrabold leading-[1] tracking-[-0.02em] lg:text-[clamp(56px,5.4vw,84px)]">
            Pruébalo en
            <br />
            tu celular
          </h2>
          <p className="mt-4 text-[19px] leading-snug lg:mt-6 lg:text-[clamp(20px,2vw,28px)]">
            Este ejemplo muestra cómo se ve Renovo en un tipo de negocio. En tu página puedes agregar o
            quitar funciones según lo que necesites.
          </p>
        </div>

        <a
          href={EJEMPLO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-cream px-12 py-5 font-display text-[20px] font-bold text-ink transition-transform hover:scale-[1.03] lg:mt-0 lg:shrink-0 lg:px-12 lg:py-6 lg:text-[24px]"
        >
          Abrir el ejemplo
          <ArrowUpRight className="h-6 w-6" strokeWidth={2.2} />
        </a>
      </div>
    </section>
  );
}
