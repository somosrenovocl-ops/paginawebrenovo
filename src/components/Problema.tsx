const BURBUJAS = [
  { text: "¿Tienes hora hoy?", offset: "lg:ml-0", mOffset: "ml-0" },
  { text: "¿Me mandas la carta?", offset: "lg:ml-[86px]", mOffset: "ml-6" },
  { text: "¿A qué cuenta transfiero?", offset: "lg:ml-[124px]", mOffset: "ml-2" },
];

function Burbuja({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`relative w-fit ${className}`}>
      <div
        className="rounded-[14px] bg-cream px-4 py-2 text-[14px] text-ink lg:rounded-[22px] lg:px-8 lg:py-4 lg:text-[26px]"
        style={{ boxShadow: "0 6px 0 #cfc8bb, 0 14px 28px rgba(0,0,0,.55)" }}
      >
        {text}
      </div>
      {/* colita del globo */}
      <span
        className="absolute -bottom-2 left-0 h-4 w-4 bg-cream lg:-bottom-3 lg:h-6 lg:w-6"
        style={{ clipPath: "polygon(100% 0, 0 100%, 60% 0)" }}
      />
    </div>
  );
}

// Rayitas de "vibración" junto a los globos
function Rayas({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`text-cream ${className}`} aria-hidden>
      <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
        <line x1="20" y1="4" x2="23" y2="14" />
        <line x1="32" y1="10" x2="27" y2="18" />
        <line x1="4" y1="20" x2="14" y2="22" />
      </g>
    </svg>
  );
}

export default function Problema() {
  return (
    <section className="bg-ink px-6 py-10 lg:px-24 lg:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center lg:flex-row lg:items-center lg:justify-center lg:gap-20">
        <h2 className="text-center font-serif text-[30px] font-black italic leading-[1.05] lg:text-left lg:text-[clamp(44px,4.2vw,60px)]">
          <span className="whitespace-nowrap">¿Te pasa mientras</span>
          <br />
          atiendes?
        </h2>

        <div className="relative mt-5 flex flex-col gap-4 lg:mt-0 lg:gap-6">
          <Rayas className="absolute -left-7 -top-2 h-7 w-7 lg:-left-6 lg:-top-9 lg:h-12 lg:w-12 lg:rotate-12" />
          {BURBUJAS.map((b) => (
            <Burbuja key={b.text} text={b.text} className={`${b.mOffset} ${b.offset}`} />
          ))}
          <Rayas className="absolute -bottom-3 -right-7 h-7 w-7 rotate-180 lg:-bottom-8 lg:-right-10 lg:h-12 lg:w-12" />
        </div>
      </div>

      <p className="mx-auto mt-6 max-w-[19rem] text-center text-[14px] leading-snug lg:mt-14 lg:max-w-none lg:text-[22px] lg:tracking-wide">
        Con Renovo, tus clientes pueden reservar, ver la carta y copiar tus datos en un toque.
      </p>
    </section>
  );
}
