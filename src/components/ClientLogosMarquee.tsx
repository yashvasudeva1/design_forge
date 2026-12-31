import React from 'react';

export interface ClientLogoItem {
  id: string;
  name: string;
  src: string;
  scaleClass: string;
}

export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: 'rotaract-3012',
    name: 'Rotaract District 3012',
    src: '/assets/aistudio/1_1322095b.png',
    scaleClass: 'scale-[1.28]',
  },
  {
    id: 'aggarwal-living',
    name: 'Aggarwal Living',
    src: '/assets/aistudio/2_64f1db40.png',
    scaleClass: 'scale-[1.08]',
  },
  {
    id: 'darima-cheese',
    name: 'Darima Cheese',
    src: '/assets/aistudio/3_908fe64b.png',
    scaleClass: 'scale-[1.08]',
  },
  {
    id: 'cirola',
    name: 'Ciróla',
    src: '/assets/aistudio/4_e349fba8.png',
    scaleClass: 'scale-[1.16]',
  },
  {
    id: 'namespace-bpit',
    name: 'Namespace BPIT',
    src: '/assets/aistudio/5_2f199e16.png',
    scaleClass: 'scale-[1.12]',
  },
  {
    id: 'opticlick',
    name: 'Opticlick',
    src: '/assets/PHOTOWALK.png',
    scaleClass: 'scale-[1.14]',
  },
  {
    id: 'rotaract-drishti',
    name: 'Rotaract Club BPIT Drishti',
    src: '/assets/aistudio/6_06b4b0f6.png',
    scaleClass: 'scale-[1.14]',
  },
];

/**
 * Client logos as a calm, static grid (it used to scroll as a marquee).
 * Each client appears once.
 */
export const ClientLogosMarquee: React.FC = () => (
  <section aria-label="Clients of Design Forge" className="pt-16 lg:pt-24 pb-16 lg:pb-24 border-t border-[var(--border)]">
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#901a1d]">Clients</p>
          <h2 className="mt-2 font-display text-[clamp(30px,3.8vw,52px)] leading-[0.98] tracking-[-0.03em] text-[var(--foreground)]">
            Trusted by brands{' '}
            <span className="font-editorial italic font-normal text-[#901a1d]">and institutions.</span>
          </h2>
        </div>
        <p className="max-w-[380px] text-[15px] leading-[1.5] text-[var(--muted-foreground)]">
          Logos, identities and print for businesses, colleges and community groups.
        </p>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4 rounded-[24px] sm:rounded-[32px] bg-[#080808] p-3 sm:p-5">
        {CLIENT_LOGOS.map((logo) => (
          <li
            key={logo.id}
            className="flex aspect-[4/3] items-center justify-center rounded-[16px] sm:rounded-[20px] border border-white/[0.09] bg-[#111111] p-4 sm:p-5"
          >
            <img
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              draggable={false}
              className={`h-full w-full object-contain ${logo.scaleClass}`}
            />
          </li>
        ))}
      </ul>
    </div>
  </section>
);
