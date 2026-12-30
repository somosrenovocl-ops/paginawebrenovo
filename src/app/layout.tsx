import type { Metadata } from "next";
import { Archivo, Figtree } from "next/font/google";
import "./globals.css";
import { CarritoProvider } from "@/components/Carrito";
import Footer from "@/components/Footer";
import BotonOrientamos from "@/components/BotonOrientamos";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["700", "800", "900"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

const TITULO = "Renovo · Todo tu negocio, a un toque de tus clientes";
const DESCRIPCION = "Stands y tarjetas con chip NFC y código QR que abren la página de tu negocio: productos, WhatsApp, pagos, redes y reseñas. Sin mensualidad.";

export const metadata: Metadata = {
  metadataBase: new URL("https://somosrenovo.cl"),
  title: TITULO,
  description: DESCRIPCION,
  // Cómo se ve el link al compartirlo por WhatsApp o Instagram
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "/",
    siteName: "Renovo",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/img/compartir.jpg", width: 1200, height: 630, alt: "Celular acercándose a un stand Renovo" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${archivo.variable} ${figtree.variable} h-full antialiased`}>
      <body className="min-h-full bg-ink text-cream font-sans">
        <CarritoProvider>
          {children}
          <Footer />
          <BotonOrientamos />
        </CarritoProvider>
      </body>
    </html>
  );
}
