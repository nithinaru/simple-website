import { useRef, useState } from "react";
import { still, useFrame } from "./use-frame";

/*
 * five made-up stocks cut out of one truffle. it always looks for the calmest
 * split your rules allow. every way the rules can bind gets solved exactly
 * and the best one wins, which is fine for five names and hopeless for fifty.
 */

const NAMES = ["AAA", "BBB", "CCC", "DDD", "EEE"];
// how they move together over a year, from truffle's own fake price file
const MOVES = [
  [0.024918, 0.009112, 0.009384, 0.01211, 0.018752],
  [0.009112, 0.05312, 0.017482, 0.020479, 0.030292],
  [0.009384, 0.017482, 0.081132, 0.028213, 0.040843],
  [0.01211, 0.020479, 0.028213, 0.139228, 0.037707],
  [0.018752, 0.030292, 0.040843, 0.037707, 0.219012],
];
const TINY = 1e-7;

export type Rules = {
  /** the most any one name can have */
  cap: number;
  /** AAA and BBB together, 40% at most */
  pair?: boolean;
  /** three names at most */
  three?: boolean;
  /** EEE gets 20% at least */
  floor?: boolean;
};

/** plain gaussian elimination. null when there's no single answer */
const linear = (rows: number[][]) => {
  const n = rows.length;
  for (let c = 0; c < n; c++) {
    let best = c;
    for (let r = c + 1; r < n; r++)
      if (Math.abs(rows[r][c]) > Math.abs(rows[best][c])) best = r;
    if (Math.abs(rows[best][c]) < 1e-12) return null;
    [rows[c], rows[best]] = [rows[best], rows[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const k = rows[r][c] / rows[c][c];
      for (let j = c; j <= n; j++) rows[r][j] -= k * rows[c][j];
    }
  }
  return rows.map((row, i) => row[n] / row[i]);
};

const risk = (w: number[]) =>
  w.reduce(
    (a, x, i) => a + x * w.reduce((b, y, j) => b + y * MOVES[i][j], 0),
    0,
  );

/** the calmest split that keeps every rule, or null if there isn't one */
export function solve({ cap, pair, three, floor }: Rules) {
  const low = NAMES.map((_, i) => (floor && i === 4 ? 0.2 : 0));
  let best: { w: number[]; risk: number } | null = null;
  if (low.some((l) => l > cap + TINY)) return null;
  // each name is free, at its least, or at its most: 3^5 ways, twice
  for (let code = 0; code < 243; code++) {
    const at = NAMES.map((_, i) => Math.floor(code / 3 ** i) % 3);
    const free = NAMES.flatMap((_, i) => (at[i] === 0 ? [i] : []));
    const base = at.map((s, i) => (s === 0 ? 0 : s === 1 ? low[i] : cap));
    for (const tight of pair ? [false, true] : [false]) {
      const sums: [number[], number][] = [[[1, 1, 1, 1, 1], 1]];
      if (tight) sums.push([[1, 1, 0, 0, 0], 0.4]);
      const w = [...base];
      if (free.length) {
        const rows = [
          ...free.map((i) => [
            ...free.map((j) => MOVES[i][j]),
            ...sums.map(([g]) => g[i]),
            -base.reduce((a, b, j) => a + b * MOVES[i][j], 0),
          ]),
          ...sums.map(([g, total]) => [
            ...free.map((i) => g[i]),
            ...sums.map(() => 0),
            total - base.reduce((a, b, j) => a + b * g[j], 0),
          ]),
        ];
        const x = linear(rows);
        if (!x) continue;
        free.forEach((i, k) => {
          w[i] = x[k];
        });
      }
      const fits =
        Math.abs(w.reduce((a, b) => a + b, 0) - 1) < TINY &&
        w.every((x, i) => x > low[i] - TINY && x < cap + TINY) &&
        (!pair || w[0] + w[1] < 0.4 + TINY) &&
        (!three || w.filter((x) => x > TINY).length <= 3);
      const r = fits ? risk(w) : 0;
      if (fits && (!best || r < best.risk)) best = { w, risk: r };
    }
  }
  return best;
}

/** as much as the rules let you hand out, for when that isn't all of it */
const most = ({ cap, pair, three }: Rules) => {
  let best: number[] = [];
  let sum = -1;
  for (let mask = 0; mask < 32; mask++) {
    const w = NAMES.map((_, i) => (mask & (1 << i) ? cap : 0));
    if (three && w.filter(Boolean).length > 3) continue;
    if (pair) {
      w[0] = Math.min(w[0], 0.4);
      w[1] = Math.min(w[1], 0.4 - w[0]);
    }
    const total = w.reduce((a, b) => a + b, 0);
    if (total > sum + TINY) {
      sum = total;
      best = w;
    }
  }
  return best;
};

/** drop rules one at a time. if it's still broken without one, it's innocent */
const fight = (rules: Rules) => {
  let left = { ...rules };
  for (const off of [
    { pair: false },
    { three: false },
    { floor: false },
    { cap: 1 },
  ]) {
    const without = { ...left, ...off };
    if (!solve(without)) left = without;
  }
  return left;
};

const pct = (n: number) => `${Math.round(n * 100)}%`;

const INK = "#141414";
const BLUE = "#1f4fff";
const RED = "#c8432b";
// darker is jumpier
const TONE = ["#e6e6e6", "#c2c2c2", "#8f8f8f", "#5c5c5c", "#2b2b2b"];
const CX = 200;
const CY = 172;

const r1 = (n: number) => Math.round(n * 10) / 10;
/** nobody has ever dug up a round truffle */
const lump = (a: number) =>
  122 *
  (1 +
    0.026 * Math.sin(3 * a + 1) +
    0.016 * Math.sin(5 * a + 2.4) +
    0.011 * Math.sin(9 * a));
const spot = (a: number, k: number, push = 0, mid = a) =>
  `${r1(CX + Math.sin(a) * lump(a) * k + Math.sin(mid) * push)} ${r1(CY - Math.cos(a) * lump(a) * k - Math.cos(mid) * push)}`;

const wedge = (from: number, to: number) => {
  const mid = (from + to) / 2;
  const n = Math.max(3, Math.ceil((to - from) / 0.09));
  const rim = Array.from({ length: n + 1 }, (_, i) =>
    spot(from + ((to - from) * i) / n, 1, 4, mid),
  );
  return `M${spot(mid, 0, 4)}L${rim.join("L")}Z`;
};

// the pale veins you see when you slice one
const VEINS = Array.from({ length: 11 }, (_, i) => {
  const a = i * 2.4;
  const b = a + 1.1 + (i % 3) * 0.5;
  return `M${spot(a, 0.28 + (i % 4) * 0.17)}Q${spot((a + b) / 2, 0.2 + (i % 5) * 0.16)} ${spot(b, 0.4 + (i % 3) * 0.26)}`;
}).join("");

// what the little one does on its own
const SHOW: { rules: Rules; say: string }[] = [
  { rules: { cap: 1 }, say: "keep it calm" },
  { rules: { cap: 0.3 }, say: "nothing over 30%" },
  { rules: { cap: 0.4, three: true }, say: "only three names" },
  { rules: { cap: 0.25, three: true }, say: "and nothing over 25%" },
];

export function Split({ mini }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const clock = useRef(0);
  const [step, setStep] = useState(1);
  const [mine, setMine] = useState<Rules>({ cap: 0.35 });
  const rules = mini ? SHOW[step].rules : mine;
  const answer = solve(rules);
  const goal = answer?.w ?? most(rules);
  const [shown, setShown] = useState(goal);

  useFrame(
    ref,
    (dt) => {
      if (mini) {
        clock.current += dt;
        const next = Math.floor(clock.current / 1.7 + 1) % SHOW.length;
        if (next !== step) setStep(next);
      }
      if (shown.every((x, i) => Math.abs(x - goal[i]) < 0.0004)) {
        if (shown !== goal) setShown(goal);
        return;
      }
      const k = still() ? 1 : 1 - Math.exp(-dt * 11);
      setShown(shown.map((x, i) => x + (goal[i] - x) * k));
    },
    !mini,
  );

  const clash = answer ? null : fight(rules);
  let fix = 0;
  if (clash)
    for (let c = Math.ceil(rules.cap * 100); c <= 100 && !fix; c++)
      if (solve({ ...rules, cap: c / 100 })) fix = c / 100;

  let turn = 0;
  const cuts = shown.map((w, i) => {
    const from = turn;
    turn += w * Math.PI * 2;
    return { i, w, from, to: Math.min(turn, Math.PI * 2 - 0.0001) };
  });
  const gap = 1 - shown.reduce((a, b) => a + b, 0);
  const full = goal.reduce((a, b) => a + b, 0);
  const middle = (turn + Math.PI * 2) / 2;
  const words = [
    "100% invested",
    clash && clash.cap < 1 ? `nothing over ${pct(rules.cap)}` : "",
    clash?.pair ? "AAA and BBB under 40%" : "",
    clash?.three ? "three names" : "",
    clash?.floor ? "20% in EEE" : "",
  ].filter(Boolean);

  const flip = (key: "pair" | "three" | "floor") =>
    setMine({ ...mine, [key]: !mine[key] });

  return (
    <div ref={ref}>
      <svg
        className="toy-svg"
        viewBox="0 0 400 320"
        role="img"
        aria-label={
          answer
            ? `A truffle cut into ${goal.map((w, i) => `${NAMES[i]} ${pct(w)}`).join(", ")}`
            : `The rules only allow ${pct(full)} of the truffle to be handed out`
        }
      >
        <title>Truffle</title>
        {mini ? (
          <text
            x="200"
            y="22"
            textAnchor="middle"
            className="toy-tag"
            style={{ fontSize: 17 }}
            fill={answer ? INK : RED}
          >
            {SHOW[step].say}
          </text>
        ) : null}
        {gap > 0.004 ? (
          <path
            d={wedge(turn, Math.PI * 2)}
            fill="none"
            stroke={RED}
            strokeWidth="1.6"
            strokeDasharray="5 5"
          />
        ) : null}
        {cuts.map(({ i, w, from, to }) =>
          w > 0.002 ? (
            <path
              key={NAMES[i]}
              d={wedge(from, to)}
              fill={TONE[i]}
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          ) : null,
        )}
        <path
          d={VEINS}
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.4"
        />
        {cuts.map(({ i, w, from, to }) => {
          if (w < (mini ? 0.07 : 0.012)) return null;
          const a = (from + to) / 2;
          const inside = w > 0.07;
          const [x, y] = spot(a, inside ? 0.66 : 1.2).split(" ");
          return (
            <text
              key={NAMES[i]}
              x={x}
              y={y}
              textAnchor="middle"
              className="toy-tag"
              style={{ fontSize: 13 }}
              fill={inside && i > 1 ? "#fff" : INK}
            >
              {NAMES[i]}
              <tspan x={x} dy="15">
                {pct(w)}
              </tspan>
            </text>
          );
        })}
        {/* a blue rim means a rule is what's stopping that slice */}
        {answer
          ? cuts.map(({ i, w, from, to }) =>
              w > 0.01 &&
              rules.cap < 1 &&
              Math.abs(goal[i] - rules.cap) < 1e-6 ? (
                <path
                  key={NAMES[i]}
                  d={wedge(from, to)
                    .replace(/^M[^L]+L/, "M")
                    .replace("Z", "")}
                  fill="none"
                  stroke={BLUE}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              ) : null,
            )
          : null}
        {gap > 0.08 && !answer ? (
          <text
            x={spot(middle, 0.68).split(" ")[0]}
            y={spot(middle, 0.68).split(" ")[1]}
            textAnchor="middle"
            className="toy-tag"
            style={{ fontSize: 14 }}
            fill={RED}
          >
            {pct(1 - full)}
            <tspan x={spot(middle, 0.68).split(" ")[0]} dy="15">
              {full < 0.8 ? "left over" : "left"}
            </tspan>
          </text>
        ) : null}
      </svg>
      {mini ? null : (
        <>
          <label className="toy-range">
            <span style={{ minWidth: "11.5em" }}>
              {mine.cap >= 1
                ? "no limit on any"
                : `nothing over ${pct(mine.cap)}`}
            </span>
            <input
              type="range"
              min="10"
              max="60"
              value={Math.min(60, Math.round(mine.cap * 100))}
              aria-label="The most any one name can have"
              aria-valuetext={mine.cap >= 1 ? "no limit" : pct(mine.cap)}
              onChange={(e) => {
                const n = Number(e.target.value);
                setMine({ ...mine, cap: n >= 60 ? 1 : n / 100 });
              }}
            />
          </label>
          <div className="toy-steps">
            <button
              type="button"
              aria-pressed={!!mine.three}
              onClick={() => flip("three")}
            >
              only three names
            </button>
            <button
              type="button"
              aria-pressed={!!mine.pair}
              onClick={() => flip("pair")}
            >
              AAA + BBB under 40%
            </button>
            <button
              type="button"
              aria-pressed={!!mine.floor}
              onClick={() => flip("floor")}
            >
              at least 20% in EEE
            </button>
          </div>
          <div className="toy-row" style={{ minHeight: "3.4em" }}>
            <output data-ok={answer ? undefined : false}>
              {answer
                ? `calmest split that fits. it swings about ${(Math.sqrt(answer.risk) * 100).toFixed(1)}% a year.`
                : `these can't all be true: ${words.join(" + ")}.`}
            </output>
            {fix ? (
              <button
                type="button"
                className="toy-do"
                onClick={() => setMine({ ...mine, cap: fix })}
              >
                raise {pct(mine.cap)} to {pct(fix)}
              </button>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}
