import React from 'react';
import { DelhiSkyline } from './DelhiSkyline';

/**
 * The home page hero. One moment carries the page: "We forge." comes down on
 * the line like a hammer on the anvil, and square, pixel-sized sparks fly off
 * it, the same pixels the Delhi skyline below is drawn in. With reduced
 * motion, the line is simply there and no sparks fly.
 */

// Deterministic spark paths (dx, dy in px, colour, delay in ms).
const SPARKS: Array<[number, number, string, number]> = [
  [-150, -120, '#ffd27a', 0], [-96, -168, '#ffffff', 30], [-40, -190, '#f2a33a', 10],
  [24, -176, '#ffd27a', 40], [88, -150, '#ffffff', 0], [146, -112, '#f2a33a', 20],
  [196, -64, '#ffd27a', 50], [-200, -58, '#f2a33a', 35], [-128, -40, '#ffffff', 60],
  [118, -30, '#ffd27a', 25], [60, -210, '#f2a33a', 70], [-70, -132, '#ffd27a', 45],
  [170, -170, '#ffffff', 80], [-176, -150, '#ffd27a', 90], [10, -120, '#ffffff', 15],
  [230, -110, '#f2a33a', 65], [-236, -96, '#ffffff', 55], [80, -88, '#ffd27a', 85],
];

interface BrandHeroProps {
  onStartProject: () => void;
}

export const BrandHero: React.FC<BrandHeroProps> = ({ onStartProject }) => (
  <section aria-labelledby="hero-title" className="forge-hero relative bg-[#901a1d] text-white overflow-hidden">
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-14 sm:pt-20 lg:pt-24 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8">
          <h1 id="hero-title" className="font-display text-[clamp(60px,11vw,168px)] leading-[0.9] text-white">
            <span className="block text-white/80">We don’t design.</span>
            <span className="forge-strike relative inline-block">
              We forge.
              <span aria-hidden="true" className="forge-sparks">
                {SPARKS.map(([dx, dy, c, d], i) => (
                  <i
                    key={i}
                    style={
                      {
                        '--dx': `${dx}px`,
                        '--dy': `${dy}px`,
                        '--c': c,
                        '--d': `${d}ms`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </span>
            </span>
          </h1>
          <p className="mt-8 max-w-[34em] text-[17px] sm:text-[19px] leading-[1.6] text-white/85">
            A Delhi studio for logos, brand identities and print. Every mark is drawn from research
            and tested at every size, from a favicon to a shop sign.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button
              type="button"
              onClick={onStartProject}
              className="brand-label bg-white text-[#901a1d] text-[16px] px-7 py-4 hover:bg-black hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Start a project
            </button>
            <a
              href="#work"
              className="brand-label text-[16px] text-white underline underline-offset-[6px] decoration-[1.5px] hover:text-white/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              See the work
            </a>
          </div>
        </div>
        <div className="hidden lg:flex lg:col-span-4 justify-end pb-4">
          <img
            src="/assets/brand/forge-mark-on-crimson.svg"
            alt=""
            aria-hidden="true"
            className="forge-anvil w-[300px] h-[300px] object-contain"
            draggable={false}
          />
        </div>
      </div>
    </div>
    <DelhiSkyline />
  </section>
);
