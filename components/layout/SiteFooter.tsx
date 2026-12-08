import Link from 'next/link';
import { Github, Linkedin, Twitter, ArrowUpRight, Mail } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="bg-[#F4F1EA] border-t border-[#E6DDF5] text-[#140E24] pt-16 pb-24 px-4 sm:px-6 lg:px-10 xl:px-14"
    >
      <div className="w-full max-w-[1680px] 2xl:max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E6DDF5]">
          {/* Identity & Philosophy */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="font-sans font-extrabold text-2xl tracking-[-0.04em] text-[#140E24] inline-block"
            >
              Om Thakur<span className="text-[#7C3AED]">.</span>
            </Link>
            <p className="text-sm text-[#554B66] leading-relaxed max-w-md">
              Backend &amp; Distributed Systems Engineer in Mumbai and Founder of{' '}
              <a
                href="https://sowebuild.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7C3AED] hover:underline"
              >
                SoWeBuild.in
              </a>
              . Building deterministic systems, low-latency pipelines, and resilient cloud software.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E6DDF5]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="font-mono text-[11px] font-semibold text-[#554B66]">
                Mumbai, IN · IST (UTC+5:30)
              </span>
            </div>
          </div>

          {/* Navigation & Resources */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#554B66] block">
              Resources &amp; Discovery
            </span>
            <ul className="space-y-2 text-sm text-[#554B66]">
              <li>
                <Link
                  href="/resume"
                  className="font-semibold text-[#140E24] hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1"
                >
                  <span>Resume / Curriculum Vitae</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7C3AED]" />
                </Link>
              </li>
              <li>
                <a
                  href="https://sowebuild.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1"
                >
                  <span>SoWeBuild Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://sowebuild.in/founder"
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1"
                >
                  <span>Founder Profile (SoWeBuild)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://blogs.omthakur.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1"
                >
                  <span>GitFool Tech Blog</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li className="pt-1 flex flex-wrap gap-3 font-mono text-xs text-[#554B66]">
                <a href="/llms.txt" className="py-1.5 inline-block hover:text-[#7C3AED]">llms.txt</a>
                <a href="/llms-full.txt" className="py-1.5 inline-block hover:text-[#7C3AED]">llms-full.txt</a>
                <a href="/okf/index.md" className="py-1.5 inline-block hover:text-[#7C3AED]">okf/index.md</a>
                <a href="/.well-known/ai-catalog.json" className="py-1.5 inline-block hover:text-[#7C3AED]">ai-catalog.json</a>
                <a href="/sitemap.xml" className="py-1.5 inline-block hover:text-[#7C3AED]">sitemap.xml</a>
              </li>
            </ul>
          </div>

          {/* Social & Direct Contact */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#554B66] block">
              Connect
            </span>
            <a
              href="mailto:omthakur2366@gmail.com"
              className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-[#140E24] hover:text-[#7C3AED] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#7C3AED]" />
              <span>omthakur2366@gmail.com</span>
            </a>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://github.com/MonsterFlick"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-white border border-[#E6DDF5] text-[#554B66] hover:text-[#7C3AED] hover:border-[#7C3AED]/40 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/omthakur2366"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-white border border-[#E6DDF5] text-[#554B66] hover:text-[#7C3AED] hover:border-[#7C3AED]/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/omthakur2366"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="p-2.5 rounded-xl bg-white border border-[#E6DDF5] text-[#554B66] hover:text-[#7C3AED] hover:border-[#7C3AED]/40 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#554B66]">
          <p>© {new Date().getFullYear()} Om Thakur. All rights reserved.</p>
          <p>Built with Next.js, GSAP &amp; Lenis · SoWeBuild Design System v2.0</p>
        </div>
      </div>
    </footer>
  );
}
