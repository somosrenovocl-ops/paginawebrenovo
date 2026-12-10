import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import ContactWithGlobe from "@/components/ui/contact-with-globe";

export const metadata: Metadata = {
  title: "Contáctanos · Renovo",
};

// TODO: reemplazar por el WhatsApp y el correo reales de Renovo
const WHATSAPP = "56900000000";
const WHATSAPP_LABEL = "+56 9 0000 0000";
const EMAIL = "contacto@renovo.cl";

export default function ContactoPage() {
  return (
    <main className="min-h-svh bg-ink text-[#FBF2E0]">
      <SiteHeader />
      <ContactWithGlobe whatsapp={WHATSAPP} whatsappLabel={WHATSAPP_LABEL} email={EMAIL} className="pt-6 lg:pt-10" />
    </main>
  );
}
