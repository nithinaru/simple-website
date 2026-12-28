import { useRef, useState } from "react";
import molecules from "@/utils/molecules.json";
import css from "./openers.module.css";
import { still, useFrame } from "./use-frame";

/*
 * prompt2pump: a run on the left, a real molecule on the right, and under them
 * what each one did to the same sixteen genes. blue means the molecule pushed
 * the same way. all of it is from the project's own saved tables.
 */

// the sixteen the exercise target moves hardest, with their log fold change
const GENES: readonly (readonly [string, number])[] = [
  ["PRKAG2", 0.88],
  ["BDH1", 0.81],
  ["FUT1", 0.56],
  ["BHLHE40", -0.53],
  ["HOOK2", 0.51],
  ["FHL2", -0.48],
  ["PAK6", 0.48],
  ["CDCA4", -0.47],
  ["MTHFD2", -0.45],
  ["CYCS", 0.43],
  ["SLC25A4", 0.43],
  ["LBR", -0.4],
  ["EBP", 0.4],
  ["PLP2", -0.39],
  ["INPP4B", 0.38],
  ["IGF1R", -0.35],
];

type Drug = {
  name: string;
  what: string;
  cell: string;
  /** agreement across all 103 genes of the target, and the match score */
  all: number;
  score: number;
  moves: readonly number[];
};

const DRUGS: readonly Drug[] = [
  {
    name: "scriptaid",
    what: "an HDAC inhibitor, used in the lab",
    cell: "stem cells",
    all: 71,
    score: 0.238,
    moves: [
      0.61, -0.4, -0.63, -0.36, 1.62, -0.83, -0.05, 0.74, -0.82, 0.72, 3.38,
      -0.73, -0.3, -0.23, 1.36, 0.78,
    ],
  },
  {
    name: "SB-939",
    what: "another HDAC inhibitor",
    cell: "stem cells",
    all: 71,
    score: 0.286,
    moves: [
      0.71, -0.7, -0.18, 0.26, 1.53, -0.55, 0.46, -0.49, 0.05, 1.04, 4.1, -0.99,
      -1.66, 0.47, 0.37, 2.71,
    ],
  },
  {
    name: "daunorubicin",
    what: "a chemotherapy drug that damages DNA",
    cell: "breast cancer cells",
    all: 70,
    score: 0.284,
    moves: [
      -0.14, 0.36, 1.28, -0.9, 0.1, -1.51, -0.09, -3.71, -0.22, 0.52, 0.45,
      -0.42, -0.07, 1.16, -1.45, -2.63,
    ],
  },
  {
    name: "dinaciclib",
    what: "a drug that stops cells dividing",
    cell: "neurons",
    all: 49,
    score: 0.071,
    moves: [
      -0.47, -0.13, 1.54, -0.27, 0.69, -0.97, -0.12, 0.1, -1.98, 1.47, -1.66,
      0.41, -1.08, 1.16, -0.13, -1.71,
    ],
  },
  {
    name: "AT-7519",
    what: "the same idea as dinaciclib",
    cell: "cervical cancer cells",
    all: 43,
    score: -0.009,
    moves: [
      -0.09, -0.1, 2.27, 0.66, 0.91, -1.56, -0.08, -0.99, -0.92, 0.2, -0.92,
      -0.82, -1.67, -0.04, 0.66, -1.06,
    ],
  },
];

const BLUE = "#1f4fff";
const X = (i: number) => 22 + i * 40;
const MID = 74;
// both rows on their own scale, squashed so the small moves still show
const tall = (v: number, most: number) =>
  Math.sign(v) * Math.sqrt(Math.abs(v) / most) * 62;

/** a stick runner. p is where they are in the stride */
function Runner({ p }: { p: number }) {
  const from = (x: number, y: number, a: number, len: number) => ({
    x: x + Math.sin(a) * len,
    y: y + Math.cos(a) * len,
  });
  const leg = (q: number) => {
    const thigh = 0.2 + 0.8 * Math.sin(q);
    const knee = from(0, 0, thigh, 25);
    const bend = 0.2 + 1.35 * Math.max(0, Math.cos(q));
    const foot = from(knee.x, knee.y, thigh - bend, 26);
    return `M0 0L${knee.x.toFixed(1)} ${knee.y.toFixed(1)}L${foot.x.toFixed(1)} ${foot.y.toFixed(1)}l6 1`;
  };
  const arm = (q: number) => {
    const upper = -0.75 * Math.sin(q);
    const elbow = from(8, -34, upper, 17);
    const hand = from(elbow.x, elbow.y, upper + 1.6, 15);
    return `M8 -34L${elbow.x.toFixed(1)} ${elbow.y.toFixed(1)}L${hand.x.toFixed(1)} ${hand.y.toFixed(1)}`;
  };
  return (
    <g transform={`translate(0 ${(8 - Math.abs(Math.cos(p)) * 5).toFixed(1)})`}>
      <path d={leg(p + Math.PI) + arm(p)} opacity="0.4" />
      <path d={`M0 0L9 -38${leg(p)}${arm(p + Math.PI)}`} />
      <circle cx="13" cy="-52" r="9.5" />
    </g>
  );
}

const SLOW = 0.9;

export function Signature({ mini }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [p, setP] = useState(SLOW);
  const clock = useRef(0);

  useFrame(ref, (dt) => {
    if (!dt || still()) return;
    setP((v) => (v + dt * 9) % (Math.PI * 2));
    if (!mini) return;
    clock.current += dt;
    const to = Math.floor(clock.current / 2.2) % DRUGS.length;
    if (to !== at) setAt(to);
  });

  const drug = DRUGS[at];
  const shape = molecules[drug.name as keyof typeof molecules];
  const same = drug.moves.filter((m, i) => m * GENES[i][1] > 0).length;
  const most = Math.max(...drug.moves.map(Math.abs));

  return (
    <div ref={ref} data-shrink={mini ? "" : undefined}>
      <div className={css.versus}>
        <figure>
          <svg viewBox="-110 -66 220 132" aria-hidden="true">
            <g
              fill="none"
              stroke="#141414"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <Runner p={p} />
            </g>
          </svg>
          <figcaption>Exercise</figcaption>
        </figure>
        <figure>
          <svg viewBox="-110 -66 220 132" aria-hidden="true">
            <path
              d={shape.bonds}
              fill="none"
              stroke={BLUE}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {shape.atoms.map(([el, x, y]) => (
              <text
                key={`${x} ${y}`}
                x={x}
                y={Number(y) + 4}
                textAnchor="middle"
                className={css.atom}
              >
                {el}
              </text>
            ))}
          </svg>
          <figcaption>
            {drug.name[0].toUpperCase() + drug.name.slice(1)}
          </figcaption>
        </figure>
      </div>
      <svg
        className="toy-svg"
        viewBox={mini ? "0 0 640 150" : "0 0 640 214"}
        role="img"
        aria-label={`Sixteen genes, how far exercise moved each one and how far ${drug.name} did: ${same} of 16 went the same way`}
      >
        <line x1="0" x2="640" y1={MID} y2={MID} stroke="#cfcfcf" />
        {GENES.map(([gene, lfc], i) => {
          const run = tall(lfc, 0.88);
          const pill = tall(drug.moves[i], most);
          return (
            <g key={gene} strokeWidth="11">
              <line
                x1={X(i) - 7}
                x2={X(i) - 7}
                y1={MID}
                y2={MID - run}
                stroke="#141414"
              />
              <line
                className={css.bar}
                x1={X(i) + 6}
                x2={X(i) + 6}
                y1={MID}
                y2={MID - pill}
                stroke={drug.moves[i] * lfc > 0 ? BLUE : "#c4c4c4"}
              />
              {mini ? null : (
                <text
                  x={X(i) + 4}
                  y="212"
                  transform={`rotate(-90 ${X(i) + 4} 212)`}
                  className="tick-label"
                  style={{ fontSize: 12 }}
                >
                  {gene}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {mini ? null : (
        <>
          <div className="toy-steps">
            {DRUGS.map((d, i) => (
              <button
                key={d.name}
                type="button"
                aria-pressed={at === i}
                onClick={() => setAt(i)}
              >
                {d.name[0].toUpperCase() + d.name.slice(1)}
              </button>
            ))}
          </div>
          <p className={`toy-say ${css.hold}`}>
            <b>{drug.all}% the same way</b> across the 103 genes we checked, and{" "}
            {same} of these 16.{" "}
            {drug.name[0].toUpperCase() + drug.name.slice(1)} is {drug.what}.
            Measured in {drug.cell}, 24 hours at 10 &micro;M.
          </p>
        </>
      )}
    </div>
  );
}
