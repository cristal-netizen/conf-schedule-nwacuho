import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Conference2027Layout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#F7F8F5]">
      {children}
      <footer aria-label="2027 conference app footer" className="border-t border-[#DCE6E0]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm text-slate-600">
          <div>
            <p>NWACUHO Conference Companion · 2027 Vancouver</p>
            <a href="https://crowandcoil.com/" className="mt-2 inline-flex min-h-11 items-center gap-3 rounded-lg text-xs">
              <Image
                src="/branding/crow-and-coil-logo.webp"
                alt=""
                width={40}
                height={40}
                unoptimized
                className="h-10 w-10 shrink-0 rounded-md"
              />
              <span>
                Built by Cristal P. Visser · CristalOS by{" "}
                <span className="font-semibold text-[#1F443E] underline underline-offset-4">Crow &amp; Coil Studio</span>
              </span>
            </a>
          </div>
          <a href="https://nwacuho.org/page/AnnualConference" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-[#1F443E]">
            NWACUHO official website <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
