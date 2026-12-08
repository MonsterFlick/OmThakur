'use client';

import * as React from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileCode2,
  Lock,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PROJECTS, type Project } from '@/data/portfolio-data';

interface SelectedWorkSectionProps {
  onInspectProject: (project: Project) => void;
}

function FlagshipVisual({ project }: { project: Project }) {
  if (project.id === 'sowebuild-store' || project.id === 'digital-commerce') {
    return (
      <div className="w-full rounded-2xl bg-gradient-to-br from-[#F3EEFF] via-[#FAF8F5] to-[#F4F1EA] border border-[#E6DDF5] p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-[#E6DDF5] pb-3 mb-3.5">
          <span className="inline-flex items-center gap-2 font-sans text-xs font-bold text-[#140E24]">
            <Lock className="w-3.5 h-3.5 text-[#7C3AED]" />
            Dual-Verification Checkout &amp; Vault
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] font-mono text-[10px] font-bold text-[#059669]">
            AES-256-GCM
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { step: '01', title: 'Sync Razorpay API', sub: 'Order Confirmed' },
            { step: '02', title: 'HMAC-SHA256', sub: 'Webhook Verified' },
            { step: '03', title: 'Encrypted Asset', sub: 'SHA-256 + IV' },
          ].map((item) => (
            <div key={item.step} className="p-3 rounded-xl bg-white border border-[#E6DDF5]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#7C3AED]">{item.step}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
              </div>
              <div className="mt-1.5 font-sans text-xs font-bold text-[#140E24]">{item.title}</div>
              <div className="font-mono text-[10px] text-[#8A7FA0]">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-[#F3EEFF] via-[#FAF8F5] to-[#F4F1EA] border border-[#E6DDF5] p-5 sm:p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-xs font-bold text-[#140E24]">
          Stateless Vector Synthesis · Edge Runtime
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E6DDF5] font-mono text-[10px] font-bold text-[#7C3AED]">
          &lt; 10 ms
        </span>
      </div>
      <div className="rounded-xl bg-white border border-[#E6DDF5] px-4 py-2 overflow-hidden">
        <svg viewBox="0 0 480 104" className="w-full h-24" fill="none" aria-hidden="true">
          <path d="M0 78 Q 120 12, 240 58 T 480 34" stroke="#7C3AED" strokeWidth="2.2" />
          <path d="M0 90 Q 120 30, 240 74 T 480 52" stroke="#A78BFA" strokeWidth="1.5" />
          <path d="M0 62 Q 120 0, 240 42 T 480 20" stroke="#CEB5FD" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="120" cy="40" r="4.5" fill="#7C3AED" />
          <circle cx="240" cy="58" r="5" fill="#140E24" />
          <circle cx="360" cy="46" r="4.5" fill="#7C3AED" />
        </svg>
      </div>
    </div>
  );
}

function getCategoryIcon(id: string) {
  if (id === 'agni') return Sparkles;
  if (id === 'fin-read') return Smartphone;
  return FileCode2;
}

export function SelectedWorkSection({ onInspectProject }: SelectedWorkSectionProps) {
  const featured = PROJECTS.slice(0, 2);
  const secondary = PROJECTS.slice(2);

  return (
    <section
      id="work"
      className="relative min-h-[100dvh] flex flex-col justify-center py-16 sm:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 bg-[#FAF8F5]"
    >
      <div className="w-full max-w-[1680px] 2xl:max-w-[1800px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E6DDF5] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED]">
              01 · Selected Work
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] tracking-[-0.035em] text-[#140E24] leading-[1.04]">
              Crafted in production.{' '}
              <span className="font-serif italic font-normal text-[#7C3AED]">
                Built to scale.
              </span>
            </h2>
          </div>

          <a
            href="https://github.com/MonsterFlick"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F3EEFF] border border-[#E6DDF5] font-mono text-xs font-semibold text-[#140E24] hover:text-[#7C3AED] transition-colors self-start md:self-auto"
          >
            <span>github.com/MonsterFlick</span>
            <ArrowUpRight className="w-4 h-4 text-[#7C3AED]" />
          </a>
        </div>

        {/* Top Row: 2 Flagship Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
          {featured.map((project, idx) => (
            <article
              key={project.id}
              className="group rounded-3xl bg-white border border-[#E6DDF5] p-6 sm:p-8 shadow-[0_2px_6px_rgba(20,14,36,0.04)] hover:border-[#7C3AED]/45 hover:shadow-[0_14px_36px_-6px_rgba(109,40,217,0.12)] transition-all duration-300 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                    0{idx + 1} · {project.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E6DDF5] font-mono text-[10px] font-semibold text-[#554B66]">
                    {project.edition}
                  </span>
                </div>

                <FlagshipVisual project={project} />

                <div>
                  <h3 className="font-sans font-extrabold text-2xl sm:text-[1.65rem] text-[#140E24] tracking-[-0.025em] group-hover:text-[#7C3AED] transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#554B66] leading-relaxed">
                    {project.purpose}
                  </p>
                </div>

                {/* Metrics & Stack */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#F0EAF9]">
                  {project.stats.slice(0, 3).map((st) => (
                    <div key={st.label}>
                      <div className="font-mono text-xs sm:text-sm font-bold text-[#140E24] truncate">
                        {st.value}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#8A7FA0] truncate">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E6DDF5] font-mono text-[11px] text-[#554B66]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0EAF9] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onInspectProject(project)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#140E24] hover:bg-[#7C3AED] text-white font-mono text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#CEB5FD]" />
                  <span>Inspect Blueprint</span>
                </button>

                <div className="flex items-center gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source code for ${project.name}`}
                      className="font-mono text-xs font-semibold text-[#554B66] hover:text-[#7C3AED] inline-flex items-center gap-1"
                    >
                      <span>Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live deployment for ${project.name}`}
                    className="font-mono text-xs font-bold text-[#7C3AED] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Row: 3 Secondary Bento Cards */}
        <div className="mt-6 lg:mt-7 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {secondary.map((project, idx) => {
            const Icon = getCategoryIcon(project.id);
            return (
              <article
                key={project.id}
                className="group rounded-3xl bg-white border border-[#E6DDF5] p-6 sm:p-7 shadow-[0_2px_6px_rgba(20,14,36,0.04)] hover:border-[#7C3AED]/45 hover:shadow-[0_14px_36px_-6px_rgba(109,40,217,0.10)] transition-all duration-300 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#7C3AED]">
                      <Icon className="w-3.5 h-3.5" />
                      0{idx + 3} · {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#8A7FA0]">{project.edition}</span>
                  </div>

                  <div>
                    <h3 className="font-sans font-extrabold text-xl text-[#140E24] tracking-[-0.02em] group-hover:text-[#7C3AED] transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#554B66] leading-relaxed">
                      {project.purpose}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#F0EAF9]">
                    {project.stats.slice(0, 2).map((st) => (
                      <div key={st.label}>
                        <div className="font-mono text-xs font-bold text-[#140E24] truncate">
                          {st.value}
                        </div>
                        <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#8A7FA0] truncate">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E6DDF5] font-mono text-[11px] text-[#554B66]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F0EAF9] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onInspectProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#140E24] hover:bg-[#7C3AED] text-white font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5 text-[#CEB5FD]" />
                    <span>Blueprint</span>
                  </button>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-bold text-[#7C3AED] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
