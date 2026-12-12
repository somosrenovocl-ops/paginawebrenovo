import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SiteHeader from "@/components/SiteHeader";

export default function TextoLegal({ archivo }: { archivo: string }) {
  const texto = fs.readFileSync(path.join(process.cwd(), "docs/textos-legales", `${archivo}.md`), "utf8");
  return (
    <main className="min-h-svh bg-ink text-[#FBF2E0]">
      <SiteHeader />
      <article className="mx-auto max-w-[820px] px-5 pb-20 pt-6 text-[17px] leading-relaxed text-[#FBF2E0]/90 lg:px-10 lg:pt-12 lg:text-[18px]">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: (p) => <h1 className="font-display text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#FBF2E0] lg:text-[54px]" {...p} />,
            h2: (p) => <h2 className="mt-10 font-display text-[24px] font-bold text-[#FBF2E0] lg:text-[28px]" {...p} />,
            h3: (p) => <h3 className="mt-6 text-[19px] font-bold text-[#FBF2E0]" {...p} />,
            p: (p) => <p className="mt-4" {...p} />,
            em: (p) => <em className="text-[15px] not-italic text-[#FBF2E0]/60" {...p} />,
            strong: (p) => <strong className="font-semibold text-[#FBF2E0]" {...p} />,
            ul: (p) => <ul className="mt-4 list-disc space-y-2 pl-6" {...p} />,
            ol: (p) => <ol className="mt-4 list-decimal space-y-2 pl-6" {...p} />,
            a: ({ href = "", children }) =>
              href.startsWith("/") ? (
                <Link href={href} className="underline underline-offset-2 hover:opacity-70">{children}</Link>
              ) : (
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="underline underline-offset-2 hover:opacity-70">{children}</a>
              ),
            table: (p) => (
              <div className="mt-5 overflow-x-auto rounded-xl border border-[#FBF2E0]/20">
                <table className="w-full border-collapse text-left text-[15px] lg:text-[16px]" {...p} />
              </div>
            ),
            th: (p) => <th className="border-b border-[#FBF2E0]/20 bg-[#FBF2E0]/5 px-4 py-3 font-semibold text-[#FBF2E0]" {...p} />,
            td: (p) => <td className="border-b border-[#FBF2E0]/10 px-4 py-3 align-top" {...p} />,
            hr: () => <hr className="my-10 border-[#FBF2E0]/15" />,
          }}
        >
          {texto}
        </ReactMarkdown>
      </article>
    </main>
  );
}
