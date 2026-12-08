'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { PROJECTS, type Project } from '@/data/portfolio-data';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { HeroSection } from '@/components/home/HeroSection';
import { FounderSection } from '@/components/home/FounderSection';
import { SelectedWorkSection } from '@/components/home/SelectedWorkSection';
import { ExperienceSection } from '@/components/home/ExperienceSection';
import { CapabilitiesFaqSection } from '@/components/home/CapabilitiesFaqSection';
import { ContactSection } from '@/components/home/ContactSection';
import { useLenis } from '@/components/motion/SmoothScrollProvider';

const ProjectModal = dynamic(
  () => import('@/components/dossier/ProjectModal').then((m) => m.ProjectModal),
  { ssr: false }
);
const CommandPalette = dynamic(
  () => import('@/components/ui/CommandPalette').then((m) => m.CommandPalette),
  { ssr: false }
);

export function HomeClientShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lenisRef = useLenis();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavigate = (target: string) => {
    const idMap: Record<string, string> = {
      overview: '#hero',
      sowebuild: '#sowebuild',
      benchmarks: '#benchmarks',
      projects: '#work',
      work: '#work',
      experience: '#experience',
      skills: '#capabilities',
      capabilities: '#capabilities',
      honors: '#capabilities',
      contact: '#contact',
      footer: '#footer',
    };
    const selector = idMap[target] || `#${target}`;
    const el = document.querySelector(selector);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el as HTMLElement, { offset: 0 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleInspectProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

  return (
    <>
      <SiteHeader onOpenSearch={() => setSearchOpen(true)} />

      <main id="main-content" className="relative min-h-screen bg-[#FAF8F5] text-[#140E24]">
        {/* Hero with Pinned GlyphRing Scroll Portal directly into Selected Work */}
        <HeroSection>
          <SelectedWorkSection onInspectProject={(p) => setSelectedProject(p)} />
        </HeroSection>

        <ExperienceSection />
        <CapabilitiesFaqSection />
        <FounderSection />
        <ContactSection />
      </main>

      <SiteFooter />

      {searchOpen && (
        <CommandPalette
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProject={handleInspectProjectById}
          onNavigate={handleNavigate}
        />
      )}

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
}
