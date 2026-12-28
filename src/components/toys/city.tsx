import { useRef, useState } from "react";
import type { Drawable } from "roughjs/bin/core";
import { gen, Paths } from "@/components/sketch";
import { useFrame } from "./use-frame";

/*
 * jewel city: a hundred and eleven years on one slider. the 1915 palaces go
 * down into the ground, the marina's houses come up where they stood, and the
 * one building that was spared stays put.
 */

const GROUND = 214;
const STONE = "#d9b98a";
const DOME = "#c8632b";
const GREEN = "#4f8a5b";
const ink = (seed: number, weight = 1.3) => ({
  seed,
  roughness: 0.8,
  stroke: "#141414",
  strokeWidth: weight,
});
const filled = (seed: number, fill: string) => ({
  ...ink(seed),
  fill,
  fillStyle: "hachure" as const,
  hachureGap: 4,
  fillWeight: 0.9,
  hachureAngle: 60,
});
const box = (x: number, top: number, w: number, seed: number, fill: string) =>
  gen.rectangle(x, top, w, GROUND - top, filled(seed, fill));

// each palace sinks on its own time: [when it starts, its drawing]
const FAIR: [number, Drawable[]][] = [
  [
    0.05,
    [
      box(24, 172, 84, 3, STONE),
      gen.path("M40 172 C40 128 92 128 92 172 Z", filled(5, GREEN)),
      gen.line(66, 138, 66, 124, ink(7)),
      ...[34, 48, 62, 76, 90].map((x, i) =>
        gen.arc(x + 5, 204, 9, 18, Math.PI, 2 * Math.PI, false, ink(9 + i, 1)),
      ),
    ],
  ],
  [
    0.22,
    [
      box(152, 142, 66, 21, STONE),
      gen.path("M172 214 V178 C172 164 198 164 198 178 V214", ink(23, 1.6)),
      gen.rectangle(160, 104, 50, 38, filled(25, STONE)),
      gen.rectangle(167, 74, 36, 30, filled(27, STONE)),
      gen.rectangle(174, 50, 22, 24, filled(29, STONE)),
      gen.rectangle(179, 32, 12, 18, filled(31, DOME)),
      gen.circle(185, 25, 10, filled(33, "#e8a33d")),
      ...[166, 176, 186, 196, 204].map((x, i) =>
        gen.line(x, 110, x, 138, ink(35 + i, 1)),
      ),
    ],
  ],
  [
    0.38,
    [
      box(236, 168, 74, 51, STONE),
      gen.path("M254 168 C254 142 292 142 292 168 Z", filled(53, DOME)),
      gen.line(273, 148, 273, 136, ink(55)),
      ...[244, 258, 272, 286, 300].map((x, i) =>
        gen.line(x, 176, x, 210, ink(57 + i, 1)),
      ),
    ],
  ],
];

const house = (x: number, w: number, top: number, seed: number, fill: string) =>
  [
    box(x, top, w, seed, fill),
    gen.linearPath(
      [
        [x - 3, top],
        [x + w / 2, top - 13],
        [x + w + 3, top],
      ],
      ink(seed + 1),
    ),
    gen.rectangle(x + 5, top + 10, w - 10, 11, ink(seed + 2, 1)),
    gen.rectangle(x + w / 2 - 4, GROUND - 17, 8, 17, ink(seed + 3, 1)),
  ] satisfies Drawable[];

const TODAY: [number, Drawable[]][] = [
  [0.34, house(22, 32, 166, 101, "#8fb3d9")],
  [0.4, house(57, 28, 174, 107, "#e9c46a")],
  [0.46, house(88, 32, 162, 113, "#d98f8f")],
  [0.52, house(146, 30, 170, 119, "#a8c79a")],
  [0.58, house(180, 32, 160, 125, "#e6b89c")],
  [0.64, house(216, 28, 173, 131, "#8fb3d9")],
  [0.7, house(248, 32, 165, 137, "#e9c46a")],
  [0.76, house(284, 26, 174, 143, "#c3a6cf")],
];

// maybeck's palace of fine arts
const KEPT = [
  gen.path("M342 150 C342 108 398 108 398 150 Z", {
    ...filled(201, "#cf6b34"),
    hachureGap: 3,
  }),
  gen.rectangle(338, 150, 64, 10, filled(203, STONE)),
  ...[343, 356, 370, 384, 397].map((x, i) =>
    gen.line(x, 160, x, GROUND, ink(205 + i, 2)),
  ),
  gen.line(326, GROUND, 414, GROUND, ink(215, 2)),
];
const LAND = [gen.line(4, GROUND + 1, 436, GROUND + 1, ink(301, 1.8))];
// the tower wore 102,000 of these
const JEWELS = Array.from({ length: 26 }, (_, i) => {
  const y = 44 + ((i * 37) % 92);
  const half = y < 74 ? 9 : y < 104 ? 15 : 23;
  return {
    x: 185 + (((i * 61) % 100) / 50 - 1) * half,
    y,
    c: ["#1f4fff", "#d6336c", "#2f9e6e", "#f2b705"][i % 4],
    wait: (i * 0.37) % 2.4,
  };
});

const ease = (v: number) => {
  const t = Math.max(0, Math.min(1, v));
  return t * t * (3 - 2 * t);
};

export function City({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const clock = useRef(0);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const lap = clock.current % 9;
    setAt(lap < 4.5 ? ease((lap - 1.4) / 2.6) : 1 - ease((lap - 6) / 2.6));
  });

  const sink = (start: number) => ease((at - start) / 0.34) * 214;
  const rise = (start: number) => (1 - ease((at - start) / 0.24)) * 90;

  return (
    <div className="toy-city" ref={boxRef}>
      <svg className="toy-svg" viewBox="0 4 440 226" aria-hidden="true">
        <defs>
          <clipPath id={mini ? "above-mini" : "above"}>
            <rect x="0" y="-20" width="440" height={GROUND + 20} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${mini ? "above-mini" : "above"})`}>
          {FAIR.map(([start, shapes], i) => (
            <g key={start} transform={`translate(0 ${sink(start).toFixed(1)})`}>
              <Paths shapes={shapes} />
              {i === 1
                ? JEWELS.map((j) => (
                    <circle
                      key={`${j.x}-${j.y}`}
                      className="toy-jewel"
                      cx={j.x.toFixed(1)}
                      cy={j.y}
                      r="1.7"
                      fill={j.c}
                      style={{ animationDelay: `${j.wait.toFixed(2)}s` }}
                    />
                  ))
                : null}
            </g>
          ))}
          {TODAY.map(([start, shapes]) => (
            <g key={start} transform={`translate(0 ${rise(start).toFixed(1)})`}>
              <Paths shapes={shapes} />
            </g>
          ))}
        </g>
        <Paths shapes={KEPT} />
        <Paths shapes={LAND} />
      </svg>
      {mini ? null : (
        <label className="toy-range">
          <span>1915</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.002}
            value={at}
            aria-label="Year"
            aria-valuetext={String(Math.round(1915 + at * 111))}
            onChange={(e) => setAt(Number(e.target.value))}
          />
          <span>2026</span>
        </label>
      )}
    </div>
  );
}
