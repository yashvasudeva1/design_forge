import React from 'react';

/**
 * The business card's pixel skyline, redrawn as Delhi: Lahori Gate of the Red
 * Fort, Humayun's Tomb, Qutub Minar, India Gate and the Lotus Temple, with
 * plain blocks between them. Each sprite is a grid of cells, '#' filled.
 */
const SPRITES: Record<string, string[]> = {
  qutub: [
    '....#....',
    '....#....',
    '...###...',
    '..#####..',
    '...###...',
    '...###...',
    '...#.#...',
    '...###...',
    '...###...',
    '..#####..',
    '...###...',
    '...###...',
    '...#.#...',
    '...###...',
    '...###...',
    '...###...',
    '.#######.',
    '..#####..',
    '..#####..',
    '..##.##..',
    '..#####..',
    '..#####..',
    '..#####..',
    '..##.##..',
    '..#####..',
    '.#######.',
    '.#######.',
    '.#######.',
    '.###.###.',
    '.#######.',
    '.#######.',
    '.#######.',
    '.###.###.',
    '.#######.',
    '#########',
    '#########',
  ],
  indiagate: [
    '.......#####.......',
    '......#######......',
    '.....#########.....',
    '.....#########.....',
    '...#############...',
    '.#################.',
    '..###############..',
    '..###############..',
    '..######...######..',
    '..#####.....#####..',
    '..####.......####..',
    '..####.......####..',
    '..####.......####..',
    '..####.......####..',
    '..####.......####..',
    '..####.......####..',
    '..####.......####..',
    '..####.......####..',
    '..####.......####..',
    '.#####.......#####.',
  ],
  lotus: [
    '.............#.............',
    '............###............',
    '...........#####...........',
    '......#....#####....#......',
    '.....###..#######..###.....',
    '....#####.#######.#####....',
    '...######.#######.######...',
    '.#.######.#######.######.#.',
    '###.#####.#######.#####.###',
    '####.####.#######.####.####',
    '###########################',
    '###########################',
  ],
  humayun: [
    '..............#..............',
    '..............#..............',
    '............#####............',
    '..........#########..........',
    '.........###########.........',
    '........#############........',
    '........#############........',
    '...#....#############....#...',
    '..###...#############...###..',
    '.#####.###############.#####.',
    '#############################',
    '##..##..###.......###..##..##',
    '##..##..###.......###..##..##',
    '##..##..###.......###..##..##',
    '#############################',
    '#############################',
  ],
  lahori: [
    '..#...................#..',
    '.###.....#.#.#.#.....###.',
    '#####...#########...#####',
    '.###...###########...###.',
    '.###..#############..###.',
    '.###.#.#.#.#.#.#.#.#.###.',
    '.#######################.',
    '.#######################.',
    '.#########.....#########.',
    '.########.......########.',
    '.########.......########.',
    '.########.......########.',
    '.########.......########.',
    '#########.......#########',
  ],
};

type Item = { sprite: keyof typeof SPRITES } | { block: [number, number] };

// Left to right. Qutub Minar and India Gate sit in the middle so they survive
// the crop on narrow screens.
const SEQUENCE: Item[] = [
  { block: [5, 12] }, { block: [4, 18] }, { block: [6, 9] }, { block: [3, 14] },
  { sprite: 'lotus' },
  { block: [5, 15] }, { block: [4, 10] },
  { sprite: 'humayun' },
  { block: [4, 13] }, { block: [3, 20] },
  { sprite: 'qutub' },
  { block: [5, 11] },
  { sprite: 'indiagate' },
  { block: [6, 16] }, { block: [4, 9] },
  { sprite: 'lahori' },
  { block: [5, 17] }, { block: [3, 10] }, { block: [6, 13] }, { block: [4, 19] },
];

const CELL = 4;
const GAP = 2; // cells between items
const HEIGHT = 38; // cells

function build(fill: string, light: string) {
  const rects: React.ReactNode[] = [];
  let x = 0;
  SEQUENCE.forEach((item, i) => {
    if ('sprite' in item) {
      const rows = SPRITES[item.sprite];
      const top = HEIGHT - rows.length;
      rows.forEach((row, ry) => {
        // Merge runs of filled cells into one rect per run.
        let start = -1;
        for (let cx = 0; cx <= row.length; cx++) {
          const on = row[cx] === '#';
          if (on && start < 0) start = cx;
          if (!on && start >= 0) {
            rects.push(
              <rect
                key={`${i}-${ry}-${start}`}
                x={(x + start) * CELL}
                y={(top + ry) * CELL}
                width={(cx - start) * CELL}
                height={CELL}
                fill={fill}
              />,
            );
            start = -1;
          }
        }
      });
      x += rows[0].length + GAP;
    } else {
      const [w, h] = item.block;
      const top = HEIGHT - h;
      rects.push(
        <rect key={`b${i}`} x={x * CELL} y={top * CELL} width={w * CELL} height={h * CELL} fill={fill} />,
      );
      for (let wy = top + 2; wy < HEIGHT - 1; wy += 3) {
        for (let wx = x + 1; wx < x + w - 1; wx += 2) {
          if ((wx * 7 + wy * 13 + i * 31) % 5 < 2) {
            rects.push(
              <rect key={`w${i}-${wx}-${wy}`} x={wx * CELL} y={wy * CELL} width={CELL} height={CELL} fill={light} />,
            );
          }
        }
      }
      x += w + GAP;
    }
  });
  return { rects, width: (x - GAP) * CELL };
}

interface DelhiSkylineProps {
  fill?: string;
  light?: string;
  className?: string;
}

export const DelhiSkyline: React.FC<DelhiSkylineProps> = ({
  fill = '#5a0f12',
  light = 'rgba(241,239,239,0.45)',
  className = 'block h-[120px] sm:h-[160px] lg:h-[190px] w-full',
}) => {
  const { rects, width } = build(fill, light);
  return (
    <svg
      role="img"
      aria-label="Pixel skyline of Delhi: the Lotus Temple, Humayun's Tomb, Qutub Minar, India Gate and the Red Fort's Lahori Gate"
      viewBox={`0 0 ${width} ${HEIGHT * CELL}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      className={className}
    >
      {rects}
    </svg>
  );
};
