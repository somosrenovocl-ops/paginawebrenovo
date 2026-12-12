import type { Metadata } from "next";
import TextoLegal from "@/components/TextoLegal";

export const metadata: Metadata = { title: "Cambios y devoluciones · Renovo" };

export default function Page() {
  return <TextoLegal archivo="cambios-y-devoluciones" />;
}
