import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, FolderGit2, HelpCircle, Terminal } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Om Thakur",
  description:
    "The requested page or architectural blueprint could not be located. Return to Om Thakur's backend & distributed systems portfolio or resume.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#FAF8F5] text-[#140E24] font-sans flex flex-col justify-between px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="w-full max-w-3xl mx-auto my-auto">
        <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#E6DDF5] shadow-[0_2px_6px_rgba(20,14,36,0.04)] relative overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#A78BFA] absolute top-0 left-0 right-0" />

          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#7C3AED] font-semibold mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>HTTP 404 · Unindexed Coordinate</span>
          </div>

          <h1 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#140E24] tracking-tight">
            Page Not Found<span className="text-[#7C3AED]">.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#554B66] mt-3 leading-relaxed max-w-xl">
            The route you requested does not correspond to an active page or blueprint in Om Thakur&apos;s
            engineering portfolio. Use the verified coordinates below to navigate directly to the
            live systems archive, capabilities, or curriculum vitae.
          </p>

          <nav aria-label="404 Recovery Navigation" className="grid sm:grid-cols-2 gap-3 mt-8">
            <Link
              href="/"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-[#140E24] text-[#FAF8F5] hover:bg-[#7C3AED] transition-colors text-xs sm:text-sm font-mono font-semibold"
            >
              <ArrowLeft className="w-4 h-4 text-[#CEB5FD] shrink-0" />
              <span>Return to Portfolio Home (/)</span>
            </Link>

            <Link
              href="/resume"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DDF5] hover:border-[#7C3AED] text-[#140E24] transition-colors text-xs sm:text-sm font-mono font-semibold"
            >
              <FileText className="w-4 h-4 text-[#7C3AED] shrink-0" />
              <span>View Resume &amp; CV (/resume)</span>
            </Link>

            <Link
              href="/#work"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DDF5] hover:border-[#7C3AED] text-[#140E24] transition-colors text-xs sm:text-sm font-mono font-semibold"
            >
              <FolderGit2 className="w-4 h-4 text-[#7C3AED] shrink-0" />
              <span>Selected Work (/#work)</span>
            </Link>

            <Link
              href="/#capabilities"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DDF5] hover:border-[#7C3AED] text-[#140E24] transition-colors text-xs sm:text-sm font-mono font-semibold"
            >
              <HelpCircle className="w-4 h-4 text-[#7C3AED] shrink-0" />
              <span>Capabilities &amp; FAQ (/#capabilities)</span>
            </Link>
          </nav>

          <div className="mt-8 pt-4 border-t border-[#E6DDF5] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#554B66]">
            <span>Agent &amp; Crawler Discovery:</span>
            <div className="flex flex-wrap items-center gap-4">
              <a href="/llms.txt" className="hover:text-[#7C3AED] underline">
                /llms.txt
              </a>
              <a href="/llms-full.txt" className="hover:text-[#7C3AED] underline">
                /llms-full.txt
              </a>
              <a href="/okf/index.md" className="hover:text-[#7C3AED] underline">
                /okf/index.md
              </a>
              <a href="/sitemap.xml" className="hover:text-[#7C3AED] underline">
                /sitemap.xml
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
