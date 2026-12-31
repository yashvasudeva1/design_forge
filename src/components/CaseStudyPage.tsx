import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLIENT_TESTIMONIALS, FORGE_PROJECTS, ForgeProject } from '../data/forgeData';
import { PageRoute } from './TroveFooter';
import { Reveal } from './Reveal';

/** Projects that have a case study page at /work/<slug>, in portfolio order. */
export const CASE_STUDY_PROJECTS: ForgeProject[] = FORGE_PROJECTS.filter((p) => p.caseStudy);

const SERVICE_FOR_CATEGORY: Record<ForgeProject['category'], string> = {
  Logos: 'Logo Design',
  Branding: 'Brand Identity',
  Digital: 'Social Media Design',
  Print: 'Poster & Print',
};

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d]">{children}</p>
);

interface CaseStudyPageProps {
  slug: string;
  onNavigate: (page: PageRoute) => void;
  onStartProject: (service?: string, note?: string) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ slug, onNavigate, onStartProject }) => {
  const index = CASE_STUDY_PROJECTS.findIndex((p) => p.caseStudy?.slug === slug);
  const project = CASE_STUDY_PROJECTS[index];

  const go = (e: React.MouseEvent, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
  };

  if (!project) {
    return (
      <section className="mx-auto w-full max-w-[900px] px-4 sm:px-6 py-24 text-center">
        <h1 className="font-display text-[clamp(36px,5vw,64px)] tracking-[-0.03em]">Case study not found.</h1>
        <a href="/portfolio" onClick={(e) => go(e, '/portfolio')} className="mt-6 inline-block text-[#901a1d] underline">
          See the portfolio
        </a>
      </section>
    );
  }

  const cs = project.caseStudy!;
  const next = CASE_STUDY_PROJECTS[(index + 1) % CASE_STUDY_PROJECTS.length];
  const quote = CLIENT_TESTIMONIALS.find(
    (t) => t.company === project.client || project.client.startsWith(t.company),
  );
  const hero = project.mockupPath || project.image;
  const swatches = Array.from(new Set([project.palette.bg, project.palette.fg, project.palette.accent]));

  return (
    <article className="pb-20 lg:pb-28">
      {/* Header */}
      <header className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 lg:pt-20">
        <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--muted-foreground)]">
          <a href="/portfolio" onClick={(e) => go(e, '/portfolio')} className="hover:text-[#901a1d]">
            Portfolio
          </a>
          <span className="mx-2">/</span>
          <span>Case study</span>
        </nav>
        <Reveal>
          <div className="mt-6">
            <Label>
              {project.category} · {project.client}
            </Label>
            <h1 className="mt-3 font-display text-[clamp(44px,6vw,88px)] leading-[0.95] tracking-[-0.035em] text-[var(--foreground)]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-[720px] text-[19px] sm:text-[21px] leading-[1.5] text-[var(--muted-foreground)]">
              {project.desc}
            </p>
          </div>
        </Reveal>

        <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-[var(--border)] py-6 max-w-[720px]">
          {[
            ['Client', project.client],
            ['Discipline', SERVICE_FOR_CATEGORY[project.category]],
            ['Timeline', project.duration],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[12px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">{k}</dt>
              <dd className="mt-1 text-[16px] font-semibold text-[var(--foreground)]">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Lead image, in the same frame every case study uses */}
      <Reveal>
        <figure className="mx-auto mt-12 w-full max-w-[1200px] px-4 sm:px-6 lg:px-10">
          <div className="overflow-hidden rounded-[28px] bg-[#141413] aspect-[16/10] shadow-[var(--elev-3)]">
            <img
              src={hero}
              alt={`${project.title}, ${project.category.toLowerCase()} work by Design Forge for ${project.client}`}
              className="h-full w-full object-cover"
            />
          </div>
        </figure>
      </Reveal>

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-7 space-y-14">
          {cs.brief && (
            <section>
              <Label>The brief</Label>
              <p className="mt-4 text-[18px] leading-[1.65] text-[var(--foreground)]">{cs.brief}</p>
            </section>
          )}

          <section>
            <Label>What we delivered</Label>
            <ul className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {project.what.map((item, i) => (
                <li key={item} className="flex gap-5 py-4 text-[17px] text-[var(--foreground)]">
                  <span className="font-editorial italic text-[#901a1d] w-6 shrink-0">{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {cs.outcome && (
            <section>
              <Label>The result</Label>
              <p className="mt-4 text-[18px] leading-[1.65] text-[var(--foreground)]">{cs.outcome}</p>
            </section>
          )}

          {quote && (
            <figure className="border-l-2 border-[#901a1d] pl-6">
              <blockquote className="font-display text-[24px] sm:text-[28px] leading-[1.3] tracking-[-0.02em] text-[var(--foreground)]">
                “{quote.quote}”
              </blockquote>
              <figcaption className="mt-4 text-[14px] text-[var(--muted-foreground)]">
                {quote.company}, {quote.role}
              </figcaption>
            </figure>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-12">
          <section>
            <Label>Colour palette</Label>
            <div className="mt-5 flex gap-3">
              {swatches.map((hex) => (
                <div key={hex} className="flex-1">
                  <div
                    className="aspect-square rounded-[16px] border border-[var(--border)]"
                    style={{ backgroundColor: hex }}
                  />
                  <p className="mt-2 text-[12px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] tabular-nums">
                    {hex}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {project.originalImage && (
            <section>
              <Label>The artwork</Label>
              <div className="mt-5 overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--panel)] p-6 aspect-square flex items-center justify-center">
                <img
                  src={project.originalImage}
                  alt={`${project.title} artwork`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </section>
          )}
        </aside>
      </div>

      {/* Next steps */}
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 mt-20 lg:mt-28 grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() =>
            onStartProject(
              SERVICE_FOR_CATEGORY[project.category],
              `Interested in a project like "${project.title}".`,
            )
          }
          className="text-left rounded-[28px] bg-[#901a1d] p-8 sm:p-10 text-white hover:bg-black transition-colors"
        >
          <span className="text-[13px] uppercase tracking-[0.12em] text-white/70">Start a project</span>
          <span className="mt-3 flex items-center justify-between gap-4 font-display text-[28px] sm:text-[34px] tracking-[-0.02em]">
            Want something like this?
            <ArrowUpRight className="w-7 h-7 shrink-0" />
          </span>
        </button>
        {next && next !== project && (
          <a
            href={`/work/${next.caseStudy!.slug}`}
            onClick={(e) => go(e, `/work/${next.caseStudy!.slug}`)}
            className="rounded-[28px] border border-[var(--border)] p-8 sm:p-10 hover:border-[#901a1d] transition-colors"
          >
            <span className="text-[13px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">Next case study</span>
            <span className="mt-3 flex items-center justify-between gap-4 font-display text-[28px] sm:text-[34px] tracking-[-0.02em] text-[var(--foreground)]">
              {next.title}
              <ArrowUpRight className="w-7 h-7 shrink-0 text-[#901a1d]" />
            </span>
          </a>
        )}
      </div>
    </article>
  );
};
