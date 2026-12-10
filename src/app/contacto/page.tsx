import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import ContactWithGlobe from "@/components/ui/contact-with-globe";

export const metadata: Metadata = {
  title: "Contáctanos · Renovo",
};

const WHATSAPP = "56933157989";
const WHATSAPP_LABEL = "+56 9 3315 7989";
const EMAIL = "somosrenovo.cl@gmail.com";

export default function ContactoPage() {
  return (
    <main className="min-h-svh bg-ink text-[#FBF2E0]">
      <SiteHeader />
      <ContactWithGlobe whatsapp={WHATSAPP} whatsappLabel={WHATSAPP_LABEL} email={EMAIL} className="pt-6 lg:pt-10" />
    </main>
  );
}
