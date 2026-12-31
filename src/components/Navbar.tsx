import React from 'react';
import { PageRoute } from './TroveFooter';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onStartProject: (preselectedService?: string) => void;
}

/**
 * Authentic Design Forge Brand Mark using the uploaded `/assets/aistudio/Design_Forge_Brand_Kit__1__a553a9f9.svg`
 */
export const ForgeMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <img
    src="/assets/aistudio/Design_Forge_Brand_Kit__1__a553a9f9.svg"
    alt="Design Forge Emblem"
    className={`object-contain select-none ${className}`}
    draggable={false}
  />
);

export const NAV_PAGES: Array<{ label: string; path: PageRoute }> = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

/**
 * Plain editorial header: logo left, text links right, a thin rule below.
 * No floating pill, shadow or hover animation.
 */
export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onStartProject }) => {
  const handleLinkClick = (e: React.MouseEvent, path: PageRoute) => {
    e.preventDefault();
    onNavigate(path);
  };

  const linkClass = (active: boolean) =>
    `whitespace-nowrap transition-colors ${
      active
        ? 'text-[var(--foreground)] underline underline-offset-[6px] decoration-[1.5px]'
        : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[var(--background)] border-b border-[var(--border)]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-16 items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Design Forge Home"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#901a1d]"
          >
            <img
              src="/assets/aistudio/Design_Forge_Brand_Kit_tight.png"
              alt="Design Forge - Forging Ideas Into Reality"
              className="h-7 sm:h-8 w-auto object-contain"
              draggable={false}
            />
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 brand-label text-[13px]">
            {NAV_PAGES.filter((item) => item.path !== '/').map((item) => (
              <a
                key={item.path}
                href={item.path}
                aria-current={currentPage === item.path ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={linkClass(currentPage === item.path)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onStartProject()}
              className="bg-[#901a1d] text-white px-5 py-3 hover:bg-[#141413] transition-colors cursor-pointer"
            >
              Start a project
            </button>
          </nav>

          <button
            type="button"
            onClick={() => onStartProject()}
            className="md:hidden brand-label text-[12px] bg-[#901a1d] text-white px-4 py-2.5 cursor-pointer"
          >
            Start a project
          </button>
        </div>

        <nav
          aria-label="Mobile page navigation"
          className="md:hidden -mx-4 px-4 flex gap-6 overflow-x-auto pb-3 brand-label text-[12px]"
        >
          {NAV_PAGES.filter((item) => item.path !== '/').map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleLinkClick(e, item.path)}
              className={linkClass(currentPage === item.path)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
