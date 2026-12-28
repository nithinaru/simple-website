import { useRef, useState } from "react";
import { still, useFrame } from "./use-frame";

/*
 * prompt2pump: the whole idea in two rows. the top row is what 24 hours after
 * exercise does to sixteen real genes in muscle. the bottom row is what one
 * real molecule measurably did to the same genes in cells. blue means it
 * pushed the same way. all of it is from the project's own saved tables.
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
const STEP = 40;
const X = (i: number) => 20 + i * STEP;

const arrow = (x: number, y: number, up: boolean, ink: string, w = 2.4) => (
  <path
    d={
      up
        ? `M${x} ${y + 15}V${y - 15}M${x - 7} ${y - 7}L${x} ${y - 15}L${x + 7} ${y - 7}`
        : `M${x} ${y - 15}V${y + 15}M${x - 7} ${y + 7}L${x} ${y + 15}L${x + 7} ${y + 7}`
    }
    fill="none"
    stroke={ink}
    strokeWidth={w}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

export function Signature({ mini }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const clock = useRef(0);

  useFrame(ref, (dt) => {
    if (!mini || !dt || still()) return;
    clock.current += dt;
    const to = Math.floor(clock.current / 2.2) % DRUGS.length;
    if (to !== at) setAt(to);
  });

  const drug = DRUGS[at];
  const same = drug.moves.filter((m, i) => m * GENES[i][1] > 0).length;

  return (
    <div ref={ref}>
      <svg
        className="toy-svg"
        viewBox={mini ? "0 0 640 190" : "0 0 640 234"}
        role="img"
        aria-label={`Sixteen genes exercise moves, and how ${drug.name} moved the same genes: ${same} of 16 the same way`}
      >
        <g className="toy-tag" style={{ fontSize: mini ? 24 : 14 }}>
          <text x="0" y={mini ? 20 : 14}>
            {mini ? "exercise" : "exercise moves these sixteen genes"}
          </text>
          <text x="0" y={mini ? 124 : 228}>
            {mini ? drug.name : `${drug.name} moved them`}
          </text>
        </g>
        {GENES.map(([gene, lfc], i) => {
          const agrees = drug.moves[i] * lfc > 0;
          return (
            <g key={gene}>
              {arrow(X(i), mini ? 54 : 44, lfc > 0, "#141414")}
              {mini ? null : (
                <text
                  x={X(i)}
                  y="152"
                  textAnchor="start"
                  transform={`rotate(-90 ${X(i)} 152)`}
                  className="tick-label"
                  style={{ fontSize: 10 }}
                >
                  {gene}
                </text>
              )}
              {arrow(
                X(i),
                mini ? 158 : 192,
                drug.moves[i] > 0,
                agrees ? BLUE : "#bdbdbd",
                agrees ? 2.8 : 2,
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
                {d.name}
              </button>
            ))}
          </div>
          <p className="toy-say">
            {same} of 16 pushed the same way, and {drug.all}% of all 103 genes
            in the target. {drug.name} is {drug.what}. Measured in {drug.cell}{" "}
            at 10 &micro;M, 24 hours.
          </p>
        </>
      )}
    </div>
  );
}
