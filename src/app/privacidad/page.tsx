import type { Metadata } from "next";
import TextoLegal from "@/components/TextoLegal";

export const metadata: Metadata = { title: "Política de privacidad · Renovo" };

export default function Page() {
  return <TextoLegal archivo="privacidad" />;
}
