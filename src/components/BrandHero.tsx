import React from 'react';

/**
 * The home page hero, in the Design Forge brand: full crimson, the brand
 * tagline in Anton, the vector flame-and-anvil mark, and the pixel skyline
 * from the business card along the bottom.
 */

// Deterministic skyline so it renders the same on every load.
const BUILDINGS: Array<[number, number]> = [
  [64, 70], [40, 110], [72, 86], [48, 140], [88, 64], [56, 120], [36, 96], [80, 150],
  [52, 78], [68, 128], [44, 92], [92, 112], [60, 72], [48, 136], [76, 100], [40, 84],
  [84, 124], [56, 66], [64, 146], [44, 104], [72, 80], [52, 118],
];

const PixelSkyline: React.FC = () => {
  const width = BUILDINGS.reduce((sum, [w]) => sum + w + 6, 0);
  const height = 160;
  let x = 0;
  const rects: React.ReactNode[] = [];
  BUILDINGS.forEach(([w, h], i) => {
    const top = height - h;
    rects.push(<rect key={`b${i}`} x={x} y={top} width={w} height={h} fill="#7a1518" />);
    // window pixels
    for (let wy = top + 8; wy < height - 6; wy += 10) {
      for (let wx = x + 6; wx < x + w - 6; wx += 10) {
        if ((wx * 7 + wy * 13 + i * 31) % 5 < 2) {
          rects.push(
            <rect key={`w${i}-${wx}-${wy}`} x={wx} y={wy} width={4} height={4} fill="#ffffff" opacity={0.55} />,
          );
        }
      }
    }
    x += w + 6;
  });
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMax slice"
      className="block h-[110px] sm:h-[150px] w-full"
    >
      {rects}
    </svg>
  );
};

interface BrandHeroProps {
  onStartProject: () => void;
}

export const BrandHero: React.FC<BrandHeroProps> = ({ onStartProject }) => (
  <section aria-label="Design Forge studio introduction" className="relative bg-[#901a1d] text-white overflow-hidden">
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-14 sm:pt-20 lg:pt-24 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <p className="brand-label text-[13px] text-white/75">Design Forge · Delhi, India</p>
          <h1 className="mt-5 font-display text-[clamp(56px,10vw,150px)] leading-[0.92] text-white">
            We don’t design.
            <br />
            We forge.
          </h1>
          <p className="mt-8 max-w-[560px] text-[17px] sm:text-[19px] leading-[1.6] text-white/85">
            An independent studio for logos, brand identities and print, built from research and
            made to work everywhere your brand appears.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button
              type="button"
              onClick={onStartProject}
              className="brand-label bg-white text-[#901a1d] text-[14px] px-7 py-4 hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
            >
              Start a project
            </button>
            <a
              href="#work"
              className="brand-label text-[14px] text-white underline underline-offset-[6px] decoration-[1.5px] hover:text-white/75"
            >
              See the work
            </a>
          </div>
        </div>
        <div className="hidden lg:flex lg:col-span-4 justify-end">
          <img
            src="/assets/brand/forge-mark-on-crimson.svg"
            alt=""
            aria-hidden="true"
            className="w-[340px] h-[340px] object-contain"
            draggable={false}
          />
        </div>
      </div>
    </div>
    <PixelSkyline />
  </section>
);
