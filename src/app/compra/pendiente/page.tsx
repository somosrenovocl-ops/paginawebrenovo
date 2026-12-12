import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import ResultadoCompra from "@/components/ResultadoCompra";

export const metadata: Metadata = { title: "Tu compra · Renovo", robots: { index: false } };

export default function Page() {
  return (
    <main className="min-h-svh bg-ink text-[#FBF2E0]">
      <header className="mx-5 border-b border-[#FBF2E0]/50 pb-3 pt-5 lg:mx-6">
        <Link href="/" className="font-display text-[30px] font-black leading-none tracking-tight text-white lg:text-[38px]">
          renovo
        </Link>
      </header>
      <Suspense>
        <ResultadoCompra inicial="pendiente" />
      </Suspense>
    </main>
  );
}
