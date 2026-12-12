import type { Metadata } from "next";
import TextoLegal from "@/components/TextoLegal";

export const metadata: Metadata = { title: "Información sobre envíos · Renovo" };

export default function Page() {
  return <TextoLegal archivo="envios" />;
}
