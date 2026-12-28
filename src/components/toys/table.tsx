import { useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";
import { useFrame } from "./use-frame";

/*
 * good company: four agents round a table, one price. only maya's own agent
 * knows why it said no; the chief just gets the word "budget".
 */

const ink = (seed: number, weight = 1.5) => ({
  seed,
  roughness: 1,
  stroke: "#141414",
  strokeWidth: weight,
});

const TABLE = [gen.ellipse(200, 128, 150, 74, ink(3, 1.8))];
// maya's $25 is hers. the others' limits are made up for this drawing
const SEATS = [
  { name: "one", x: 82, y: 62, limit: 55, seed: 11, side: -1 },
  { name: "Maya", x: 318, y: 62, limit: 25, seed: 21, side: 1 },
  { name: "three", x: 82, y: 172, limit: 62, seed: 31, side: -1 },
  { name: "four", x: 318, y: 172, limit: 40, seed: 41, side: 1 },
].map((p) => ({
  ...p,
  face: [gen.circle(p.x, p.y, 42, ink(p.seed))],
  string: [
    gen.line(p.x - p.side * 26, p.y + 6, 200 + p.side * 70, 124, {
      ...ink(p.seed + 2, 1),
      strokeLineDash: [3, 5],
    }),
  ],
}));

export function Table({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [price, setPrice] = useState(38);
  const clock = useRef(0);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    setPrice(Math.round(36 - Math.cos(clock.current * 0.9) * 22));
  });

  const no = SEATS.filter((p) => price > p.limit).length;
  return (
    <div ref={boxRef}>
      <svg className="toy-svg" viewBox="24 22 352 194" aria-hidden="true">
        <Paths shapes={TABLE} />
        <text x="200" y="133" textAnchor="middle" className="toy-num">
          ${price}
        </text>
        {SEATS.map((p) => {
          const out = price > p.limit;
          const mouth = out
            ? `M${p.x - 6} ${p.y + 9}Q${p.x} ${p.y + 4} ${p.x + 6} ${p.y + 9}`
            : `M${p.x - 7} ${p.y + 5}Q${p.x} ${p.y + 13} ${p.x + 7} ${p.y + 5}`;
          return (
            <g key={p.name}>
              <Paths shapes={p.string} />
              <Paths shapes={p.face} />
              <circle cx={p.x - 6} cy={p.y - 4} r="1.8" fill="#141414" />
              <circle cx={p.x + 6} cy={p.y - 4} r="1.8" fill="#141414" />
              <path
                d={mouth}
                fill="none"
                stroke="#141414"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {mini ? null : (
                <text
                  x={p.x}
                  y={p.y < 100 ? p.y - 29 : p.y + 36}
                  textAnchor="middle"
                  className="toy-tag"
                  fill={out ? "#c8432b" : "#141414"}
                >
                  {out ? "DECLINE: budget" : "ACCEPT"}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {mini ? null : (
        <>
          <label className="toy-range">
            <span>$10</span>
            <input
              type="range"
              min={10}
              max={70}
              value={price}
              aria-label="Price of dinner, each"
              aria-valuetext={`$${price}`}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
            <span>$70</span>
          </label>
          <div className="toy-row">
            <output data-ok={no === 0}>
              {no === 0
                ? "everyone's in"
                : `the chief hears: ${no} said no. budget`}
            </output>
          </div>
        </>
      )}
    </div>
  );
}
