'use client';

import * as React from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { GlyphRing } from '@/components/home/GlyphRing';
import { useLenis } from '@/components/motion/SmoothScrollProvider';
import { REDUCED_MOTION_QUERY } from '@/brand/motion.tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const NAME_CHARS = Array.from('Om Thakur');

const HERO_BENCHMARKS = [
  {
    figure: '15m → 4s',
    label: 'Queue Sync Reduction (~99.5%)',
    detail: 'Replaced polling cron workflows with Flexbase asynchronous message queues at Sumeru.',
  },
  {
    figure: '~700 ms',
    label: 'GPU Voice Pipeline Turnaround',
    detail: 'Bidirectional Exotel WebSockets + Python Pipecat + self-hosted CUDA inference at Krishora.',
  },
  {
    figure: '< 10 ms',
    label: 'Stateless Edge SVG API',
    detail: 'Zero-database deterministic geometric asset generation running on Next.js Edge Runtime.',
  },
];

export function HeroSection({ children }: { children?: React.ReactNode }) {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const introLayerRef = React.useRef<HTMLDivElement | null>(null);
  const introCenterRef = React.useRef<HTMLDivElement | null>(null);
  const introCueRef = React.useRef<HTMLButtonElement | null>(null);
  const ringLayerRef = React.useRef<HTMLDivElement | null>(null);
  const ringHintRef = React.useRef<HTMLDivElement | null>(null);
  const nextSectionRef = React.useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = React.useState<'intro' | 'ring' | 'next'>('intro');
  const lenisRef = useLenis();

  useGSAP(
    () => {
      if (typeof window === 'undefined') return;
      const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
      if (reduced) {
        setPhase('next');
        if (nextSectionRef.current) gsap.set(nextSectionRef.current, { opacity: 1 });
        if (ringLayerRef.current) gsap.set(ringLayerRef.current, { opacity: 0.25, scale: 1 });
        return;
      }

      // 1. Opening entrance choreography
      const introTl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      introTl
        .fromTo(
          '[data-hero-char]',
          { yPercent: 118, rotateZ: 2.2 },
          { yPercent: 0, rotateZ: 0, duration: 1.0, stagger: 0.032 },
          0.05
        )
        .fromTo(
          '[data-hero-dot]',
          { scale: 0, yPercent: 35 },
          { scale: 1, yPercent: 0, duration: 0.75, ease: 'back.out(2.2)' },
          0.42
        )
        .fromTo(
          '[data-hero-rule]',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power3.inOut' },
          0.34
        )
        .fromTo(
          '[data-hero-sub]',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.08 },
          0.46
        )
        .fromTo(
          '[data-hero-cta]',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          0.62
        )
        .fromTo(
          '[data-hero-bench]',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          0.7
        )
        .fromTo(
          '[data-hero-cue]',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.84
        );

      gsap.fromTo(
        '[data-hero-cue-line]',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'power2.inOut',
          delay: 1.0,
        }
      );

      if (!stageRef.current) return;

      if (nextSectionRef.current) {
        gsap.set(nextSectionRef.current, { opacity: 0 });
      }

      // 2. Pinned portal scroll timeline
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=150%',
          pin: true,
          anticipatePin: 1,
          scrub: 0.35,
          onUpdate: (self) => {
            if (self.progress >= 0.72) {
              setPhase('next');
            } else if (self.progress >= 0.24) {
              setPhase('ring');
            } else {
              setPhase('intro');
            }
          },
        },
      });

      if (introCueRef.current) {
        scrollTl.to(introCueRef.current, { opacity: 0, y: -18, ease: 'power1.out', duration: 0.16 }, 0);
      }

      if (introCenterRef.current) {
        scrollTl.to(
          introCenterRef.current,
          {
            scale: 1.15,
            y: -28,
            opacity: 0,
            ease: 'power2.in',
            duration: 0.28,
          },
          0.02
        );
      }

      if (ringLayerRef.current) {
        scrollTl.fromTo(
          ringLayerRef.current,
          { opacity: 0.22, scale: 0.94 },
          { opacity: 1, scale: 1, ease: 'power2.out', duration: 0.24 },
          0.04
        );

        scrollTl.to(
          ringLayerRef.current,
          { scale: 2.2, opacity: 0, ease: 'power2.in', duration: 0.28 },
          0.54
        );
      }

      if (ringHintRef.current) {
        scrollTl.fromTo(
          ringHintRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, ease: 'power2.out', duration: 0.08 },
          0.28
        );
        scrollTl.to(
          ringHintRef.current,
          { opacity: 0, y: -8, ease: 'power1.in', duration: 0.08 },
          0.52
        );
      }

      if (nextSectionRef.current) {
        scrollTl.fromTo(
          nextSectionRef.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, ease: 'power2.out', duration: 0.28 },
          0.72
        );
      }
    },
    { scope: stageRef }
  );

  const scrollToRing = () => {
    const targetY = window.innerHeight * 0.72;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={stageRef} id="hero" className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#FAF8F5]">
      {/* Next Section Cross-Fades In Cleanly at Full Scale */}
      {children && (
        <div
          ref={nextSectionRef}
          className={`relative w-full will-change-transform ${
            phase === 'next' ? 'pointer-events-auto z-30' : 'pointer-events-none z-10'
          }`}
        >
          {children}
        </div>
      )}

      {/* Pinned 100dvh Overlay for Intro + Interactive GlyphRing */}
      <div
        className={`absolute inset-x-0 top-0 h-[100dvh] w-full overflow-hidden swb-grid-bg ${
          phase === 'next' ? 'pointer-events-none z-10' : 'z-20'
        }`}
      >
        {/* Background -> Full-Focus -> Deep Center-Zoom GlyphRing */}
        <div
          ref={ringLayerRef}
          aria-label="Interactive portfolio navigation rings"
          className={`absolute inset-0 h-full w-full origin-center will-change-transform ${
            phase === 'ring' ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
          }`}
          style={{ opacity: 0.22, transform: 'scale(0.9)' }}
        >
          <GlyphRing active={phase !== 'next'} />
        </div>

        {/* Soft Centered Alabaster Vignette during Intro */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            phase === 'intro' ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 68% 62% at 50% 48%, rgba(250, 248, 245, 0.95) 0%, rgba(250, 248, 245, 0.76) 58%, rgba(250, 248, 245, 0) 100%)',
          }}
        />

        {/* Subtle Top-Right Hint when GlyphRing is active */}
        <div
          ref={ringHintRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-6 right-6 z-30 hidden items-center gap-2 rounded-full border border-[#E6DDF5] bg-[#FAF8F5]/88 px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#8A7FA0] uppercase backdrop-blur-md sm:inline-flex"
          style={{ opacity: 0 }}
        >
          <span>Click any orbiting word or scroll to enter</span>
          <span className="text-[#7C3AED]">&darr;</span>
        </div>

        {/* Intro Layer */}
        <div
          ref={introLayerRef}
          className={`relative flex h-full w-full flex-col items-center justify-center px-4 sm:px-6 lg:px-10 pb-14 ${
            phase === 'intro' ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
          }`}
        >
          <div
            ref={introCenterRef}
            className="w-full max-w-5xl mx-auto text-center flex flex-col items-center will-change-transform"
          >
            {/* Wordmark */}
            <h1 className="font-sans font-extrabold text-[clamp(3.2rem,8.5vw,6.4rem)] leading-[0.98] tracking-[-0.045em] text-[#140E24] select-text">
              <span className="inline-flex overflow-hidden py-1">
                {NAME_CHARS.map((ch, idx) => (
                  <span key={idx} data-hero-char className="inline-block will-change-transform">
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
                <span data-hero-dot className="inline-block text-[#7C3AED] will-change-transform" aria-hidden="true">
                  .
                </span>
              </span>
            </h1>

            {/* Violet Gradient Rule */}
            <div
              data-hero-rule
              className="h-[2px] w-40 sm:w-56 my-5 origin-center rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, #7C3AED 35%, #9333EA 65%, transparent 100%)',
              }}
            />

            {/* Subheading */}
            <p
              data-hero-sub
              className="font-serif italic text-2xl sm:text-3xl md:text-[2.1rem] text-[#7C3AED] leading-snug tracking-[-0.01em]"
            >
              Backend &amp; Distributed Systems Engineer
            </p>

            <p data-hero-sub className="mt-2.5 max-w-xl text-sm sm:text-base text-[#554B66] leading-relaxed">
              Architecting sub-10 ms Edge APIs, ~700 ms CUDA voice pipelines, and resilient PostgreSQL
              systems in Mumbai — and leading digital engineering at{' '}
              <a
                href="https://sowebuild.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#140E24] underline decoration-[#7C3AED]/45 underline-offset-4 hover:text-[#7C3AED] transition-colors"
              >
                SoWeBuild.in
              </a>
              .
            </p>

            {/* Primary Actions */}
            <div data-hero-cta className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('#work')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#140E24] text-[#FAF8F5] hover:bg-[#7C3AED] font-sans text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow-[0_10px_32px_-4px_rgba(124,58,237,0.35)] cursor-pointer"
              >
                <span>Explore Systems</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/90 hover:bg-[#F3EEFF] text-[#140E24] border border-[#E6DDF5] hover:border-[#7C3AED]/40 font-sans text-sm font-semibold transition-all duration-300 shadow-xs"
              >
                <FileText className="w-4 h-4 text-[#7C3AED]" />
                <span>Resume / CV</span>
              </Link>
            </div>

            {/* Verified Production Benchmarks Strip on Landing Screen */}
            <div
              data-hero-bench
              className="mt-8 sm:mt-10 w-full rounded-2xl bg-white/95 border border-[#E6DDF5] shadow-[0_2px_6px_rgba(20,14,36,0.04)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6DDF5] text-left"
            >
              {HERO_BENCHMARKS.map((item) => (
                <div key={item.figure} className="p-4 sm:p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif italic text-2xl sm:text-3xl text-[#7C3AED] tracking-tight leading-none">
                      {item.figure}
                    </span>
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#8A7FA0]">
                      Verified
                    </span>
                  </div>
                  <p className="mt-2 font-sans font-bold text-xs sm:text-sm text-[#140E24]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs text-[#554B66] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll Cue */}
          <button
            ref={introCueRef}
            type="button"
            data-hero-cue
            onClick={scrollToRing}
            aria-label="Scroll into Glyph Ring"
            className="hidden sm:flex absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[#8A7FA0] hover:text-[#7C3AED] transition-colors cursor-pointer"
          >
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em]">
              Scroll into Ring
            </span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </div>
  );
}
