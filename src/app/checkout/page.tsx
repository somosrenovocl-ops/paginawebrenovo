import type { Metadata } from "next";
import Link from "next/link";
import Checkout from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Finaliza tu compra · Renovo",
};

export default function CheckoutPage() {
  return (
    <main className="min-h-svh bg-ink text-[#FBF2E0]">
      {/* Cabecera simple: solo el logo, para no distraer al pagar */}
      <header className="mx-5 border-b border-[#FBF2E0]/50 pb-3 pt-5 lg:mx-6">
        <Link href="/" className="font-display text-[30px] font-black leading-none tracking-tight text-white lg:text-[38px]">
          renovo
        </Link>
      </header>
      <Checkout />
    </main>
  );
}
