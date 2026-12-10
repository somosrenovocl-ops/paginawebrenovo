import { MessageCircleMore, MessagesSquare, Wallet } from "lucide-react";

const PUNTOS = [
  { Icon: Wallet, titulo: "Sin mensualidad obligatoria", texto: "Lo que compras funciona siempre." },
  { Icon: MessageCircleMore, titulo: "Ayuda por WhatsApp todos los días", texto: "De 6:00 a 23:00." },
  { Icon: MessagesSquare, titulo: "Te acompañamos hasta que funcione", texto: "Resolvemos cada duda hasta que tu página quede lista." },
];

export default function HechoEnChile() {
  return (
    <section className="bg-[#FBF2E0] text-ink">
      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-12 lg:py-14">
        <h2 className="font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] lg:text-[56px]">
          Hecho en Chile, para negocios de verdad
        </h2>
        <p className="mt-3 max-w-[64rem] text-[17px] leading-snug lg:text-[22px]">
          Renovo es una empresa chilena. Creamos una plataforma para que los negocios atiendan mejor sin trabajar más, y
          productos para que sus clientes lleguen a ella con un toque.
        </p>
        <ul className="mt-6 divide-y divide-ink/20 lg:mt-10 lg:grid lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PUNTOS.map(({ Icon, titulo, texto }) => (
            <li key={titulo} className="flex items-start gap-5 py-4 lg:px-8 lg:py-1 lg:first:pl-0 lg:last:pr-0">
              <Icon className="mt-0.5 h-10 w-10 shrink-0 lg:h-14 lg:w-14" strokeWidth={1.5} aria-hidden />
              <div>
                <h3 className="font-display text-[17px] font-bold leading-tight lg:text-[22px]">{titulo}</h3>
                <p className="mt-1 text-[15px] leading-snug lg:text-[18px]">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
