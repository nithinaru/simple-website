import { useState } from "react";
import { Lines } from "@/components/notebook";
import { Board, type Look } from "@/components/toys/picker";

const LOOKS: [Look, string, string][] = [
  [
    "glow",
    "23:08",
    "A round glow, plus fading copies of it wherever the dot has just been.",
  ],
  ["swell", "23:10", "Move faster and the whole thing grows, up to 70% wider."],
  [
    "stretch",
    "23:17",
    "An oval that stretches along the drag. This is also where the grey, yellow, orange and purple came in.",
  ],
  ["tail", "23:19", "Short in front, long behind. Now it follows the dot."],
  [
    "stream",
    "10:50",
    "The one that shipped. It moves by parts of a character, so nothing jumps.",
  ],
];

/** the same grid, with every ember it's had */
export function Embers() {
  const [at, setAt] = useState(1);
  const [look, , text] = LOOKS[at];
  return (
    <figure className="wide">
      <Board look={look} />
      <div className="toy-steps">
        {LOOKS.map(([id, when], i) => (
          <button
            key={id}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
          >
            {when}
          </button>
        ))}
      </div>
      <figcaption style={{ minHeight: "3em" }}>{text}</figcaption>
    </figure>
  );
}

// one quick 40 character drag over a quarter of a second, then nothing
const chase = () => {
  let dot = 0;
  let tail = 0;
  const dots: [number, number][] = [[0, 0]];
  const tails: [number, number][] = [[0, 0]];
  for (let i = 1; i <= 60; i++) {
    const hand = 40 * Math.min(1, i / 16);
    dot += (hand - dot) * 0.35;
    tail += (dot - tail) * 0.075;
    // it's on a leash, 2.2 times the ember's own size
    tail = Math.max(tail, dot - 5.4 * 2.2);
    dots.push([i * 16, Math.round(dot * 10) / 10]);
    tails.push([i * 16, Math.round(tail * 10) / 10]);
  }
  return { dots, tails };
};
const { dots, tails } = chase();

export function Chase() {
  return (
    <Lines
      x="Milliseconds"
      y="How far it’s got, in characters"
      from={0}
      series={[
        { name: "Dot", points: dots },
        { name: "Tail", points: tails, tone: "quiet" },
      ]}
    >
      A quick flick across 40 characters. The gap between the two lines is how
      long the ember is.
    </Lines>
  );
}

const A = { x: 60, y: 150 };
const B = { x: 540, y: 52 };
/** the launch video's own sums: an arc, a bit too far, back, and a tremor */
const hand = () => {
  const pts: string[] = [];
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const put = (x: number, y: number, i: number) => {
    const t = i / 60;
    const sx = 0.7 * Math.sin(t * 7.3) + 0.4 * Math.sin(t * 13.1 + 1.7);
    const sy = 0.6 * Math.sin(t * 6.1 + 0.9) + 0.35 * Math.sin(t * 11.7 + 2.3);
    pts.push(`${(x + sx).toFixed(1)},${(y + sy).toFixed(1)}`);
  };
  for (let k = 0; k <= 55; k++) {
    const u = k / 55;
    const e = u * u * u * (10 - 15 * u + 6 * u * u);
    const bend = 0.14 * Math.sin(Math.PI * e);
    put(A.x + dx * 1.035 * e - dy * bend, A.y + dy * 1.035 * e + dx * bend, k);
  }
  for (let k = 1; k <= 9; k++) {
    const e = (k / 9) ** 2 * (3 - (2 * k) / 9);
    put(B.x + dx * 0.035 * (1 - e), B.y + dy * 0.035 * (1 - e), 55 + k);
  }
  return pts;
};
const HAND = hand();

export function Hand() {
  return (
    <figure>
      <svg
        className="toy-svg"
        viewBox="0 0 600 230"
        role="img"
        aria-label="A straight dashed line between two dots, and the curved path the fake hand takes, with a mark for every frame"
      >
        <line
          x1={A.x}
          y1={A.y}
          x2={B.x}
          y2={B.y}
          stroke="#a8a8a8"
          strokeDasharray="4 5"
        />
        <polyline
          points={HAND.join(" ")}
          fill="none"
          stroke="#1f4fff"
          strokeWidth="1.5"
        />
        {HAND.map((p) => (
          <circle
            key={p}
            cx={p.split(",")[0]}
            cy={p.split(",")[1]}
            r="2.2"
            fill="#1f4fff"
          />
        ))}
        <circle cx={A.x} cy={A.y} r="6" fill="#141414" />
        <circle cx={B.x} cy={B.y} r="6" fill="#141414" />
        <text x={A.x} y={A.y - 14} textAnchor="middle" className="toy-tag">
          Opus 5.5
        </text>
        <text x={B.x} y={B.y - 18} textAnchor="middle" className="toy-tag">
          Fable 5.2
        </text>
      </svg>
      <figcaption>
        One blue mark per frame. Slow, fast, slow, a little too far, then back.
      </figcaption>
    </figure>
  );
}
