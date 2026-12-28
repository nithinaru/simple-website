import { useRef, useState } from "react";
import type { Drawable } from "roughjs/bin/core";
import { gen, Paths } from "@/components/sketch";
import { useFrame } from "./use-frame";

/*
 * in god's country: the film as one long road. every sign stands at the
 * minute its place title comes up, in the colour the title has in the film.
 */

const END = 159; // minutes
const PX = 17; // to the minute
const GROUND = 176;

const pen = (seed: number, stroke = "#141414", strokeWidth = 1.5) => ({
  seed,
  roughness: 1.1,
  stroke,
  strokeWidth,
});

type Place = { name: string; at: number; ink: string; art: Drawable[] };

const place = (
  name: string,
  h: number,
  m: number,
  s: number,
  ink: string,
  draw: (x: number) => Drawable[],
): Place => {
  const at = h * 60 + m + s / 60;
  return { name, at, ink, art: draw(at * PX) };
};

const G = GROUND;
const peaks = (seed: number, tall: number) => (x: number) => [
  gen.linearPath(
    [
      [x - 96, G],
      [x - 52, G - tall * 0.7],
      [x - 30, G - tall * 0.45],
      [x + 6, G - tall],
      [x + 40, G - tall * 0.5],
      [x + 56, G - tall * 0.62],
      [x + 98, G],
    ],
    pen(seed),
  ),
  gen.linearPath(
    [
      [x - 8, G - tall * 0.84],
      [x + 2, G - tall * 0.74],
      [x + 9, G - tall * 0.83],
      [x + 17, G - tall * 0.75],
    ],
    pen(seed + 1, "#141414", 1),
  ),
];

const PLACES: readonly Place[] = [
  place("Wyoming", 0, 13, 13, "#e09a2c", peaks(3, 92)),
  place("Chicago", 0, 41, 46, "#ff6222", (x) =>
    [
      [-70, 26, 58],
      [-40, 24, 84],
      [-12, 22, 120],
      [14, 30, 72],
      [48, 24, 96],
    ].map(([dx, w, h], i) =>
      gen.rectangle(x + dx, G - h, w, h, pen(10 + i, "#141414", 1.4)),
    ),
  ),
  place("Uganda", 1, 2, 26, "#a9b400", (x) => [
    gen.line(x, G, x - 4, G - 62, pen(20)),
    gen.line(x - 3, G - 44, x - 32, G - 68, pen(21)),
    gen.line(x - 3, G - 46, x + 30, G - 70, pen(22)),
    gen.ellipse(x - 2, G - 76, 124, 26, pen(23)),
  ]),
  place("Basel", 1, 10, 28, "#b39a63", (x) => [
    gen.rectangle(x - 34, G - 48, 68, 48, pen(30)),
    gen.linearPath(
      [
        [x - 34, G - 48],
        [x - 25, G - 104],
        [x - 14, G - 48],
      ],
      pen(31),
    ),
    gen.linearPath(
      [
        [x + 14, G - 48],
        [x + 25, G - 104],
        [x + 34, G - 48],
      ],
      pen(32),
    ),
  ]),
  place("Camp Flog Gnaw", 1, 19, 56, "#ff7898", (x) => [
    gen.circle(x, G - 60, 92, pen(40)),
    ...[0, 1, 2, 3].map((k) => {
      const a = (k * Math.PI) / 4 + 0.2;
      return gen.line(
        x - Math.cos(a) * 46,
        G - 60 - Math.sin(a) * 46,
        x + Math.cos(a) * 46,
        G - 60 + Math.sin(a) * 46,
        pen(41 + k, "#141414", 1),
      );
    }),
    gen.line(x, G - 60, x - 26, G, pen(46)),
    gen.line(x, G - 60, x + 26, G, pen(47)),
  ]),
  place("Japan", 1, 35, 58, "#1fb0a2", (x) => [
    gen.curve(
      [
        [x - 100, G],
        [x - 40, G - 52],
        [x - 14, G - 98],
        [x + 14, G - 98],
        [x + 40, G - 52],
        [x + 100, G],
      ],
      pen(50),
    ),
  ]),
  place("Roden Crater", 1, 39, 2, "#e41422", (x) => [
    gen.linearPath(
      [
        [x - 46, G],
        [x - 8, G - 44],
        [x + 44, G - 44],
        [x + 84, G],
      ],
      pen(55),
    ),
    gen.ellipse(x + 18, G - 44, 52, 11, pen(56)),
  ]),
  place("Calabasas", 2, 1, 13, "#1848f0", (x) =>
    [-46, 0, 46].map((dx, i) =>
      gen.arc(
        x + dx,
        G,
        50,
        i === 1 ? 92 : 66,
        Math.PI,
        Math.PI * 2,
        false,
        pen(60 + i),
      ),
    ),
  ),
  place("Wyoming", 2, 23, 13, "#fa4a10", peaks(70, 78)),
  place("Belgium", 2, 25, 24, "#d9a31e", (x) => [
    gen.linearPath(
      [
        [x + 6, G],
        [x + 6, G - 60],
        [x + 14, G - 60],
        [x + 14, G - 74],
        [x + 22, G - 74],
        [x + 22, G - 88],
        [x + 34, G - 88],
        [x + 34, G - 74],
        [x + 42, G - 74],
        [x + 42, G - 60],
        [x + 50, G - 60],
        [x + 50, G],
      ],
      pen(80),
    ),
  ]),
  place("Wyoming", 2, 30, 56, "#a9b400", peaks(90, 104)),
  place("Charleston", 2, 31, 32, "#d9a900", (x) => [
    gen.curve(
      [
        [x + 128, G],
        [x + 122, G - 40],
        [x + 130, G - 82],
      ],
      pen(100),
    ),
    ...[-34, -18, 14, 32].map((dx, i) =>
      gen.curve(
        [
          [x + 130, G - 82],
          [x + 130 + dx * 0.6, G - 98],
          [x + 130 + dx, G - 76],
        ],
        pen(101 + i),
      ),
    ),
  ]),
];

const ROAD = [
  gen.line(-300, G, END * PX + 300, G, { ...pen(2), roughness: 0.6 }),
];
const TRUCK = [
  gen.linearPath(
    [
      [-30, -8],
      [-30, -24],
      [-6, -24],
      [2, -36],
      [18, -36],
      [24, -22],
      [32, -20],
      [32, -8],
      [-30, -8],
    ],
    { ...pen(7), fill: "#fff", fillStyle: "solid" },
  ),
  gen.circle(-17, -7, 13, { ...pen(8), fill: "#fff", fillStyle: "solid" }),
  gen.circle(19, -7, 13, { ...pen(9), fill: "#fff", fillStyle: "solid" }),
];

const clockOf = (min: number) => {
  const s = Math.round(min * 60);
  const two = (n: number) => String(n).padStart(2, "0");
  return `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
};

export function Road({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(12);
  const yours = useRef(false);
  const drag = useRef<{ x: number; at: number } | null>(null);

  useFrame(boxRef, (dt) => {
    if (dt && !yours.current) setAt((m) => (m > END ? 0 : m + dt * 2.1));
  });

  const view = mini ? 340 : 560;
  const x = at * PX;
  const last = PLACES.findLast((p) => p.at <= at + 0.02);

  return (
    <div ref={boxRef}>
      <svg
        className={`toy-svg ${mini ? "" : "toy-road"}`}
        viewBox={`0 0 ${view} 216`}
        aria-hidden="true"
        style={{ overflow: "hidden" }}
        onPointerDown={(e) => {
          if (mini) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          yours.current = true;
          drag.current = { x: e.clientX, at };
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const k = view / e.currentTarget.clientWidth;
          const to = drag.current.at - ((e.clientX - drag.current.x) * k) / PX;
          setAt(Math.min(END, Math.max(0, to)));
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <g transform={`translate(${(view * 0.42 - x).toFixed(2)} 0)`}>
          <Paths shapes={ROAD} />
          {PLACES.map((p) => {
            const px = p.at * PX;
            if (Math.abs(px - x) > view + 160) return null;
            // two signs a minute apart would sit on each other
            const high = p.name === "Charleston" || p.name === "Belgium";
            return (
              <g key={p.at}>
                <Paths shapes={p.art} />
                <text
                  x={high ? px + 40 : px}
                  y={high ? 20 : 40}
                  textAnchor="middle"
                  fill={p.ink}
                  fontSize="17"
                  fontWeight="700"
                >
                  {p.name}
                </text>
              </g>
            );
          })}
        </g>
        <g transform={`translate(${view * 0.42} ${G + 7})`}>
          <Paths shapes={TRUCK} />
        </g>
      </svg>
      {mini ? null : (
        <label className="toy-range">
          <span>{clockOf(Math.min(at, END))}</span>
          <input
            type="range"
            min={0}
            max={END}
            step={0.1}
            value={Math.min(at, END)}
            aria-label="Where you are in the film"
            aria-valuetext={`${clockOf(at)}${last ? `, ${last.name}` : ""}`}
            onChange={(e) => {
              yours.current = true;
              setAt(Number(e.target.value));
            }}
          />
          <span>2:39:03</span>
        </label>
      )}
    </div>
  );
}
