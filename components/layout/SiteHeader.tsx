'use client';

import * as React from 'react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Command, FileText } from 'lucide-react';
import { useLenis } from '@/components/motion/SmoothScrollProvider';
import { REDUCED_MOTION_QUERY } from '@/brand/motion.tokens';

gsap.registerPlugin(ScrollTrigger);

interface SiteHeaderProps {
  onOpenSearch?: () => void;
}

const DOCK_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#capabilities' },
  { label: 'SoWeBuild', href: '#sowebuild' },
  { label: 'Contact', href: '#contact' },
];

export function SiteHeader({ onOpenSearch }: SiteHeaderProps) {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useLenis();

  useEffect(() => {
    if (typeof window === 'undefined' || !progressRef.current) return;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleAnchorClick = (href: string) => {
    const el = document.querySelector(href);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Hairline Scroll Progress */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#A78BFA] pointer-events-none"
        aria-hidden="true"
      />

      {/* Floating Bottom Navigation Dock */}
      <header className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-20px)]">
        <nav
          aria-label="Primary dock navigation"
          className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 rounded-full bg-[#FAF8F5]/95 backdrop-blur-sm border border-[#E6DDF5] shadow-[0_12px_40px_-8px_rgba(20,14,36,0.16),0_0_0_1px_rgba(124,58,237,0.06)] overflow-x-auto no-scrollbar"
        >
          {/* Wordmark Home Pill */}
          <button
            type="button"
            onClick={scrollToTop}
            className="px-3 py-1.5 rounded-full font-sans font-extrabold text-sm tracking-[-0.04em] text-[#140E24] hover:bg-[#F3EEFF] transition-all duration-200 hover:-translate-y-0.5 shrink-0 cursor-pointer"
            title="Back to top"
          >
            Om<span className="text-[#7C3AED]">.</span>
          </button>

          <span className="w-px h-4 bg-[#E6DDF5] shrink-0" aria-hidden="true" />

          {/* Section Links */}
          {DOCK_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick(item.href);
              }}
              className="px-2.5 sm:px-3 py-1.5 rounded-full font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#554B66] hover:text-[#7C3AED] hover:bg-[#F3EEFF]/80 transition-all duration-200 hover:-translate-y-0.5 shrink-0"
            >
              {item.label}
            </a>
          ))}

          <span className="w-px h-4 bg-[#E6DDF5] shrink-0" aria-hidden="true" />

          {/* Command Palette */}
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white hover:bg-[#F3EEFF] border border-[#E6DDF5] font-mono text-[11px] text-[#554B66] hover:text-[#7C3AED] transition-all duration-200 hover:-translate-y-0.5 shrink-0 cursor-pointer"
              title="Open Command Palette (Ctrl+K / Cmd+K)"
            >
              <Command className="w-3 h-3 text-[#7C3AED]" />
              <span>K</span>
            </button>
          )}

          {/* Primary Resume CTA */}
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#140E24] hover:bg-[#7C3AED] text-[#FAF8F5] font-mono text-[11px] font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-xs shrink-0"
          >
            <FileText className="w-3 h-3 text-[#CEB5FD]" />
            <span>Resume</span>
          </Link>
        </nav>
      </header>
    </>
  );
}
