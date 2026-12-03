import { useEffect, useMemo, useRef, useState } from "react";
import type { Drawable } from "roughjs/bin/core";
import { gen, Paths } from "@/components/sketch";

/*
 * somewhere for the horse to run, along the bottom of the window. sallie
 * gardner (eadweard muybridge's "the horse in motion", palo alto, 19 june
 * 1878, long in the public domain) gallops on the spot while the scene goes
 * by behind her, far things slowly and the ground at exactly the pace of her
 * legs, which is how she can run for ever without getting anywhere.
 *
 * the scene is the golden gate, dressed for the time of year: a few strips,
 * each repeating end to end, something coming down, and something in the
 * road for her to jump
 * (the space bar, or a tap on a touch screen).
 *
 * drawn in the browser only: how much of it there is depends on the window.
 */

const GALLOP = 11; // frames in her stride; the one after them is standing
const STRIDE = 2.7; // ground covered in one stride, in horse lengths
const PACE = 1; // strides a second
const INKS = 3; // how many different printings of the ink she cycles through

const BLUE = "#1f4fff";
const ORANGE = "#c8432b";
const YELLOW = "#fdb515";
const PENCIL = "#9c9c9c";
const GREEN = "#2f8f5b";
const AUTUMN = [ORANGE, YELLOW, "#a34a1e", "#e0861f"];
const ICE = "#7fa6d6"; // snow, drawn in a pale blue pencil on the white page
const PINE = "#2c6e49";
const FOG = "#b9c3cf";
const BULBS = [ORANGE, YELLOW, BLUE, GREEN, "#d6336c"];
const BLOSSOM = ["#ec7fa6", "#f4a6c0", "#d6336c"];

/*
 * the season the scene is dressed for, from the date (northern, by month):
 *   spring  march-may      blossom on the hills, poppies, petals, eggs
 *   summer  june-august    sun, gulls, a little fog, cypresses, crabs
 *   fall    september-nov  autumn trees, leaves coming down, pumpkins
 *   winter  december-feb   lights strung along the cable, lit pines, snow,
 *                          snowmen
 * ?season=spring (and so on) in the address shows one out of its time
 */
export type Season = "spring" | "summer" | "fall" | "winter";
const SEASONS: Season[] = ["spring", "summer", "fall", "winter"];
const seasonOf = (day: Date): Season =>
  SEASONS[Math.floor(((day.getMonth() + 10) % 12) / 3)];

const WAVE = Math.PI * 2;

const dice = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const n = (v: number) => Math.round(v * 100) / 100;

// scribbled in with colour, the way the flowers are
const hatch = (colour: string, seed: number, gap = 2.2) => ({
  seed,
  roughness: 0.9,
  strokeWidth: 1.1,
  stroke: colour,
  fill: colour,
  fillStyle: "hachure",
  hachureGap: gap,
  fillWeight: 0.7,
  hachureAngle: -41 + (seed % 5) * 20,
});

const pen = (colour: string, seed: number, weight = 1.2) => ({
  seed,
  roughness: 0.9,
  stroke: colour,
  strokeWidth: weight,
});

/** one stroke along the top of some hills, end to end */
const ridge = (
  wide: number,
  tall: number,
  at: (x: number) => number,
  colour: string,
  seed: number,
) => {
  const top: [number, number][] = [];
  const steps = Math.round(wide / 46);
  for (let i = 0; i <= steps; i++) {
    const x = (i * wide) / steps;
    top.push([n(x), n(tall - at(x))]);
  }
  return gen.curve(top, pen(colour, seed, 1.3));
};

type Strip = {
  wide: number; // the drawing repeats every this far
  drift: number; // how fast it goes by, as a share of the ground's speed
  art: React.ReactNode;
};

type Built = {
  tall: number; // every strip is drawn in a box this tall
  ground: number; // how far up from the bottom she runs
  strips: Strip[];
};

const BUILD: { bridge: (season: Season) => Built } = {
  bridge(season) {
    const tall = 142;
    const ground = 37; // the roadway is a long way above the water
    const floor = tall - ground;
    const sea = tall - 5;
    const span = 860; // tower to tower
    const mid = span / 2;
    const top = 10;
    const low = floor - 6;
    // a hanging cable: flat in the middle of the span, steepest at the tower
    const cable = (x: number) =>
      low - (low - top) * (Math.min(x, span - x) / mid) ** 2;
    const paint = (seed: number, weight = 1.2) => pen(ORANGE, seed, weight);

    // the roadway, and the truss under it that keeps it stiff
    let zig = `M 0 ${floor + 7}`;
    for (let x = 0; x < span; x += 10) {
      zig += ` L ${x + 5} ${floor + 1.5} L ${x + 10} ${floor + 7}`;
    }
    const built: Drawable[] = [
      gen.line(0, floor + 1, span, floor + 1, paint(1, 1.7)),
      gen.line(0, floor + 7, span, floor + 7, paint(2, 1.1)),
      gen.path(zig, { ...paint(3, 0.7), roughness: 0.4 }),
    ];

    // a tower: two legs that step in as they climb, the way the real ones do
    const steps: [number, number, number][] = [
      [floor + 1, floor - 36, 7.4],
      [floor - 36, floor - 63, 6.4],
      [floor - 63, floor - 83, 5.4],
      [floor - 83, top, 4.6],
    ];
    for (const side of [-10, 10]) {
      const cx = mid + side;
      for (const [i, [from, to, w]] of steps.entries()) {
        built.push(
          gen.rectangle(
            n(cx - w / 2),
            to,
            w,
            from - to,
            hatch(ORANGE, 20 + i + side, 1.15),
          ),
        );
      }
      built.push(
        // below the road, down to the pier
        gen.rectangle(
          cx - 4.2,
          floor + 7,
          8.4,
          sea - 9 - (floor + 7),
          hatch(ORANGE, 30 + side, 1.15),
        ),
        // and the cap the cable sits on
        gen.rectangle(cx - 2.8, top - 4, 5.6, 4, paint(34 + side, 1.1)),
      );
    }
    // the four portals between the legs above the road
    // solid bands, deepest at the bottom, each with a rib across it
    for (const [i, [y, h]] of [
      [floor - 41, 10],
      [floor - 67, 8],
      [floor - 86, 6.5],
      [top + 0.5, 5.5],
    ].entries()) {
      built.push(
        gen.rectangle(mid - 7, y, 14, h, hatch(ORANGE, 40 + i, 1.3)),
        gen.line(mid - 7, n(y + h / 2), mid + 7, n(y + h / 2), {
          ...paint(44 + i, 0.6),
          roughness: 0.4,
        }),
      );
    }
    // the road passes through the tower under a last band
    built.push(gen.rectangle(mid - 7, floor - 5, 14, 5, paint(48, 1)));
    // crossed braces between them below it
    const under = (sea - 9 - (floor + 7)) / 2;
    for (let i = 0; i < 2; i++) {
      const y = floor + 7 + i * under;
      built.push(
        gen.line(mid - 6.5, y, mid + 6.5, n(y + under), paint(50 + i, 0.9)),
        gen.line(mid + 6.5, y, mid - 6.5, n(y + under), paint(52 + i, 0.9)),
      );
    }
    // the cable swings down from the tower to the middle of each span
    for (const [from, to] of [
      [0, mid],
      [mid, span],
    ]) {
      const along: [number, number][] = [];
      for (let x = from; x <= to + 0.1; x += mid / 20)
        along.push([n(x), n(cable(x))]);
      built.push(gen.curve(along, { ...paint(from + 5, 1.7), roughness: 0.5 }));
    }
    // and the ropes that hang the road from it
    for (let x = 10; x < span; x += 10) {
      if (Math.abs(x - mid) < 15 || floor + 1 - cable(x) < 3) continue;
      built.push(
        gen.line(x, n(cable(x)), x, floor + 1, {
          ...paint(x, 0.5),
          roughness: 0.35,
        }),
      );
    }
    if (season === "winter") {
      // a string of bulbs hung along the cable, a little below it
      const bulb = dice(9);
      for (let x = 8, i = 0; x < span - 4; x += 15, i++) {
        if (Math.abs(x - mid) < 14) continue;
        built.push(
          gen.circle(n(x), n(cable(x) + 3.2), 3.4, {
            ...hatch(BULBS[i % BULBS.length], 600 + i, 0.9),
            strokeWidth: 0.8,
            roughness: 0.6 + bulb() * 0.4,
          }),
        );
      }
    }
    // the pier it stands on in the water
    built.push(
      gen.rectangle(mid - 23, sea - 9, 46, 10, hatch(PENCIL, 60, 2.4)),
    );

    const roll = dice(41);
    const water: Drawable[] = [];
    for (let x = 20; x < 600; x += 34 + roll() * 50) {
      const y = sea - 2 + roll() * 6;
      water.push(
        gen.curve(
          [
            [n(x), n(y)],
            [n(x + 5), n(y - 1.6)],
            [n(x + 10), n(y)],
            [n(x + 15), n(y - 1.6)],
            [n(x + 20), n(y)],
          ],
          pen(BLUE, Math.round(x), 1),
        ),
      );
    }
    // a sailing boat out on the bay
    const boat = (x: number, seed: number) => [
      gen.path(
        `M ${x - 9} ${sea - 6} L ${x + 9} ${sea - 6} L ${x + 6} ${sea - 2} L ${x - 6} ${sea - 2} Z`,
        hatch(BLUE, seed, 1.6),
      ),
      gen.line(x, sea - 6, x, sea - 27, pen(PENCIL, seed + 1, 1)),
      gen.polygon(
        [
          [x + 1.5, sea - 26],
          [x + 11, sea - 9],
          [x + 1.5, sea - 9],
        ],
        pen(PENCIL, seed + 2, 1),
      ),
      gen.polygon(
        [
          [x - 1.5, sea - 22],
          [x - 8, sea - 9],
          [x - 1.5, sea - 9],
        ],
        pen(PENCIL, seed + 3, 1),
      ),
    ];
    // alcatraz, far out: the rock, the cell house, the lighthouse, the tank
    const rock = (x: number) => [
      gen.curve(
        [
          [x - 44, sea - 8],
          [x - 30, sea - 15],
          [x - 8, sea - 18],
          [x + 16, sea - 17],
          [x + 34, sea - 13],
          [x + 46, sea - 8],
        ],
        pen(PENCIL, 90, 1.1),
      ),
      gen.rectangle(x - 16, sea - 24, 30, 6.5, pen(PENCIL, 91, 1)),
      gen.line(x + 19, sea - 17, x + 19, sea - 33, pen(PENCIL, 92, 1.1)),
      gen.circle(x + 19, sea - 34, 2.6, hatch(YELLOW, 93, 1)),
      gen.line(x - 27, sea - 15, x - 27, sea - 25, pen(PENCIL, 94, 0.9)),
      gen.rectangle(x - 30, sea - 29, 6, 4, pen(PENCIL, 95, 0.9)),
    ];
    // the headlands, and the trees along the top of them
    const hills = (x: number) =>
      50 +
      13 * Math.sin((WAVE * x) / 800 + 1) +
      7 * Math.sin((WAVE * x) / (1600 / 3) + 2.2);
    const trees: Drawable[] = [];
    const grow = dice(77);
    for (
      let x = 12;
      x < 1590;
      x += (season === "summer" ? 30 : 13) + grow() * 30
    ) {
      const r = 4.5 + grow() * 4.5;
      const y = tall - hills(x);
      const seed = Math.round(x);
      if (season === "fall") {
        const colour = AUTUMN[Math.floor(grow() * AUTUMN.length)];
        trees.push(
          gen.line(n(x), n(y + 1), n(x), n(y - r * 0.9), pen(PENCIL, 5, 0.8)),
          gen.circle(n(x), n(y - r * 1.5), n(r * 2), {
            ...hatch(colour, seed, 1.5),
            strokeWidth: 0.8,
          }),
        );
      } else if (season === "summer") {
        // a monterey cypress, flattened and leaning away from the sea wind
        const lean = r * 0.8;
        trees.push(
          gen.path(
            `M ${n(x)} ${n(y + 1)} Q ${n(x + lean * 0.3)} ${n(y - r)} ${n(x + lean)} ${n(y - r * 1.7)}`,
            pen(PENCIL, 5, 0.9),
          ),
          gen.ellipse(n(x + lean), n(y - r * 2), n(r * 3.4), n(r * 1.3), {
            ...hatch("#3f6b52", seed, 1.6),
            strokeWidth: 0.8,
            hachureAngle: -12,
          }),
        );
      } else if (season === "spring") {
        // a tree in blossom, and poppies in the grass below it
        const colour = BLOSSOM[Math.floor(grow() * BLOSSOM.length)];
        trees.push(
          gen.line(n(x), n(y + 1), n(x), n(y - r * 0.9), pen(PENCIL, 5, 0.8)),
          gen.circle(n(x), n(y - r * 1.5), n(r * 2), {
            ...hatch(colour, seed, 1.8),
            strokeWidth: 0.8,
          }),
        );
        for (let k = 0; k < 2; k++)
          trees.push(
            gen.circle(n(x + 6 + grow() * 10), n(y + 3 + grow() * 9), 2.2, {
              ...hatch(ORANGE, seed + 9 + k, 0.8),
              strokeWidth: 0.6,
            }),
          );
      } else {
        // a pine hung with lights: a tall triangle on a short trunk
        const t = y - r * 2.9;
        trees.push(
          gen.line(n(x), n(y + 1), n(x), n(y - r * 0.5), pen(PENCIL, 5, 0.8)),
          gen.polygon(
            [
              [n(x - r), n(y - r * 0.4)],
              [n(x), n(t)],
              [n(x + r), n(y - r * 0.4)],
            ],
            { ...hatch(PINE, seed, 1.5), strokeWidth: 0.8 },
          ),
        );
        for (let k = 0; k < 3; k++) {
          const up = 0.7 + k * 0.6;
          trees.push(
            gen.circle(
              n(x + (k % 2 ? 0.35 : -0.3) * r * (1.1 - k * 0.3)),
              n(y - r * up),
              2.4,
              {
                ...hatch(BULBS[(seed + k) % BULBS.length], seed + k, 0.8),
                strokeWidth: 0.6,
              },
            ),
          );
        }
      }
    }
    // karl the fog: a few thin banks, scribbled flat, drifting in off the sea
    const fog: Drawable[] = [];
    const bank = dice(13);
    for (let x = 160; x < 1400; x += 480 + bank() * 260) {
      fog.push(
        gen.ellipse(
          n(x),
          n(46 + bank() * 26),
          n(200 + bank() * 180),
          n(7 + bank() * 6),
          {
            seed: Math.round(x),
            roughness: 1.4,
            stroke: FOG,
            strokeWidth: 0.7,
            fill: FOG,
            fillStyle: "hachure",
            hachureGap: 3.4,
            fillWeight: 0.8,
            hachureAngle: -4,
          },
        ),
      );
    }
    // summer: the sun up over the headlands, and gulls over the water
    const sun: Drawable[] = [];
    const gulls: Drawable[] = [];
    if (season === "summer") {
      const [sx, sy] = [330, 26];
      sun.push(
        gen.circle(sx, sy, 22, {
          ...hatch(YELLOW, 501, 1.6),
          strokeWidth: 1.2,
        }),
      );
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * WAVE;
        sun.push(
          gen.line(
            n(sx + Math.cos(a) * 15),
            n(sy + Math.sin(a) * 15),
            n(sx + Math.cos(a) * 21),
            n(sy + Math.sin(a) * 21),
            pen(YELLOW, 510 + k, 1.3),
          ),
        );
      }
      const fly = dice(23);
      for (let x = 120; x < 1250; x += 170 + fly() * 220) {
        const y = 28 + fly() * 34;
        const w = 4 + fly() * 2.5;
        gulls.push(
          gen.path(
            `M ${n(x - w)} ${n(y - 1.5)} Q ${n(x - w / 2)} ${n(y - 3.5)} ${n(x)} ${n(y)} Q ${n(x + w / 2)} ${n(y - 3.5)} ${n(x + w)} ${n(y - 1.5)}`,
            pen(PENCIL, 520 + Math.round(x), 1),
          ),
        );
      }
    }
    return {
      tall,
      ground,
      strips: [
        {
          // the headlands across the water
          wide: 1600,
          drift: 0.03,
          art: (
            <Paths
              shapes={[...sun, ridge(1600, tall, hills, PENCIL, 3), ...trees]}
            />
          ),
        },
        {
          wide: 1300,
          drift: 0.1,
          art: (
            <Paths
              shapes={[
                ...gulls,
                ...boat(300, 70),
                ...rock(640),
                ...boat(1040, 80),
              ]}
            />
          ),
        },
        { wide: 600, drift: 0.3, art: <Paths shapes={water} /> },
        { wide: span, drift: 1, art: <Paths shapes={built} /> },
        ...(season === "summer"
          ? [{ wide: 1400, drift: 0.55, art: <Paths shapes={fog} /> }]
          : []),
      ],
    };
  },
};

/* a leaf: two curves to a point, a rib down the middle, scribbled in */
const leaf = (colour: string, seed: number): Drawable[] => [
  gen.path("M12 2 C 20 7 20 16 12 21 C 4 16 4 7 12 2 Z", {
    ...hatch(colour, seed, 2.3),
    strokeWidth: 1.2,
  }),
  gen.line(12, 4, 12, 23.5, pen(colour, seed + 1, 1.1)),
];

/* a snowflake: three strokes crossed */
const flake = (seed: number): Drawable[] =>
  [0, 60, 120].map((a, k) => {
    const r = (a * Math.PI) / 180;
    const dx = n(Math.cos(r) * 8);
    const dy = n(Math.sin(r) * 8);
    return gen.line(12 - dx, 12 - dy, 12 + dx, 12 + dy, {
      ...pen(ICE, seed + k, 1.6),
      roughness: 0.5,
    });
  });

/** leaves (or snow, or petals) coming down, blown back the way she came */
function Leaves({
  count,
  kind,
}: {
  count: number;
  kind: "leaf" | "snow" | "petal";
}) {
  const roll = dice(19);
  const small = kind !== "leaf";
  return (
    <div className="leaves" data-kind={kind}>
      {Array.from({ length: count }, (_, i) => {
        const fall = (small ? 8 : 5) + roll() * 5; // seconds down
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: a fixed handful
            key={i}
            className="leaf"
            style={
              {
                "--x": `${n(roll() * 118 - 4)}%`,
                "--s": `${n(small ? 6 + roll() * 6 : 9 + roll() * 6)}px`,
                "--d": `${n(fall)}s`,
                "--delay": `${n(-roll() * fall)}s`,
                "--w": `${n(1.1 + roll() * 1.6)}s`,
                "--blow": `${Math.round((small ? -120 : -240) * (0.5 + roll()))}px`,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <Paths
                shapes={
                  kind === "snow"
                    ? flake(200 + i)
                    : kind === "petal"
                      ? leaf(BLOSSOM[i % BLOSSOM.length], 200 + i)
                      : leaf(AUTUMN[i % AUTUMN.length], 200 + i)
                }
              />
            </svg>
          </span>
        );
      })}
    </div>
  );
}

const HURDLES = 4; // how many can be on the road at once

// something in the road to jump, for each season; each fits a 16 x 14 box
const HURDLE: Record<Season, Drawable[]> = {
  fall: [
    gen.ellipse(8, 9, 14, 9.5, {
      ...hatch(ORANGE, 311, 1.5),
      strokeWidth: 1.2,
    }),
    gen.ellipse(8, 9, 6, 9.5, pen(ORANGE, 312, 0.9)),
    gen.line(8, 4.4, 9.2, 1.4, pen(GREEN, 313, 1.5)),
  ],
  // a snowman with a carrot nose and a hat
  winter: [
    gen.circle(8, 9.8, 8.4, { ...hatch(ICE, 321, 1.7), strokeWidth: 1.5 }),
    gen.circle(8, 4.4, 5.4, { ...hatch(ICE, 322, 1.7), strokeWidth: 1.5 }),
    gen.line(8.6, 4.6, 12, 5.2, pen(ORANGE, 323, 1.4)),
    gen.rectangle(6, -0.6, 4, 3, {
      ...hatch("#3a3a3a", 324, 1),
      strokeWidth: 0.9,
    }),
    gen.line(4.6, 2.2, 11.4, 2.2, pen("#3a3a3a", 325, 1.1)),
  ],
  // a crab up off the beach
  summer: [
    gen.ellipse(8, 9.5, 11, 6.5, {
      ...hatch(ORANGE, 331, 1.3),
      strokeWidth: 1.1,
    }),
    gen.path("M 3 8.5 Q 0.5 6 2 3.5", pen(ORANGE, 332, 1.1)),
    gen.path("M 13 8.5 Q 15.5 6 14 3.5", pen(ORANGE, 333, 1.1)),
    gen.circle(2, 3.2, 2.6, hatch(ORANGE, 334, 1)),
    gen.circle(14, 3.2, 2.6, hatch(ORANGE, 335, 1)),
    gen.line(4, 11.5, 1.5, 13.5, pen(ORANGE, 336, 0.9)),
    gen.line(12, 11.5, 14.5, 13.5, pen(ORANGE, 337, 0.9)),
  ],
  // a painted egg
  spring: [
    gen.ellipse(8, 7.6, 10.5, 13, {
      ...hatch(YELLOW, 351, 1.6),
      strokeWidth: 1.2,
    }),
    gen.path("M 3 8 L 5 6 L 7 8 L 9 6 L 11 8 L 13 6", pen(BLUE, 352, 1.3)),
    gen.circle(6, 11, 1.8, hatch(ORANGE, 353, 0.8)),
    gen.circle(10, 11, 1.8, hatch(ORANGE, 354, 0.8)),
  ],
};

export function Scene({ show }: { show: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const riderRef = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState(0);
  // the season to dress the scene for: today's, unless ?season= says
  const [season, setSeason] = useState<Season>("fall");
  useEffect(() => {
    const pick = new URLSearchParams(window.location.search).get("season");
    setSeason(
      SEASONS.includes(pick as Season)
        ? (pick as Season)
        : seasonOf(new Date()),
    );
  }, []);
  const built = useMemo(() => BUILD.bridge(season), [season]);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const watch = new ResizeObserver(() => setWidth(scene.clientWidth));
    watch.observe(scene);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const scene = ref.current;
    const rider = riderRef.current;
    const horse = rider?.querySelector<HTMLElement>(".horse");
    if (!show || !width || !scene || !rider || !horse) return;

    let shown = -1;
    const frame = (i: number) => {
      if (i === shown) return;
      shown = i;
      horse.style.backgroundPositionX = `${(i / GALLOP) * 100}%`;
      // each picture gets its own printing of the ink, so the grain belongs
      // to her and isn't a still screen she's moving behind
      horse.style.filter = `url(#tx-horse-${i % INKS})`;
    };
    const wide = horse.offsetWidth;
    const mark = Math.max(14, width * 0.3 - wide / 2); // where she runs
    rider.dataset.here = "";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // no galloping: she stands and looks at the view
      frame(GALLOP);
      rider.style.translate = `${mark.toFixed(1)}px`;
      return;
    }

    // the ground goes by at exactly the pace of her legs
    const speed = (wide * STRIDE * PACE) / 1000; // px per ms
    // measured once: how far each strip slides before it repeats
    const laps = [...scene.querySelectorAll<HTMLElement>(".scene-strip")].map(
      (strip) => ({
        strip,
        lap: (strip.firstElementChild as Element).getBoundingClientRect().width,
        drift: Number(strip.dataset.drift),
      }),
    );
    // the opening: the scene is drawn across from the left (see .scene in
    // globals.css) while the ground gets up to speed, and she rides in a
    // beat later, once there is something under her to run on
    const wait = 900;
    const arrive = 3200;
    const upTo = 2600; // how long the ground takes to reach her pace
    let raf = 0;
    // a beat after the page settles, so this doesn't start in the same
    // frame as the text being redrawn (the sheet waits as long; see .scene)
    const began = performance.now() + 300;

    // jumping: the space bar, or a finger where there is no keyboard
    const CROUCH = 80; // ms sinking before she goes
    const AIR = 640; // ms off the ground
    const SETTLE = 150; // ms giving at the knees after
    const high = wide * 0.7;
    let leapt = -1;
    let landed = false;
    let phase = 0; // where in her stride she is, shifted by each landing
    const leap = () => {
      if (leapt >= 0 || performance.now() - began < wait + 600) return;
      leapt = performance.now();
      scene.dataset.jumped = "";
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      if ((e.target as HTMLElement).closest?.("input, textarea")) return;
      e.preventDefault();
      leap();
    };
    // a finger on a touch screen counts, since a phone has no space bar; a
    // mouse click doesn't
    const onTap = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      const on = e.target as HTMLElement;
      if (on.closest?.("a, button, [role=button], .net, .dock")) return;
      leap();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onTap);

    // things in the road, each at a place along the ground
    const roll = dice(5);
    const gap = () => speed * 1000 * (1.7 + roll() * 1.9);
    const count = rider.querySelector<HTMLElement>(".rider-count");
    let cleared = 0;
    // the first one reaches her about two seconds after she has arrived,
    // while the label saying how to jump is still up
    let last = speed * 5700;
    const hurdles = [...scene.querySelectorAll<HTMLElement>(".hurdle")].map(
      (el) => {
        const at = last;
        last += gap();
        return { el, at, done: false, tall: el.getBoundingClientRect().height };
      },
    );

    const step = (now: number) => {
      const t = Math.max(0, now - began);
      const gone = speed * (t < upTo ? (t * t) / (2 * upTo) : t - upTo / 2);
      for (const { strip, lap, drift } of laps) {
        strip.style.translate = `${(-((gone * drift) % lap)).toFixed(1)}px`;
      }
      // coming in, she also covers the ground between the edge and her mark
      const in01 = Math.min(1, Math.max(0, (t - wait) / arrive));
      const come = (mark + wide) * (1 - (1 - in01) ** 3);
      // a jump in three parts: she sinks to push off, goes over with her
      // legs folding and then reaching, and gives a little as she lands
      let up = 0;
      let air = -1;
      let tilt = 0;
      let squash = 0; // + is sunk and wide, - is stretched and tall
      if (leapt >= 0) {
        const e = now - leapt;
        if (e < CROUCH) {
          squash = Math.sin((e / CROUCH) * (Math.PI / 2));
          tilt = -5 * squash;
          air = 4;
        } else if (e < CROUCH + AIR) {
          const p = (e - CROUCH) / AIR;
          up = high * 4 * p * (1 - p);
          tilt = -5 * (1 - p) ** 6 - 15 * Math.sin(WAVE * p);
          squash = -0.7 * Math.max(0, 1 - p / 0.3);
          air =
            p < 0.08
              ? 5
              : p < 0.17
                ? 4
                : p < 0.5
                  ? 3
                  : p < 0.6
                    ? 6
                    : p < 0.74
                      ? 7
                      : p < 0.88
                        ? 8
                        : 9;
          landed = false;
        } else if (e < CROUCH + AIR + SETTLE) {
          if (!landed) {
            landed = true;
            // she comes down on the last picture of the stride, so her legs
            // set off again from the one after it
            const now01 = ((gone + come) / (wide * STRIDE)) % 1;
            phase = (10.5 / GALLOP - now01 + 1) % 1;
          }
          squash = 0.8 * Math.sin(((e - CROUCH - AIR) / SETTLE) * Math.PI);
        } else leapt = -1;
      }
      rider.style.rotate = `${tilt.toFixed(1)}deg`;
      rider.style.scale = `${(1 + 0.05 * squash).toFixed(3)} ${(1 - 0.1 * squash).toFixed(3)}`;
      rider.style.translate = `${(come - wide).toFixed(1)}px ${(-up).toFixed(1)}px`;
      frame(
        air >= 0
          ? air
          : Math.floor(
              (((gone + come) / (wide * STRIDE) + phase) % 1) * GALLOP,
            ),
      );

      for (const h of hurdles) {
        const x = mark + wide * 0.5 + (h.at - gone);
        if (x < -60) {
          // gone by: back of the queue, stood up again
          h.at = Math.max(last, gone + width) + gap();
          last = h.at;
          h.done = false;
          delete h.el.dataset.down;
          continue;
        }
        h.el.style.translate = `${x.toFixed(1)}px`;
        if (!h.done && Math.abs(h.at - gone) < wide * 0.14) {
          h.done = true;
          if (up > h.tall * 0.9) cleared += 1;
          else {
            cleared = 0;
            h.el.dataset.down = "";
          }
          if (count) count.dataset.n = String(cleared).padStart(2, "0");
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onTap);
      delete rider.dataset.here;
    };
  }, [show, width]);

  const strip = (s: Strip, key: number) => (
    <div key={key} className="scene-strip" data-drift={s.drift}>
      {Array.from(
        { length: width ? Math.ceil(width / (s.wide * 0.55)) + 1 : 0 },
        (_, i) => (
          <svg
            // biome-ignore lint/suspicious/noArrayIndexKey: identical copies side by side
            key={i}
            viewBox={`0 0 ${s.wide} ${built.tall}`}
            style={{ width: `calc(var(--u) * ${s.wide}px)` }}
            aria-hidden="true"
          >
            {/* drawn once; the copies beside it point back at the first.
                anything hanging over either end of the drawing is drawn
                again over the other end, so nothing is cut at the seams */}
            {i === 0 ? (
              <g id={`strip-${key}`}>
                <g id={`strip-${key}-art`}>{s.art}</g>
                <use href={`#strip-${key}-art`} x={-s.wide} />
                <use href={`#strip-${key}-art`} x={s.wide} />
              </g>
            ) : (
              <use href={`#strip-${key}`} />
            )}
          </svg>
        ),
      )}
    </div>
  );

  return (
    <div
      ref={ref}
      className="scene"
      data-scene="bridge"
      data-season={season}
      data-show={show ? "" : undefined}
      aria-hidden="true"
      style={
        {
          "--tall": built.tall,
          "--ground": built.ground,
        } as React.CSSProperties
      }
    >
      {built.strips.map(strip)}
      {season !== "summer" && (
        <Leaves
          key={season}
          count={season === "fall" ? 16 : 22}
          kind={
            season === "fall" ? "leaf" : season === "winter" ? "snow" : "petal"
          }
        />
      )}
      {Array.from({ length: HURDLES }, (_, i) => (
        <svg
          // biome-ignore lint/suspicious/noArrayIndexKey: a fixed few
          key={i}
          className="hurdle"
          viewBox="0 0 16 14"
          aria-hidden="true"
        >
          <Paths shapes={HURDLE[season]} />
        </svg>
      ))}
      <span ref={riderRef} className="rider">
        <span className="horse" />
        <span className="rider-hint" />
        <span className="rider-count" />
      </span>
    </div>
  );
}
