'use client';

import * as React from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { CAREER_CHRONOLOGY } from '@/data/portfolio-data';
import { REDUCED_MOTION_QUERY } from '@/brand/motion.tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ExperienceSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const progressBarRef = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

      const mm = gsap.matchMedia();

      // Desktop: Pinned Horizontal Scroll Track
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 112);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-20 lg:py-0 lg:min-h-[100dvh] flex flex-col justify-center bg-[#F4F1EA] border-y border-[#E6DDF5] overflow-hidden"
    >
      <div className="w-full max-w-[1680px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 mb-8 lg:mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
              02 · Career Chronology
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.035em] text-[#140E24]">
              Engineering Experience
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A7FA0]">
              Scroll horizontally &rarr;
            </span>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#140E24] hover:bg-[#7C3AED] text-white font-mono text-xs font-semibold transition-colors"
            >
              <span>Full CV &amp; 2-Page PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Desktop Horizontal Progress Track */}
        <div className="hidden lg:block mt-6 h-[2px] w-full bg-[#E6DDF5] rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#7C3AED]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>

      {/* Horizontal Cards Track (Desktop) / Vertical Stack (Mobile) */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 lg:w-max will-change-transform"
        >
          {CAREER_CHRONOLOGY.map((job, idx) => (
            <article
              key={`${job.company}-${job.period}`}
              className="w-full lg:w-[680px] xl:w-[740px] shrink-0 p-7 sm:p-9 rounded-3xl bg-white border border-[#E6DDF5] shadow-[0_2px_6px_rgba(20,14,36,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#7C3AED]">
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    <span className="text-[#8A7FA0]">/</span>
                    <span>{job.period}</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E6DDF5] font-mono text-[11px] font-semibold text-[#554B66]">
                    {job.classification}
                  </span>
                </div>

                <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#140E24] tracking-[-0.02em]">
                  {job.role}
                </h3>
                <p className="mt-1 font-serif italic text-xl text-[#554B66]">
                  {job.company} ·{' '}
                  <span className="not-italic font-mono text-xs text-[#8A7FA0]">{job.location}</span>
                </p>

                <ul className="mt-5 space-y-2.5 text-sm sm:text-[15px] text-[#554B66] leading-relaxed">
                  {job.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7C3AED] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0EAF9] flex flex-wrap gap-1.5">
                {job.techUsed.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E6DDF5] font-mono text-[11px] text-[#554B66]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
