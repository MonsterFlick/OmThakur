'use client';

import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award } from 'lucide-react';
import { SKILL_SPECIMENS, ENGINEERING_FAQS, ACADEMIC_HONORS, ARCHITECTURE_BENCHMARKS } from '@/data/portfolio-data';
import { REDUCED_MOTION_QUERY, SCROLL_TRIGGERS } from '@/brand/motion.tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CapabilitiesFaqSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

      gsap.fromTo(
        '[data-cap-block]',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: SCROLL_TRIGGERS.revealStart,
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 bg-[#FAF8F5]"
    >
      <div className="w-full max-w-[1680px] 2xl:max-w-[1800px] mx-auto space-y-20">
        {/* Technical Capabilities Matrix */}
        <div>
          <div className="space-y-3 max-w-2xl mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
              04 · Systems &amp; Stack
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.035em] text-[#140E24]">
              Technical Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_SPECIMENS.map((skill) => (
              <div
                key={skill.name}
                data-cap-block
                className="p-6 rounded-2xl bg-white border border-[#E6DDF5] hover:border-[#7C3AED]/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-sans font-bold text-base text-[#140E24]">{skill.name}</h3>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#7C3AED]">
                    {skill.experience}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#554B66] leading-relaxed">
                  {skill.specimenNote}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Distinction */}
        <div data-cap-block className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACADEMIC_HONORS.map((honor) => (
            <div
              key={honor.id}
              className="p-6 rounded-2xl bg-[#F4F1EA] border border-[#E6DDF5] flex items-start gap-4"
            >
              <div className="p-2.5 rounded-xl bg-white border border-[#E6DDF5] text-[#7C3AED] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C3AED]">
                  {honor.date} · {honor.badge}
                </span>
                <h3 className="mt-1 font-sans font-bold text-base text-[#140E24]">
                  {honor.title}
                </h3>
                <p className="text-xs font-mono text-[#8A7FA0] mt-0.5">{honor.organization}</p>
                <p className="mt-2 text-sm text-[#554B66] leading-relaxed">{honor.description}</p>
                {honor.link && (
                  <a
                    href={honor.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 font-mono text-xs font-semibold text-[#7C3AED] hover:underline"
                  >
                    {honor.linkText || 'Verify'} ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Production Architecture Benchmark Table (AEO / GEO Extractable Table) */}
        <div data-cap-block>
          <div className="space-y-2.5 mb-6 max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
              Architecture Benchmarks
            </span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-4xl tracking-[-0.03em] text-[#140E24]">
              Conventional Bottlenecks vs. Engineered Outcomes
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white border border-[#E6DDF5] shadow-[0_1px_3px_rgba(20,14,36,0.04)]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E6DDF5] bg-[#F4F1EA]/70 font-mono text-[11px] uppercase tracking-wider text-[#554B66]">
                  <th scope="col" className="py-3.5 px-5 font-bold">Domain</th>
                  <th scope="col" className="py-3.5 px-5 font-bold">Bottleneck</th>
                  <th scope="col" className="py-3.5 px-5 font-bold">Engineered Solution</th>
                  <th scope="col" className="py-3.5 px-5 font-bold">Measured Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAF9]">
                {ARCHITECTURE_BENCHMARKS.map((row) => (
                  <tr key={row.domain} className="hover:bg-[#FAF8F5] transition-colors">
                    <td className="py-4 px-5 font-sans font-bold text-[#140E24] whitespace-nowrap">
                      {row.domain}
                    </td>
                    <td className="py-4 px-5 text-[#554B66]">{row.conventionalApproach}</td>
                    <td className="py-4 px-5 text-[#140E24] font-medium">{row.engineeredArchitecture}</td>
                    <td className="py-4 px-5 font-mono text-xs font-bold text-[#7C3AED]">
                      {row.measuredOutcome}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Engineering FAQ (AEO / GEO Structured Q&A — 100% Visible for Search & AI Engines) */}
        <div data-cap-block>
          <div className="space-y-3 mb-8 max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
              05 · Identity, Architecture &amp; FAQ
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#140E24]">
              Who is Om Thakur? &amp; Engineering Q&amp;A
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ENGINEERING_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="p-6 rounded-2xl bg-white border border-[#E6DDF5] hover:border-[#7C3AED]/40 transition-colors space-y-2.5"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#7C3AED] block">
                  {faq.category}
                </span>
                <h3 className="font-sans font-bold text-base text-[#140E24] leading-snug">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#554B66] leading-relaxed">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
