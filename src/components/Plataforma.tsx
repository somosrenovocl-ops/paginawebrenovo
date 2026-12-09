import Image from "next/image";
import { Zap, ChartNoAxesColumnIncreasing, Users, Eye } from "lucide-react";

// TODO: reemplazar por las fotos finales en alta resolución
const IMG_DESKTOP = "/img/productos-temp.png";
const IMG_MOBILE = "/img/productos-mobile-temp.png";

const BENEFICIOS = [
  { Icon: Zap, label: ["Menos", "trabajo"] },
  { Icon: ChartNoAxesColumnIncreasing, label: ["Más", "ventas"] },
  { Icon: Users, label: ["Clientes", "que vuelven"] },
  { Icon: Eye, label: ["Todo", "a la vista"] },
];

export default function Plataforma() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-ink lg:flex lg:min-h-[640px] lg:items-center">
      {/* Foto */}
      <div className="relative lg:absolute lg:inset-y-0 lg:left-0 lg:w-[60%]">
        <Image
          src={IMG_MOBILE}
          alt="Stand y tarjetas NFC de Renovo sobre un mesón"
          width={322}
          height={296}
          className="h-auto w-full lg:hidden"
        />
        <Image
          src={IMG_DESKTOP}
          alt="Stand y tarjetas NFC de Renovo sobre un mesón"
          width={700}
          height={578}
          className="hidden h-full w-full object-cover object-left lg:block"
        />
        {/* fundido hacia el negro */}
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink to-transparent lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-1/2 lg:bg-gradient-to-l" />
      </div>

      {/* Texto */}
      <div className="relative px-6 pb-10 pt-4 lg:ml-auto lg:w-[42%] lg:px-0 lg:py-16 lg:pr-14">
        <h2 className="font-serif text-[24px] font-black italic leading-[1.05] lg:text-[clamp(32px,3.1vw,46px)]">
          Una sola plataforma.
          <br />
          Tú eliges cómo
          <br />
          llegan tus clientes.
        </h2>
        <p className="mt-4 text-[13px] leading-snug lg:mt-6 lg:text-[17px] lg:leading-relaxed">
          Tu negocio tiene su propia página, con todo lo que tus clientes necesitan: reseñas, pagos,
          tu carta o catálogo, pedidos, horas y redes. La armas y la cambias desde tu celular. Para
          que lleguen a ella en tu local, eliges un stand, una tarjeta o tarjetas para tus mesas. Y
          como tiene su propio link, también la compartes en tu Instagram y tu WhatsApp.
        </p>

        <ul className="mt-6 grid grid-cols-4 lg:mt-10">
          {BENEFICIOS.map(({ Icon, label }, i) => (
            <li
              key={label[0]}
              className={`flex flex-col items-center gap-2 text-center text-[11px] leading-tight lg:gap-3 lg:text-[16px] ${
                i > 0 ? "border-l border-cream/25" : ""
              }`}
            >
              <Icon className="h-7 w-7 lg:h-10 lg:w-10" strokeWidth={1.6} />
              <span>
                {label[0]}
                <br />
                {label[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
