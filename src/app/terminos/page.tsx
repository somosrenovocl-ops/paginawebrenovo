import type { Metadata } from "next";
import TextoLegal from "@/components/TextoLegal";

export const metadata: Metadata = { title: "Términos y condiciones · Renovo" };

export default function Page() {
  return <TextoLegal archivo="terminos" />;
}
