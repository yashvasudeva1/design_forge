/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { ProcessSteps } from './components/ProcessSteps';
import { WorkGrid } from './components/WorkGrid';
import { CaseStudyPage, CASE_STUDY_PROJECTS } from './components/CaseStudyPage';
import { ClientLogosMarquee } from './components/ClientLogosMarquee';
import { ProjectModal } from './components/ProjectModal';
import { BriefModal } from './components/BriefModal';
import { TroveFooter, PageRoute, StaticRoute } from './components/TroveFooter';
import { Reveal } from './components/Reveal';
import {
  AboutPage,
  ServicesPage,
  PortfolioPage,
  ContactPage,
  LegalPage,
} from './components/MultipageViews';
import {
  CLIENT_TESTIMONIALS,
  FORGE_PROJECTS,
  ForgeProject,
} from './data/forgeData';

function resolvePathToRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const work = clean.match(/^\/work\/([a-z0-9-]+)$/);
  if (work && CASE_STUDY_PROJECTS.some((p) => p.caseStudy?.slug === work[1])) {
    return clean as PageRoute;
  }
  if (
    clean === '/' ||
    clean === '/about' ||
    clean === '/services' ||
    clean === '/portfolio' ||
    clean === '/contact' ||
    clean === '/terms' ||
    clean === '/privacy'
  ) {
    return clean;
  }
  return '/';
}

const CURATED_COLUMN_IDS: number[][] = [
  [8, 26],   // Col 1: Elysium Logo, Aggarwal Living Mural
  [6, 9],    // Col 2: Safdurjung Photowalk, Research Poster
  [10, 20],  // Col 3: Cirola Pamphlet, Education Poster
  [11, 15],  // Col 4: Aggarwal PG, Oh Wow Gifts Logo
  [5, 12],   // Col 5: Namespace T-Shirt Designs, Darima Cheese
];



export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolvePathToRoute(window.location.pathname)
  );
  const [selectedProject, setSelectedProject] = useState<ForgeProject | null>(null);
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('Logo Design');
  const [initialBriefNote, setInitialBriefNote] = useState<string>('');
  const [isDark, setIsDark] = useState(false);

  const featuredProjects = useMemo(
    () =>
      CURATED_COLUMN_IDS.flat()
        .map((id) => FORGE_PROJECTS.find((p) => p.id === id))
        .filter((p): p is ForgeProject => Boolean(p)),
    [],
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const titles: Record<StaticRoute, string> = {
      '/': 'Design Forge: Logo & Brand Identity Design Studio in Delhi',
      '/about': 'About Design Forge: Delhi Graphic Design Studio',
      '/services': 'Design Services: Logo, Brand Identity, UI/UX & Print | Design Forge',
      '/portfolio': 'Portfolio: Logo, Branding & Print Design Work | Design Forge',
      '/contact': 'Contact Design Forge: Start a Logo or Branding Project',
      '/terms': 'Terms of Service | Design Forge',
      '/privacy': 'Privacy Policy | Design Forge',
    };
    const caseStudy = CASE_STUDY_PROJECTS.find((p) => `/work/${p.caseStudy?.slug}` === currentPage);
    document.title = caseStudy
      ? `${caseStudy.title} for ${caseStudy.client}: Case Study | Design Forge`
      : titles[currentPage as StaticRoute] || titles['/'];

    // Keep the canonical URL in step with in-app navigation. Each route's full
    // SEO tags are written into its own HTML file at build time
    // (scripts/prerender.mjs); this only matters after a client-side route change.
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = new URL(currentPage, canonical.href).href;
    }
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    if (window.location.pathname !== page) {
      window.history.pushState({}, '', page);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartProject = (service?: string, note?: string) => {
    if (service) setPreselectedService(service);
    setInitialBriefNote(note || '');
    setBriefModalOpen(true);
  };

  const handleCommissionSimilar = (category: string, projectTitle: string) => {
    const categoryToService: Record<string, string> = {
      Logos: 'Logo Design',
      Branding: 'Brand Identity',
      Digital: 'Social Media Design',
      Print: 'Poster & Print',
      Certificates: 'Poster & Print',
    };
    const mappedService = categoryToService[category] || 'Brand Identity';
    handleStartProject(
      mappedService,
      `Interested in commissioning a ${category.toLowerCase()} project similar to "${projectTitle}".`
    );
  };

  return (
    <div className="min-h-screen bg-[var(--shell)] text-[var(--foreground)] transition-colors duration-200 flex flex-col justify-between">
      <div>
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onStartProject={(service) => handleStartProject(service)}
        />

        <main key={currentPage} className="animate-page-enter">
          {currentPage === '/' && (
            <>
              {/* Intro: one plain statement, then the work. */}
              <section aria-label="Design Forge studio introduction" className="pt-16 sm:pt-24 lg:pt-32 pb-14 lg:pb-20">
                <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
                  <h1 className="max-w-[1150px] font-display text-[clamp(38px,5.6vw,88px)] leading-[1.03] tracking-[-0.035em] text-[var(--foreground)]">
                    We design logos, brand identities and print for businesses that care how they look.
                  </h1>
                  <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px]">
                    <span className="text-[var(--muted-foreground)]">Independent design studio · Delhi, India</span>
                    <a
                      href="#work"
                      className="text-[var(--foreground)] underline underline-offset-4 decoration-[1px] hover:text-[#901a1d]"
                    >
                      See the work
                    </a>
                    <button
                      type="button"
                      onClick={() => handleStartProject('Brand Identity')}
                      className="text-[#901a1d] font-medium hover:text-[var(--foreground)] cursor-pointer"
                    >
                      Start a project →
                    </button>
                  </div>
                </div>
              </section>

              <section id="work" aria-labelledby="work-title" className="scroll-mt-20 pb-20 lg:pb-28">
                <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
                  <div className="mb-8 flex items-baseline justify-between gap-6 border-t border-[var(--border)] pt-6">
                    <h2 id="work-title" className="font-display text-[22px] tracking-[-0.015em] text-[var(--foreground)]">
                      Selected work
                    </h2>
                    <a
                      href="/portfolio"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate('/portfolio');
                      }}
                      className="text-[15px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    >
                      All projects →
                    </a>
                  </div>
                  <WorkGrid
                    projects={featuredProjects}
                    onSelectProject={setSelectedProject}
                    onOpenCaseStudy={(slug) => handleNavigate(`/work/${slug}` as PageRoute)}
                  />
                </div>
              </section>

              {/* ================================================================
               * SECTION 2: STUDIO INDEX BAR & CLIENT LOGOS ON BLACK OBSIDIAN
               * ================================================================ */}
              <Reveal>
                <ClientLogosMarquee />
              </Reveal>

              {/* ================================================================
               * SECTION 3: THE EDITORIAL ("WHAT WE BELIEVE" MANIFESTO)
               * ================================================================ */}
              <section
                aria-label="What we believe"
                className="py-16 lg:py-24 border-b border-[var(--border)]"
              >
                <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
                  <Reveal>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                      {/* Left 3 Columns: Editorial Kicker */}
                      <div className="lg:col-span-3">
                        <h2 className="font-display text-[22px] tracking-[-0.015em] text-[var(--foreground)]">
                          Approach
                        </h2>
                      </div>

                      {/* Right 9 Columns: Highlighted Editorial Manifesto */}
                      <div className="lg:col-span-9">
                        <p className="font-display text-[clamp(26px,3.3vw,46px)] leading-[1.22] tracking-[-0.025em] text-[var(--foreground)]">
                          Templates give everyone the same logo. We start from your business instead: research first, then sketches, then a mark refined until it holds up at every size, from a favicon to a shop sign. The result is a brand that looks like{' '}
                          you, not a template.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
                          <a
                            href="/services"
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavigate('/services');
                            }}
                            className="text-[var(--foreground)] underline underline-offset-4 decoration-[1px] hover:text-[#901a1d]"
                          >
                            Services
                          </a>
                          <a
                            href="/about"
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavigate('/about');
                            }}
                            className="text-[var(--foreground)] underline underline-offset-4 decoration-[1px] hover:text-[#901a1d]"
                          >
                            About the studio
                          </a>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </section>

              {/* ================================================================
               * SECTION 4: HOW IT WORKS (SCROLL MORPH DECK)
               * ================================================================ */}
              <ProcessSteps onStartProject={() => handleStartProject()} />

              {/* ================================================================
               * SECTION 5: CLIENT VOICES (UPDRAFT CONTOUR CARDS)
               * ================================================================ */}
              <section
                aria-label="Client testimonials"
                className="pt-16 lg:pt-24 pb-20 lg:pb-28 border-t border-[var(--border)]"
              >
                <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
                  <Reveal>
                    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                      <div>
                        <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d]">
                          Client Voices
                        </p>
                        <h2 className="mt-2 font-display text-[clamp(36px,4.6vw,68px)] leading-[0.95] tracking-[-0.03em] text-[var(--foreground)]">
                          What clients{' '}
                          <span className="">
                            say.
                          </span>
                        </h2>
                      </div>
                      <span className="text-[13px] font-medium text-[var(--muted-foreground)]">
                        95% of clients come back for more work
                      </span>
                    </div>
                  </Reveal>

                  {/* 3-Column Updraft Contour Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {CLIENT_TESTIMONIALS.map((item, idx) => (
                      <Reveal key={item.id} delay={idx * 90}>
                        <blockquote className="h-full rounded-none border border-[var(--border)] updraft-card-surface p-7 sm:p-9 flex flex-col justify-between forge-hover-lift hover:border-[#901a1d]/50">
                          <div>
                            <div className="flex items-center justify-between pb-5 mb-6 border-b border-[var(--border)] text-[12px] font-medium">
                              <span className="text-[var(--muted-foreground)]">
                                {item.role}
                              </span>
                              <span
                                aria-label={`${item.rating} out of 5 stars`}
                                className="tracking-widest text-[#901a1d]"
                              >
                                ★★★★★
                              </span>
                            </div>
                            <p className="font-display text-[21px] sm:text-[23px] leading-[1.35] tracking-[-0.02em] text-[var(--foreground)]">
                              “{item.quote}”
                            </p>
                          </div>
                          <footer className="mt-8 pt-4 border-t border-[var(--border)] flex items-end justify-between gap-4">
                            <div>
                              <div className="text-[var(--foreground)] font-bold text-[15px] sm:text-[16px] tracking-[-0.01em]">
                                {item.company === 'Private Client' ? 'Private client' : item.company}
                              </div>

                            </div>

                          </footer>
                        </blockquote>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {currentPage === '/about' && (
            <AboutPage
              onStartProject={(service) => handleStartProject(service)}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === '/services' && (
            <ServicesPage
              onStartProject={(service) => handleStartProject(service)}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === '/portfolio' && (
            <PortfolioPage
              onSelectProject={(project) => setSelectedProject(project)}
              onStartProject={(service) => handleStartProject(service)}
              onOpenCaseStudy={(slug) => handleNavigate(`/work/${slug}` as PageRoute)}
            />
          )}

          {currentPage === '/contact' && (
            <ContactPage initialService={preselectedService} />
          )}

          {currentPage.startsWith('/work/') && (
            <CaseStudyPage
              slug={currentPage.slice('/work/'.length)}
              onNavigate={handleNavigate}
              onStartProject={(service, note) => handleStartProject(service, note)}
            />
          )}

          {currentPage === '/terms' && (
            <LegalPage type="terms" onNavigate={handleNavigate} />
          )}

          {currentPage === '/privacy' && (
            <LegalPage type="privacy" onNavigate={handleNavigate} />
          )}
        </main>
      </div>

      {/* DESIGN FORGE BLIND-DEBOSSED FULL-BLEED FOOTER */}
      <TroveFooter
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        onNavigate={handleNavigate}
        onStartProject={() => handleStartProject()}
      />

      {/* MODALS */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCommissionSimilar={handleCommissionSimilar}
        onOpenCaseStudy={(slug) => {
          setSelectedProject(null);
          handleNavigate(`/work/${slug}` as PageRoute);
        }}
      />

      <BriefModal
        isOpen={briefModalOpen}
        initialService={preselectedService}
        initialNote={initialBriefNote}
        onClose={() => setBriefModalOpen(false)}
      />
    </div>
  );
}
