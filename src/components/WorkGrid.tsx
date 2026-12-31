import React from 'react';
import { ForgeProject } from '../data/forgeData';

interface WorkGridProps {
  projects: ForgeProject[];
  /** Called for projects without a case study (opens the project modal). */
  onSelectProject: (project: ForgeProject) => void;
  /** Called for projects with a case study page. */
  onOpenCaseStudy: (slug: string) => void;
}

/**
 * The work, shown the way it leaves the studio: each piece set on the page
 * like a press proof, with printer's crop marks at its corners and the job's
 * slug line (client and discipline) underneath.
 */
export const WorkGrid: React.FC<WorkGridProps> = ({ projects, onSelectProject, onOpenCaseStudy }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-16 lg:gap-y-20 px-[14px]">
    {projects.map((project) => {
      const slug = project.caseStudy?.slug;
      const href = slug ? `/work/${slug}` : undefined;
      const open = (e: React.MouseEvent) => {
        e.preventDefault();
        if (slug) onOpenCaseStudy(slug);
        else onSelectProject(project);
      };
      return (
        <li key={project.id}>
          <a href={href ?? '#'} onClick={open} className="group block focus-visible:outline-2 focus-visible:outline-[#901a1d]">
            <div className="crop-marks aspect-[4/3] bg-[var(--muted)]">
              <img
                src={project.image}
                alt={`${project.title}, ${project.category.toLowerCase()} work for ${project.client}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-6 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[26px] sm:text-[30px] leading-none text-[var(--foreground)]">
                {project.title}
              </h3>
              {slug && (
                <span className="shrink-0 brand-label text-[15px] text-[#901a1d] underline underline-offset-4 decoration-[1.5px]">
                  Read the case study
                </span>
              )}
            </div>
            <p className="mt-2 brand-label text-[14px] text-[var(--muted-foreground)]">
              <span className="sr-only">Client: </span>
              {project.client}
              <span aria-hidden="true" className="inline-block w-6" />
              <span className="sr-only">, discipline: </span>
              {project.category}
            </p>
          </a>
        </li>
      );
    })}
  </ul>
);
