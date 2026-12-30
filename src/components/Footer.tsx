import Link from "next/link";
import { Headphones, Mail, MessagesSquare, Truck, Wallet } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/contact-with-globe";

// Bolsa de compras con corazón (compra segura)
function BolsaCorazon({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M8 8V6a4 4 0 0 1 8 0v2" />
      <path d="M11 21H6.5a2 2 0 0 1-2-2.2L5.4 9.8A2 2 0 0 1 7.4 8h9.2a2 2 0 0 1 2 1.8l.3 3" />
      <path d="M17.5 21.2s-3.7-2.1-3.7-4.6a1.9 1.9 0 0 1 3.7-.6 1.9 1.9 0 0 1 3.7.6c0 2.5-3.7 4.6-3.7 4.6Z" />
    </svg>
  );
}

const BENEFICIOS = [
  { Icon: Wallet, titulo: "Sin mensualidad obligatoria", texto: "Lo que compras funciona siempre." },
  { Icon: MessagesSquare, titulo: "Te acompañamos hasta que funcione", texto: "Resolvemos cada duda hasta que tu página quede lista." },
  { Icon: Truck, titulo: "Envío gratis", texto: "En compras desde $29.990, a todo Chile." },
  { Icon: Headphones, titulo: "Ayuda y soporte", texto: "Te ayudamos por WhatsApp todos los días, de 6:00 a 23:00." },
  { Icon: BolsaCorazon, titulo: "Compra segura", texto: "Pagas a través de sistemas de pago seguros." },
];

const SERVICIO = [
  { label: "Términos y condiciones", href: "/terminos-de-venta" },
  { label: "Cambios y devoluciones", href: "/cambios-y-devoluciones" },
  { label: "Información sobre envío", href: "/envios" },
  { label: "Política de privacidad", href: "/privacidad-tienda" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#FBF2E0]/15 bg-ink text-[#FBF2E0]">
      <div className="mx-auto max-w-[1180px] px-6 py-12 lg:px-10 lg:py-16">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {BENEFICIOS.map(({ Icon, titulo, texto }) => (
            <li key={titulo} className="flex items-start gap-4 lg:flex-col lg:gap-3">
              <Icon className="h-10 w-10 shrink-0 text-[#FBF2E0]/80 lg:h-12 lg:w-12" strokeWidth={1.8} aria-hidden />
              <div>
                <h3 className="text-[15px] font-bold uppercase tracking-wide">{titulo}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#FBF2E0]/75">{texto}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-10 border-t border-[#FBF2E0]/15 pt-12 md:grid-cols-[1.3fr_1fr_1fr] lg:mt-16 lg:pt-16">
          <Link href="/" className="font-display text-[44px] font-black leading-none tracking-tight text-white lg:text-[56px]">
            renovo
          </Link>

          <div>
            <h3 className="text-[18px] font-semibold">Servicio al cliente</h3>
            <ul className="mt-5 space-y-3">
              {SERVICIO.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-[16px] text-[#FBF2E0]/75 hover:text-[#FBF2E0]">
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                {/* El ingreso es de la plataforma, no de esta web: por eso va con <a> */}
                <a href="/ingresar" className="text-[16px] text-[#FBF2E0]/75 hover:text-[#FBF2E0]">
                  Ingresar a mi panel
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[18px] font-semibold">Contacto</h3>
            <ul className="mt-5 space-y-3 text-[16px] text-[#FBF2E0]/75">
              <li>
                <a href="https://wa.me/56933157989" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-[#FBF2E0]">
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  +56 9 3315 7989
                </a>
              </li>
              <li>
                <a href="mailto:hola@somosrenovo.cl" className="flex items-center gap-3 break-all hover:text-[#FBF2E0]">
                  <Mail className="h-5 w-5 shrink-0" aria-hidden />
                  hola@somosrenovo.cl
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 text-center text-[14px] text-[#FBF2E0]/60">
          © Renovo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
