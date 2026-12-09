import { Check, Minus } from "lucide-react";

type Fila = { label: string; simple: boolean; basico: boolean; pro: boolean };

const GRUPOS: { titulo: string; filas: Fila[] }[] = [
  {
    titulo: "Tu página y tu local",
    filas: [
      { label: "Página editable y link para compartir", simple: false, basico: true, pro: true },
      { label: "Reseñas, redes y WhatsApp", simple: false, basico: true, pro: true },
      { label: "Transferencia y envío de comprobante", simple: false, basico: true, pro: true },
      { label: "Carta, catálogo, servicios, mapa,\nhorario y Wi-Fi", simple: false, basico: true, pro: true },
    ],
  },
  {
    titulo: "Atención y fidelización",
    filas: [
      { label: "Carrito por WhatsApp y pedidos por mesa", simple: false, basico: false, pro: true },
      { label: "Agenda por profesional y recordatorios", simple: false, basico: false, pro: true },
      { label: "Lista de espera y resumen del día", simple: false, basico: false, pro: true },
      { label: "Sellos digitales y regalo de cumpleaños", simple: false, basico: false, pro: true },
      { label: "Promoción destacada y carta por horario", simple: false, basico: false, pro: true },
    ],
  },
  {
    titulo: "Gestión",
    filas: [
      { label: "Estadísticas completas y resumen semanal", simple: false, basico: false, pro: true },
      { label: "20 % de descuento en reposición", simple: false, basico: false, pro: true },
    ],
  },
];

const PRO_EXTRAS = [
  "Pedidos por WhatsApp y por mesa.",
  "Agenda por profesional y recordatorios.",
  "Sellos digitales y regalo de cumpleaños.",
  "Promoción destacada y carta por horario.",
  "Estadísticas completas y resumen semanal.",
];

// Columnas: característica | Stand simple | Renovo Básico | Renovo Pro
const COLS = "grid grid-cols-[minmax(0,1fr)_200px_230px_190px]";
const BASICO_BG = "bg-white/[0.06]";

function Marca({ si }: { si: boolean }) {
  return si ? (
    <Check className="mx-auto h-7 w-7" strokeWidth={2.2} aria-label="Incluido" />
  ) : (
    <Minus className="mx-auto h-6 w-6 opacity-90" strokeWidth={1.8} aria-label="No incluido" />
  );
}

function Titulo({ className = "" }: { className?: string }) {
  return (
    <h2 className={`font-display font-extrabold leading-[1.02] tracking-[-0.01em] ${className}`}>
      <span className="text-cream">
        Un stand simple,<span className="lg:hidden">
          <br />
        </span>{" "}
        una función.
      </span>
      <br />
      <span className="text-[#bdbab5]">
        Con Renovo, toda<span className="lg:hidden">
          <br />
        </span>{" "}
        una plataforma.
      </span>
    </h2>
  );
}

export default function Comparativa() {
  return (
    <section
      id="plan-pro"
      className="relative overflow-hidden bg-[#0e0e0e]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 45% 18% at 88% 2%, rgba(255,255,255,.22), transparent 70%), linear-gradient(to bottom, #151515, #0b0b0b)",
      }}
    >
      {/* ---------- Computador: tabla ---------- */}
      <div className="mx-auto hidden max-w-[1100px] px-10 pt-14 pb-20 lg:block">
        <Titulo className="text-[clamp(44px,4.4vw,60px)]" />

        <div className="mt-8 text-[20px]">
          {/* Encabezado */}
          <div className={COLS}>
            <div />
            <div className="px-2 pt-6 pb-4 text-center">
              <p className="font-display text-[26px] font-bold">Stand simple</p>
              <p className="mt-1 text-[18px] text-cream/85">Un solo destino</p>
            </div>
            <div className={`${BASICO_BG} rounded-t-2xl px-2 pt-6 pb-4 text-center`}>
              <p className="font-display text-[26px] font-bold">Renovo Básico</p>
              <p className="mt-1 text-[18px] leading-snug text-cream/85">
                Incluido con tu compra ·<br />
                Sin mensualidad
              </p>
            </div>
            <div className="px-2 pt-6 pb-4 text-center">
              <p className="font-display text-[26px] font-bold">Renovo Pro</p>
              <p className="mt-1 text-[18px] leading-snug text-cream/85">
                $19.990 al mes ·<br />
                30 días gratis
              </p>
            </div>
          </div>

          {/* Al acercar el celular */}
          <div className={`${COLS} border-y border-white/20`}>
            <div className="py-3 pl-2">Al acercar el celular</div>
            <div className="py-3 text-center">Un enlace</div>
            <div className={`${BASICO_BG} py-3 text-center`}>Tu página</div>
            <div className="py-3 text-center">Tu página</div>
          </div>

          {GRUPOS.map((g, gi) => (
            <div key={g.titulo}>
              {/* separación + título de grupo */}
              <div className={COLS}>
                <div className="h-5" />
                <div />
                <div className={BASICO_BG} />
                <div />
              </div>
              <div className="relative">
                <div className={`${COLS} absolute inset-0`}>
                  <div />
                  <div />
                  <div className={BASICO_BG} />
                  <div />
                </div>
                <div className="relative rounded-xl bg-white/[0.07] px-4 py-2 font-display text-[22px] font-bold">
                  {g.titulo}
                </div>
              </div>

              {g.filas.map((f, fi) => {
                const ultima = gi === GRUPOS.length - 1 && fi === g.filas.length - 1;
                return (
                  <div key={f.label} className={`${COLS} border-b border-white/20`}>
                    <div className="whitespace-pre-line py-[7px] pl-5 leading-tight">{f.label}</div>
                    <div className="flex items-center py-[7px]">
                      <Marca si={f.simple} />
                    </div>
                    <div className={`${BASICO_BG} flex items-center py-[7px] ${ultima ? "rounded-b-2xl" : ""}`}>
                      <Marca si={f.basico} />
                    </div>
                    <div className="flex items-center py-[7px]">
                      <Marca si={f.pro} />
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Celular: tarjetas ---------- */}
      <div className="px-5 pt-10 pb-12 lg:hidden">
        <Titulo className="text-[32px]" />

        <div className="mt-6 flex flex-col gap-4">
          <article className="rounded-2xl border border-white/10 bg-white/[0.06] px-6 py-5">
            <h3 className="font-display text-[28px] font-bold">Stand simple</h3>
            <p className="text-[18px] text-cream/90">Un solo destino.</p>
            <p className="mt-2 text-[18px] leading-snug text-cream/90">
              Un enlace al que tus clientes acceden con su celular.
            </p>
          </article>

          <article className="rounded-2xl bg-cream px-6 py-5 text-ink">
            <h3 className="font-display text-[30px] font-bold">Renovo Básico</h3>
            <p className="font-display text-[19px] font-bold leading-snug">
              Incluido con tu compra ·<br />
              Sin mensualidad.
            </p>
            <p className="mt-2 text-[19px] leading-snug">
              Tu página editable con reseñas, redes, WhatsApp, transferencia y toda la información de tu
              local (carta, catálogo, servicios, mapa, horario y Wi-Fi).
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.06] px-6 py-5">
            <h3 className="font-display text-[30px] font-bold">Renovo Pro</h3>
            <p className="font-display text-[19px] font-bold">$19.990 al mes · 30 días gratis.</p>
            <p className="mt-2 text-[18px]">Todo lo de Básico y además:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-[16px] leading-snug">
              {PRO_EXTRAS.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
