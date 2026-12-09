import Image from "next/image";
import { Zap, RefreshCw, Eye } from "lucide-react";

// TODO: reemplazar por las fotos originales en alta resolución
const STAND = "/img/stand-temp.png";
const CARTA = "/img/tarjeta-carta-temp.png";
const TOQUE = "/img/tarjeta-toque-temp.png";

// Ícono "Más ventas": barras crecientes con flecha
function MasVentas({ className = "", strokeWidth = 1.6 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="16" width="3" height="5" rx="0.5" />
      <rect x="10.5" y="13" width="3" height="8" rx="0.5" />
      <rect x="18" y="10" width="3" height="11" rx="0.5" />
      <path d="M3 12 9 7l3 2 8-6" />
      <path d="M16 3h4v4" />
    </svg>
  );
}

const BENEFICIOS = [
  { Icon: Zap, label: ["Menos", "trabajo"] },
  { Icon: MasVentas, label: ["Más", "ventas"] },
  { Icon: RefreshCw, label: ["Clientes", "que vuelven"] },
  { Icon: Eye, label: ["Todo a", "la vista"] },
];

// Sello circular "Plan Pro"
function SelloPlanPro({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex aspect-square shrink-0 items-center justify-center rounded-full border-[3px] border-cream/90 p-1 ${className}`}
      style={{ boxShadow: "0 0 0 3px #101010, 0 0 0 4.5px rgba(246,241,231,.85)" }}
    >
      <p className="text-center font-display font-bold leading-[1.15]">
        Con el Plan Pro,
        <br />
        juntan sellos en
        <br />
        su celular y
        <br />
        vuelven por
        <br />
        su premio.
      </p>
    </div>
  );
}

function Beneficios({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-4 ${className}`}>
      {BENEFICIOS.map(({ Icon, label }) => (
        <li key={label[0]} className="flex flex-col items-center gap-2 text-center leading-tight lg:gap-3">
          <Icon className="h-6 w-6 lg:h-11 lg:w-11" strokeWidth={1.5} />
          <span>
            {label[0]}
            <br />
            {label[1]}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Plataforma() {
  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden"
      // Pared oscura arriba y mesón gris abajo, como en la foto del diseño
      style={{
        background:
          "linear-gradient(to bottom, #0d0d0d 0%, #1a1a1a 62%, #6b6966 62.4%, #8a8784 72%, #6e6c69 100%)",
      }}
    >
      {/* ---------- Computador ---------- */}
      <div className="mx-auto hidden max-w-[1440px] grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] gap-x-10 px-[5vw] pt-20 pb-16 lg:grid">
        {/* Stand (izquierda, arriba) */}
        <div className="flex items-end">
          <Image src={STAND} alt="Stand NFC de Renovo" width={350} height={626} className="h-auto w-[78%] drop-shadow-2xl" />
        </div>

        {/* Texto (derecha) */}
        <div className="pt-6">
          <h2 className="font-display text-[clamp(40px,3.9vw,60px)] font-extrabold leading-[1.05] tracking-[-0.01em]">
            Una sola plataforma.
            <br />
            Tú eliges cómo llegan
            <br />
            tus clientes.
          </h2>
          <p className="mt-6 max-w-[36rem] text-[clamp(17px,1.45vw,22px)] leading-snug">
            Todo lo que necesitan tus clientes en un lugar: reseñas, pagos, carta o catalogo, pedidos,
            agenda, redes, etc. Todo armado a tu medida. Y como tiene un propio link, también la puedes
            compartir directamente.
          </p>
          <div className="mt-10 flex items-center gap-8">
            <SelloPlanPro className="w-[160px] text-[15px]" />
            <span className="h-32 w-px bg-cream/40" />
            <Beneficios className="flex-1 gap-4 text-[17px]" />
          </div>
        </div>

        {/* Tarjetas (abajo, sobre el mesón) */}
        <div className="col-span-2 mt-4 flex gap-4">
          <Image src={CARTA} alt="Tarjeta NFC «¡Mira la carta!»" width={470} height={222} className="h-auto w-[36%] drop-shadow-2xl" />
          <Image src={TOQUE} alt="Tarjeta NFC «¡Todo en un toque!»" width={440} height={222} className="h-auto w-[34%] drop-shadow-2xl" />
        </div>
      </div>

      {/* ---------- Celular ---------- */}
      <div className="px-6 pt-10 pb-10 lg:hidden" style={{ background: "#0f0f0f" }}>
        <h2 className="text-center font-display text-[25px] font-extrabold leading-[1.08]">
          Una sola plataforma.
          <br />
          Tú eliges cómo llegan
          <br />
          tus clientes.
        </h2>
        <p className="mx-auto mt-3 max-w-[22rem] text-[13px] leading-snug">
          Todo lo que necesitan tus clientes en un lugar: reseñas, pagos, carta o catalogo, pedidos,
          agenda, redes, etc. Todo armado a tu medida. Y como tiene un propio link, también la puedes
          compartir directamente.
        </p>
        <SelloPlanPro className="mx-auto mt-5 w-[118px] text-[11px]" />
        <Beneficios className="mx-auto mt-5 max-w-[22rem] gap-2 text-[11px]" />

        <div className="mt-6 flex flex-col items-center gap-3">
          <Image src={STAND} alt="Stand NFC de Renovo" width={350} height={626} className="h-auto w-[52%]" />
          <Image src={CARTA} alt="Tarjeta NFC «¡Mira la carta!»" width={470} height={222} className="h-auto w-full max-w-[22rem]" />
          <Image src={TOQUE} alt="Tarjeta NFC «¡Todo en un toque!»" width={440} height={222} className="h-auto w-full max-w-[22rem]" />
        </div>
      </div>
    </section>
  );
}
