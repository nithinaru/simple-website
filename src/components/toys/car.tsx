import { useRef, useState } from "react";
import type { Drawable } from "roughjs/bin/core";
import { gen, Paths } from "@/components/sketch";
import { useFrame } from "./use-frame";

/*
 * scrutineer: the car is the ai, and one part of it made a mistake. swap the
 * parts one at a time until the mistake goes away, which is exactly how the
 * real one finds what to blame.
 */

const pen = (seed: number, on = false) => ({
  seed,
  roughness: 1,
  stroke: on ? "#1f4fff" : "#141414",
  strokeWidth: on ? 2.4 : 1.7,
  fill: "#fff",
  fillStyle: "solid",
});

type Part = {
  id: string;
  car: string;
  what: string;
  /** where its name goes, and where the line from it lands */
  tag: [number, number];
  to: [number, number];
  art: (on: boolean) => Drawable[];
};

const PARTS: readonly Part[] = [
  {
    id: "retrieval",
    car: "wings",
    what: "what it reads before it starts",
    tag: [58, 34],
    to: [62, 74],
    art: (on) => [
      gen.linearPath(
        [
          [34, 78],
          [92, 78],
          [92, 92],
          [34, 92],
          [34, 78],
        ],
        pen(1, on),
      ),
      gen.line(78, 92, 88, 134, pen(2, on)),
      gen.linearPath(
        [
          [392, 172],
          [462, 172],
          [462, 162],
          [452, 162],
          [440, 168],
          [392, 172],
        ],
        pen(3, on),
      ),
    ],
  },
  {
    id: "model",
    car: "power unit",
    what: "the model itself",
    tag: [170, 34],
    to: [150, 104],
    art: (on) => [
      gen.linearPath(
        [
          [84, 140],
          [96, 122],
          [150, 100],
          [196, 92],
          [204, 140],
          [84, 140],
        ],
        pen(4, on),
      ),
    ],
  },
  {
    id: "budget",
    car: "strategist",
    what: "when to stop polishing",
    tag: [290, 34],
    to: [237, 96],
    art: (on) => [gen.circle(236, 106, 30, pen(5, on))],
  },
  {
    id: "sampling",
    car: "tyres",
    what: "how adventurous it gets",
    tag: [378, 216],
    to: [352, 186],
    art: (on) => [
      gen.circle(130, 160, 66, pen(6, on)),
      gen.circle(130, 160, 24, pen(7, on)),
      gen.circle(346, 160, 62, pen(8, on)),
      gen.circle(346, 160, 22, pen(9, on)),
    ],
  },
  {
    id: "verification",
    car: "floor",
    what: "how it checks its own page",
    tag: [234, 216],
    to: [238, 180],
    art: (on) => [
      gen.linearPath(
        [
          [166, 172],
          [310, 172],
          [306, 181],
          [170, 181],
          [166, 172],
        ],
        pen(10, on),
      ),
    ],
  },
];
const BODY = [
  gen.linearPath(
    [
      [200, 140],
      [206, 112],
      [262, 114],
      [330, 134],
      [420, 156],
      [424, 168],
      [170, 170],
      [172, 140],
      [200, 140],
    ],
    pen(20),
  ),
];
// drawn back to front
const ORDER = [0, 1, 2, 4, 3];

export function Car({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);
  const [guilty, setGuilty] = useState(3);
  const [tried, setTried] = useState<readonly number[]>([]);
  const clock = useRef(0);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const to = Math.floor(clock.current / 0.9) % (PARTS.length + 1);
    const next = to < PARTS.length ? to : null;
    if (next !== on) setOn(next);
  });
  const found = !mini && on === guilty;

  return (
    <div ref={boxRef}>
      <svg
        className="toy-svg"
        viewBox="20 14 456 216"
        role="img"
        aria-label="A racing car drawn from the side, in five parts"
      >
        <Paths shapes={BODY} />
        {ORDER.map((i) => (
          <g key={PARTS[i].id}>
            <Paths shapes={PARTS[i].art(on === i)} />
          </g>
        ))}
        {PARTS.map((p, i) => (
          <g key={p.id}>
            <path
              d={`M${p.tag[0]} ${p.tag[1] > 120 ? p.tag[1] - 13 : p.tag[1] + 6}L${p.to[0]} ${p.to[1]}`}
              stroke={on === i ? "#1f4fff" : "#b5b5b5"}
              strokeWidth="1"
            />
            <text
              x={p.tag[0]}
              y={p.tag[1]}
              textAnchor="middle"
              className="toy-tag"
              fontSize="11"
              fill={on === i ? "#1f4fff" : "#767676"}
              style={{ fontSize: 11 }}
            >
              {mini ? p.car : p.id}
            </text>
          </g>
        ))}
      </svg>
      {mini ? null : (
        <>
          <div className="toy-steps">
            {PARTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={on === i}
                onClick={() => {
                  setOn(i);
                  setTried((t) => (t.includes(i) ? t : [...t, i]));
                }}
              >
                {p.car}
              </button>
            ))}
          </div>
          <div className="toy-row">
            <output data-ok={on === null ? undefined : found}>
              {on === null
                ? "a page came out broken. swap one part."
                : found
                  ? `fixed. it was ${PARTS[on].id}: ${PARTS[on].what}`
                  : `still broken. not ${PARTS[on].id}`}
            </output>
            {found ? (
              <button
                type="button"
                className="toy-do"
                onClick={() => {
                  setGuilty((guilty + 2 + (tried.length % 2)) % PARTS.length);
                  setTried([]);
                  setOn(null);
                }}
              >
                break it again
              </button>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}
