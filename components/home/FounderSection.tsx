'use client';

import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Layers, ShieldCheck, Zap } from 'lucide-react';
import { REDUCED_MOTION_QUERY, SCROLL_TRIGGERS } from '@/brand/motion.tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FounderSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: SCROLL_TRIGGERS.revealStart,
          once: true,
        },
        defaults: { ease: 'expo.out' },
      });

      tl.fromTo(
        '[data-swb-aura]',
        { scale: 0.65, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.1 }
      )
        .fromTo(
          '[data-swb-blade-1]',
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.08
        )
        .fromTo(
          '[data-swb-blade-2]',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          0.18
        )
        .fromTo(
          '[data-swb-copy]',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          0.14
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="sowebuild"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 bg-[#FAF8F5] border-t border-[#E6DDF5] overflow-hidden"
    >
      <div className="w-full max-w-[1680px] 2xl:max-w-[1800px] mx-auto">
        <div className="relative rounded-3xl bg-white border border-[#E6DDF5] p-8 sm:p-12 lg:p-16 shadow-[0_2px_6px_rgba(20,14,36,0.04),0_14px_36px_-6px_rgba(109,40,217,0.10)] overflow-hidden">
          {/* Soft Violet Aura */}
          <div
            data-swb-aura
            className="pointer-events-none absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(124, 58, 237, 0.14) 0%, rgba(147, 51, 234, 0.04) 48%, transparent 72%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Official SoWeBuild 2-Blade Animated Emblem */}
            <div className="lg:col-span-4 flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDF5]">
                <svg
                  viewBox="0 0 64 64"
                  width="64"
                  height="64"
                  fill="none"
                  aria-label="SoWeBuild Emblem"
                >
                  <defs>
                    <linearGradient id="swb-b1" x1="10" y1="6" x2="46" y2="58" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#9333EA" />
                      <stop offset="52%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#5B21B6" />
                    </linearGradient>
                    <linearGradient id="swb-b2" x1="27" y1="28" x2="54" y2="58" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#A78BFA" />
                      <stop offset="55%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#4C1D95" />
                    </linearGradient>
                    <linearGradient id="swb-bevel" x1="34" y1="7" x2="12" y2="57" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
                    </linearGradient>
                  </defs>
                  <path
                    data-swb-blade-1
                    d="M 32.46 8.01 Q 33.35 6.00 35.55 6.00 L 44.15 6.00 Q 46.35 6.00 45.46 8.01 L 24.24 55.99 Q 23.35 58.00 21.15 58.00 L 12.55 58.00 Q 10.35 58.00 11.24 55.99 Z"
                    fill="url(#swb-b1)"
                  />
                  <path
                    data-swb-blade-1
                    d="M 33.47 7.93 Q 33.80 7.20 34.60 7.20 L 35.70 7.20 Q 36.50 7.20 36.17 7.93 L 14.73 56.07 Q 14.40 56.80 13.60 56.80 L 12.50 56.80 Q 11.70 56.80 12.03 56.07 Z"
                    fill="url(#swb-bevel)"
                  />
                  <path
                    data-swb-blade-2
                    d="M 39.73 30.01 Q 40.62 28.00 42.82 28.00 L 51.42 28.00 Q 53.62 28.00 52.73 30.01 L 41.24 55.99 Q 40.35 58.00 38.15 58.00 L 29.55 58.00 Q 27.35 58.00 28.24 55.99 Z"
                    fill="url(#swb-b2)"
                  />
                </svg>

                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] block">
                    Founder &amp; Principal
                  </span>
                  <span className="font-sans font-extrabold text-2xl tracking-[-0.04em] text-[#140E24]">
                    SoWeBuild<span className="text-[#7C3AED]">.</span>
                  </span>
                </div>
              </div>

              <p data-swb-copy className="font-serif italic text-xl sm:text-2xl text-[#554B66] leading-snug">
                “Engineered from zero to production.”
              </p>

              <div data-swb-copy className="flex flex-wrap items-center gap-3">
                <a
                  href="https://sowebuild.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-sans text-sm font-semibold transition-all shadow-[0_10px_32px_-4px_rgba(124,58,237,0.32)]"
                >
                  <span>Visit SoWeBuild.in</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="https://sowebuild.in/founder"
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF8F5] hover:bg-[#F3EEFF] border border-[#E6DDF5] text-[#140E24] font-mono text-xs font-semibold transition-colors"
                >
                  <span>Founder Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7C3AED]" />
                </a>
              </div>
            </div>

            {/* Studio Story & Pillars */}
            <div className="lg:col-span-8 space-y-6">
              <div data-swb-copy className="space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
                  01 · Digital Engineering Studio
                </span>
                <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#140E24] leading-tight">
                  Founder of SoWeBuild — Shipping High-Craft Web Platforms &amp; Custom Software
                </h2>
                <p className="text-base text-[#554B66] leading-relaxed">
                  Alongside my backend engineering work, I founded <strong>SoWeBuild</strong> (
                  <a
                    href="https://sowebuild.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7C3AED] font-semibold hover:underline"
                  >
                    sowebuild.in
                  </a>
                  ), a digital engineering studio where we architect, design, and ship edge-native
                  Next.js platforms, digital commerce entitlement systems, offline-first desktop/mobile
                  tools, and deterministic AI workflows directly for founders and businesses.
                </p>
              </div>

              <div data-swb-copy className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDF5] space-y-1.5">
                  <Zap className="w-4 h-4 text-[#7C3AED]" />
                  <h3 className="font-sans font-bold text-sm text-[#140E24]">Edge Web &amp; SaaS</h3>
                  <p className="text-xs text-[#554B66] leading-relaxed">
                    60fps Next.js App Router, Cloudflare Workers, and sub-30 ms TTFB architectures.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDF5] space-y-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#7C3AED]" />
                  <h3 className="font-sans font-bold text-sm text-[#140E24]">Secure Commerce</h3>
                  <p className="text-xs text-[#554B66] leading-relaxed">
                    Dual HMAC-SHA256 webhook verification &amp; AES-256-GCM digital asset delivery.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDF5] space-y-1.5">
                  <Layers className="w-4 h-4 text-[#7C3AED]" />
                  <h3 className="font-sans font-bold text-sm text-[#140E24]">AI &amp; Automation</h3>
                  <p className="text-xs text-[#554B66] leading-relaxed">
                    Structured LLM pipelines, Qdrant retrieval, and custom business workflow agents.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
