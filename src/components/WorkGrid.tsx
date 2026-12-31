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
 * The work, large and plain: two columns of square-cornered images with the
 * caption underneath, the way studio portfolios usually present projects.
 */
export const WorkGrid: React.FC<WorkGridProps> = ({ projects, onSelectProject, onOpenCaseStudy }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-12 lg:gap-y-16">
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
            <div className="aspect-[4/3] overflow-hidden bg-[var(--muted)]">
              <img
                src={project.image}
                alt={`${project.title}, ${project.category.toLowerCase()} work for ${project.client}`}
                loading="lazy"
                className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-90"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[20px] sm:text-[22px] tracking-[-0.015em] text-[var(--foreground)]">
                {project.title}
              </h3>
              <span className="shrink-0 text-[14px] text-[var(--muted-foreground)]">{project.category}</span>
            </div>
            <p className="mt-1 text-[15px] leading-[1.55] text-[var(--muted-foreground)]">
              {project.client}
              {slug && <span className="text-[#901a1d]"> · Case study →</span>}
            </p>
          </a>
        </li>
      );
    })}
  </ul>
);
