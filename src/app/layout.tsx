import type { Metadata } from "next";
import { Archivo, Figtree, Fraunces } from "next/font/google";
import "./globals.css";
import { CarritoProvider } from "@/components/Carrito";
import Footer from "@/components/Footer";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["700", "800", "900"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["italic"], weight: ["900"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Renovo · Todo tu negocio, a un toque de tus clientes",
  description: "Una sola plataforma que trabaja por tu negocio mientras tú atiendes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${archivo.variable} ${figtree.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full bg-ink text-cream font-sans">
        <CarritoProvider>
          {children}
          <Footer />
          <WhatsAppFlotante />
        </CarritoProvider>
      </body>
    </html>
  );
}
