'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
} from 'lucide-react';

export function ResumeView() {
  const [copied, setCopied] = useState(false);

  const plainTextResume = `OM THAKUR
Backend Engineer · Mumbai, India
TEL: +91 7756898550 | MAIL: omthakur2366@gmail.com
GIT: https://github.com/MonsterFlick | WEB: https://omthakur.in

PROFESSIONAL SUMMARY
Backend & Distributed Systems Engineer, Software Engineer at Krishora Technologies, and Founder of SoWeBuild (sowebuild.in). Reduced a data synchronization workflow from 15 minutes to 4 seconds by replacing cron polling with message-queue processing, and took part in the root cause analysis of a production database outage. Experience spans low-latency WebSocket pipelines, offline-first background services, role-based access control, payment-webhook verification, and self-hosted infrastructure, built mainly with TypeScript, Python, and PostgreSQL.

KEY METRICS
- 15 min -> 4 s: Sync time after replacing cron polling with a message queue (~99.5% reduction)
- ~700 ms: Turnaround of a Python WebSocket pipeline on self-hosted GPUs
- < 10 ms: Response time of a stateless open-source SVG API

EXPERIENCE

Software Engineer | Apr 2026 - Present
Krishora Technologies · Mumbai, India
- Engineered a low-latency Python processing pipeline integrating Pipecat, Exotel WebSockets, model inference, and CUDA-accelerated processing, achieving approximately 700 ms turnaround.
- Built the Node.js/PM2 service router for Sevak AI, using Qdrant and the nomic-embed-text embedding model for retrieval.
- Deployed and maintained infrastructure including Dograh, Mailcow, Nginx, Cloudflare SSL, and a ProGuard-protected Expo application.

Software Developer | Aug 2025 - Apr 2026
Cyber Intelligence and Research Lab (CIARL) · Thane, India
- Developed Kotlin/Java Android background services with encrypted SQLite queues to prevent field data loss during intermittent connectivity.
- Implemented secure backend integrations for managed environments.
- Developed React/PostgreSQL applications with authentication, role-based access control (RBAC), and user management.
- Built a legal-domain RAG pipeline with document ingestion, semantic retrieval, and citation-backed responses.
- Developed Matrix-based real-time communication applications supporting chat, voice, and video.

Software Development Engineer Intern | Aug 2024 - Feb 2025
Sumeru Technology Solutions Pvt. Ltd. · Bengaluru, India
- Replaced polling-based cron workflows with the Flexbase message-queue service, reducing synchronization time from 15 minutes to 4 seconds (approximately 99.5%).
- Participated in the root cause analysis of a production database crash, helping identify that a payment-related cron job repeatedly retried failed requests, producing simultaneous request bursts that overwhelmed the database.
- Migrated legacy PHP functionality to JavaScript and TypeScript; developed and tested backend APIs using Deno Edge Functions and Postman.
- Debugged and resolved Deno/TypeScript type-inference problems.
- Investigated Drizzle ORM integration with Supabase Row-Level Security (RLS).
- Led a team of four in evaluating Novu against a custom notification-system implementation.

TECHNICAL SKILLS
- Languages: TypeScript, JavaScript, Python, SQL, Bash
- Backend & Distributed: Node.js, Deno, REST APIs, WebSockets, Message Queues, Webhooks, Asynchronous Processing
- Databases: PostgreSQL, Supabase, MySQL, Redis, SQLite, Qdrant
- Security & Infrastructure: Linux, Docker, Nginx, PM2, Cloudflare SSL, RBAC, Row-Level Security (RLS), Git, Postman

SELECTED PROJECTS

Digital Commerce & Entitlement Platform | store.sowebuild.in
Next.js 15 · TypeScript · Supabase · Razorpay
- Built a digital commerce platform with user accounts, cart, checkout, order history, and encrypted asset access control.
- Implemented dual payment verification combining synchronous API validation with HMAC-SHA256 webhook verification.
- Added AES-256-GCM asset encryption at rest with SHA-256 key derivation and randomized initialization vectors.

devpic — Stateless Mathematical SVG API | github.com/MonsterFlick/devpic
TypeScript · Next.js Edge Runtime
- Built an open-source, stateless REST API generating deterministic SVG patterns, grids, meshes, and visual assets via mathematical algorithms.
- Deployed on Next.js Edge Runtime with sub-10 ms response times and zero database dependencies.

Agni — Local AI Automation Agent | github.com/MonsterFlick/Agni
Python · Ollama · PowerShell · Windows APIs
- Developed an offline automation agent that translates natural-language instructions into structured Windows actions.
- Built an authenticated API that processes user intent and executes permitted local commands.
- Implemented command blacklisting, protection against destructive operations, execution logging, script caching, and an automated repair loop driven by execution errors.

Fin Read — Offline-First Finance Tracker | github.com/MonsterFlick/Fin-Read
Kotlin · Android SDK · Room Database · Supabase · Material 3
- Built an Android finance application that extracts transaction information from SMS and payment notifications to automate expense categorization.
- Implemented offline-first persistence with Room Database and cloud synchronization with Supabase.
- Developed the interface using Material 3.

EDUCATION
Bachelor of Science in Information Technology (B.Sc. IT) | Aug 2021 - Apr 2024
Sonubhau Baswant College, University of Mumbai
- CGPA: 8.55/10; graduated with First Rank in the college. Led the final-year project team as project head.

CERTIFICATION
Data Science Training | Oct 2023
Internshala · Certificate ID 263gl7b3rur

VOLUNTEERING
Assistant Professor (Volunteer) | Jun - Aug 2024
Bhimrao Pradhan College, University of Mumbai
- Taught core subjects to B.Sc. IT students; mentored students and created structured educational content.
`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(plainTextResume.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#140E24] font-sans antialiased selection:bg-[#7C3AED]/15">
      {/* Top Floating Action Bar */}
      <div className="no-print sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E6DDF5] py-3 px-4 sm:px-8 lg:px-10 xl:px-14">
        <div className="w-full max-w-[1680px] 2xl:max-w-[1800px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#F3EEFF] text-[#140E24] font-medium transition-colors border border-[#E6DDF5]"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>Home</span>
            </Link>
            <span className="text-[#8A7FA0]" aria-hidden="true">/</span>
            <span className="text-[#7C3AED] font-semibold" aria-current="page">Resume &amp; CV</span>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-[#F3EEFF] text-[#140E24] text-xs font-mono font-medium transition-colors border border-[#E6DDF5] cursor-pointer"
              title="Copy plain-text ATS version to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#059669]" />
                  <span className="text-[#059669]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#7C3AED]" />
                  <span>Copy ATS Text</span>
                </>
              )}
            </button>

            <a
              href="/Om_Thakur_Resume_2Page.pdf"
              download="Om_Thakur_Resume_2Page.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#140E24] hover:bg-[#7C3AED] text-[#FAF8F5] text-xs font-mono font-semibold transition-colors shadow-xs"
              title="Download pre-compiled 2-Page Master PDF Resume"
            >
              <Download className="w-3.5 h-3.5 text-[#CEB5FD]" />
              <span>Download PDF (2-Page)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Resume Sheet */}
      <main id="main-content" className="py-8 sm:py-10 px-4 sm:px-8 lg:px-10 xl:px-14 w-full max-w-[1680px] 2xl:max-w-[1800px] mx-auto print-container">
        <article className="bg-white border border-[#E6DDF5] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_2px_6px_rgba(20,14,36,0.04),0_14px_36px_-6px_rgba(109,40,217,0.08)] print-container">
          {/* Option A Masthead */}
          <header className="pb-6 border-b-2 border-[#140E24] flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-sans font-extrabold text-4xl sm:text-5xl tracking-[-0.04em] text-[#140E24]">
                Om Thakur<span className="text-[#7C3AED]">.</span>
              </h1>
              <p className="mt-2 font-sans font-semibold text-base sm:text-lg text-[#7C3AED]">
                Backend Engineer <span className="text-[#8A7FA0] font-normal mx-1.5">·</span> Mumbai, India
              </p>
            </div>

            <address className="not-italic font-mono text-xs sm:text-sm space-y-1.5 text-left md:text-right">
              <div className="flex md:justify-end items-baseline gap-3">
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#8A7FA0] uppercase w-9 text-left">TEL</span>
                <a href="tel:+917756898550" className="text-[#140E24] hover:text-[#7C3AED]">+91 7756898550</a>
              </div>
              <div className="flex md:justify-end items-baseline gap-3">
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#8A7FA0] uppercase w-9 text-left">MAIL</span>
                <a href="mailto:omthakur2366@gmail.com" className="text-[#140E24] hover:text-[#7C3AED]">omthakur2366@gmail.com</a>
              </div>
              <div className="flex md:justify-end items-baseline gap-3">
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#8A7FA0] uppercase w-9 text-left">GIT</span>
                <a href="https://github.com/MonsterFlick" target="_blank" rel="noopener noreferrer" className="text-[#140E24] hover:text-[#7C3AED]">
                  github.com/MonsterFlick
                </a>
              </div>
              <div className="flex md:justify-end items-baseline gap-3">
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#8A7FA0] uppercase w-9 text-left">WEB</span>
                <a href="https://omthakur.in" className="font-bold text-[#7C3AED] hover:underline">
                  omthakur.in ↗
                </a>
              </div>
            </address>
          </header>

          {/* Professional Summary & Benchmarks */}
          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED] flex items-center gap-3 mb-3">
              <span>Professional Summary</span>
              <span className="flex-1 h-px bg-[#E6DDF5]" />
            </h2>
            <p className="text-sm sm:text-[15px] text-[#554B66] leading-relaxed">
              Backend &amp; Distributed Systems Engineer, Software Engineer at Krishora Technologies, and Founder of{' '}
              <a href="https://sowebuild.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7C3AED] hover:underline">
                SoWeBuild
              </a>
              . Reduced a data synchronization workflow from <strong className="text-[#140E24]">15 minutes to 4 seconds</strong> by replacing cron polling with message-queue processing, and took part in the root cause analysis of a production database outage. Experience spans low-latency WebSocket pipelines, offline-first background services, role-based access control, payment-webhook verification, and self-hosted infrastructure, built mainly with <strong className="text-[#140E24]">TypeScript, Python, and PostgreSQL</strong>.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 border-y border-[#E6DDF5] divide-y sm:divide-y-0 sm:divide-x divide-[#E6DDF5]">
              <div className="py-3.5 sm:pr-4">
                <div className="font-serif italic text-2xl sm:text-3xl text-[#140E24]">15 min → 4 s</div>
                <div className="mt-1 text-xs text-[#554B66]">Sync time after replacing cron polling with a message queue (~99.5% reduction)</div>
              </div>
              <div className="py-3.5 sm:px-4">
                <div className="font-serif italic text-2xl sm:text-3xl text-[#140E24]">~700 ms</div>
                <div className="mt-1 text-xs text-[#554B66]">Turnaround of a Python WebSocket pipeline on self-hosted GPUs</div>
              </div>
              <div className="py-3.5 sm:pl-4">
                <div className="font-serif italic text-2xl sm:text-3xl text-[#140E24]">&lt; 10 ms</div>
                <div className="mt-1 text-xs text-[#554B66]">Response time of a stateless open-source SVG API</div>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED] flex items-center gap-3 mb-4">
              <span>Experience</span>
              <span className="flex-1 h-px bg-[#E6DDF5]" />
            </h2>

            <div className="space-y-6">
              <article>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans font-bold text-base sm:text-lg text-[#140E24]">Software Engineer</h3>
                  <span className="font-mono text-xs text-[#7C3AED] font-semibold">Apr 2026 – Present</span>
                </div>
                <p className="text-sm text-[#554B66]">Krishora Technologies · Mumbai, India</p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#554B66] list-disc pl-5 marker:text-[#7C3AED]">
                  <li>Engineered a low-latency Python processing pipeline integrating Pipecat, Exotel WebSockets, model inference, and CUDA-accelerated processing, achieving approximately 700 ms turnaround.</li>
                  <li>Built the Node.js/PM2 service router for Sevak AI, using Qdrant and the nomic-embed-text embedding model for retrieval.</li>
                  <li>Deployed and maintained infrastructure including Dograh, Mailcow, Nginx, Cloudflare SSL, and a ProGuard-protected Expo application.</li>
                </ul>
              </article>

              <article>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans font-bold text-base sm:text-lg text-[#140E24]">Software Developer</h3>
                  <span className="font-mono text-xs text-[#8A7FA0]">Aug 2025 – Apr 2026</span>
                </div>
                <p className="text-sm text-[#554B66]">Cyber Intelligence and Research Lab (CIARL) · Thane, India</p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#554B66] list-disc pl-5 marker:text-[#7C3AED]">
                  <li>Developed Kotlin/Java Android background services with encrypted SQLite queues to prevent field data loss during intermittent connectivity.</li>
                  <li>Implemented secure backend integrations for managed environments.</li>
                  <li>Developed React/PostgreSQL applications with authentication, role-based access control (RBAC), and user management.</li>
                  <li>Built a legal-domain RAG pipeline with document ingestion, semantic retrieval, and citation-backed responses.</li>
                  <li>Developed Matrix-based real-time communication applications supporting chat, voice, and video.</li>
                </ul>
              </article>

              <article>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans font-bold text-base sm:text-lg text-[#140E24]">Software Development Engineer Intern</h3>
                  <span className="font-mono text-xs text-[#8A7FA0]">Aug 2024 – Feb 2025</span>
                </div>
                <p className="text-sm text-[#554B66]">Sumeru Technology Solutions Pvt. Ltd. · Bengaluru, India</p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#554B66] list-disc pl-5 marker:text-[#7C3AED]">
                  <li>Replaced polling-based cron workflows with the Flexbase message-queue service, reducing synchronization time from 15 minutes to 4 seconds (approximately 99.5%).</li>
                  <li>Participated in the root cause analysis of a production database crash, helping identify that a payment-related cron job repeatedly retried failed requests, producing simultaneous request bursts that overwhelmed the database.</li>
                  <li>Migrated legacy PHP functionality to JavaScript and TypeScript; developed and tested backend APIs using Deno Edge Functions and Postman.</li>
                  <li>Debugged and resolved Deno/TypeScript type-inference problems.</li>
                  <li>Investigated Drizzle ORM integration with Supabase Row-Level Security (RLS).</li>
                  <li>Led a team of four in evaluating Novu against a custom notification-system implementation.</li>
                </ul>
              </article>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED] flex items-center gap-3 mb-4">
              <span>Technical Skills</span>
              <span className="flex-1 h-px bg-[#E6DDF5]" />
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-y-2.5 gap-x-4 text-sm">
              <dt className="font-semibold text-[#140E24]">Languages</dt>
              <dd className="text-[#554B66]">TypeScript, JavaScript, Python, SQL, Bash</dd>
              <dt className="font-semibold text-[#140E24]">Backend &amp; Distributed</dt>
              <dd className="text-[#554B66]">Node.js, Deno, REST APIs, WebSockets, Message Queues, Webhooks, Asynchronous Processing</dd>
              <dt className="font-semibold text-[#140E24]">Databases</dt>
              <dd className="text-[#554B66]">PostgreSQL, Supabase, MySQL, Redis, SQLite, Qdrant</dd>
              <dt className="font-semibold text-[#140E24]">Security &amp; Infrastructure</dt>
              <dd className="text-[#554B66]">Linux, Docker, Nginx, PM2, Cloudflare SSL, RBAC, Row-Level Security (RLS), Git, Postman</dd>
            </dl>
          </section>

          {/* Selected Projects */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED] flex items-center gap-3 mb-4">
              <span>Selected Projects</span>
              <span className="flex-1 h-px bg-[#E6DDF5]" />
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E6DDF5]">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-sans font-bold text-base text-[#140E24]">Digital Commerce &amp; Entitlement Platform</h3>
                  <a href="https://store.sowebuild.in" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#7C3AED] hover:underline inline-flex items-center gap-1 shrink-0">
                    <span>store.sowebuild.in</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="font-mono text-xs text-[#8A7FA0] mt-1">Next.js 15 · TypeScript · Supabase · Razorpay</p>
                <ul className="mt-2.5 space-y-1 text-xs sm:text-sm text-[#554B66] list-disc pl-4 marker:text-[#7C3AED]">
                  <li>Dual payment verification (synchronous API + HMAC-SHA256 webhook).</li>
                  <li>AES-256-GCM asset encryption at rest with SHA-256 key derivation and randomized IVs.</li>
                </ul>
              </article>

              <article className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E6DDF5]">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-sans font-bold text-base text-[#140E24]">devpic — Stateless Mathematical SVG API</h3>
                  <a href="https://github.com/MonsterFlick/devpic" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#7C3AED] hover:underline inline-flex items-center gap-1 shrink-0">
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="font-mono text-xs text-[#8A7FA0] mt-1">TypeScript · Next.js Edge Runtime</p>
                <ul className="mt-2.5 space-y-1 text-xs sm:text-sm text-[#554B66] list-disc pl-4 marker:text-[#7C3AED]">
                  <li>Stateless REST API generating deterministic SVG patterns and UI meshes via algorithms.</li>
                  <li>Sub-10 ms response times on Next.js Edge Runtime with zero database dependencies.</li>
                </ul>
              </article>

              <article className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E6DDF5]">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-sans font-bold text-base text-[#140E24]">Agni — Local AI Automation Agent</h3>
                  <a href="https://github.com/MonsterFlick/Agni" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#7C3AED] hover:underline inline-flex items-center gap-1 shrink-0">
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="font-mono text-xs text-[#8A7FA0] mt-1">Python · Ollama · PowerShell · Windows APIs</p>
                <ul className="mt-2.5 space-y-1 text-xs sm:text-sm text-[#554B66] list-disc pl-4 marker:text-[#7C3AED]">
                  <li>Offline automation agent translating natural language into Windows actions via Ollama.</li>
                  <li>Command blacklisting, destructive safeguards, script caching, and automated repair loop.</li>
                </ul>
              </article>

              <article className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E6DDF5]">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-sans font-bold text-base text-[#140E24]">Fin Read — Offline-First Finance Tracker</h3>
                  <a href="https://github.com/MonsterFlick/Fin-Read" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[#7C3AED] hover:underline inline-flex items-center gap-1 shrink-0">
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="font-mono text-xs text-[#8A7FA0] mt-1">Kotlin · Android SDK · Room Database · Supabase</p>
                <ul className="mt-2.5 space-y-1 text-xs sm:text-sm text-[#554B66] list-disc pl-4 marker:text-[#7C3AED]">
                  <li>Extracts SMS and payment notifications for automated expense categorization.</li>
                  <li>Offline-first Room Database persistence with idempotent Supabase cloud synchronization.</li>
                </ul>
              </article>
            </div>
          </section>

          {/* Education, Certification & Volunteering */}
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED] flex items-center gap-3 mb-3">
                <span>Education</span>
                <span className="flex-1 h-px bg-[#E6DDF5]" />
              </h2>
              <h3 className="font-sans font-bold text-sm sm:text-base text-[#140E24]">
                Bachelor of Science in Information Technology (B.Sc. IT)
              </h3>
              <p className="font-mono text-xs text-[#8A7FA0] mt-0.5">
                Sonubhau Baswant College, University of Mumbai · Aug 2021 – Apr 2024
              </p>
              <p className="mt-2 text-sm text-[#554B66]">
                CGPA: <strong className="text-[#140E24]">8.55/10</strong>; graduated with <strong className="text-[#140E24]">First Rank</strong> in college. Led the final-year project team as project head.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED] flex items-center gap-3 mb-3">
                  <span>Certification</span>
                  <span className="flex-1 h-px bg-[#E6DDF5]" />
                </h2>
                <h3 className="font-sans font-bold text-sm sm:text-base text-[#140E24]">Data Science Training</h3>
                <p className="font-mono text-xs text-[#8A7FA0] mt-0.5">
                  Internshala · Oct 2023 ·{' '}
                  <a
                    href="https://trainings.internshala.com/verify-certificate/?certificate_number=263gl7b3rur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7C3AED] hover:underline"
                  >
                    Verify 263gl7b3rur ↗
                  </a>
                </p>
              </div>

              <div>
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED] flex items-center gap-3 mb-3">
                  <span>Volunteering</span>
                  <span className="flex-1 h-px bg-[#E6DDF5]" />
                </h2>
                <h3 className="font-sans font-bold text-sm sm:text-base text-[#140E24]">
                  Assistant Professor (Volunteer)
                </h3>
                <p className="font-mono text-xs text-[#8A7FA0] mt-0.5">
                  Bhimrao Pradhan College, University of Mumbai · Jun – Aug 2024
                </p>
                <p className="mt-1 text-sm text-[#554B66]">
                  Taught core B.Sc. IT subjects, mentored students, and authored structured educational content.
                </p>
              </div>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
