import { useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";
import css from "@/components/stories/scrutineer.module.css";
import { still, useFrame } from "./use-frame";

/*
 * scrutineer: an ai made of parts. a page comes out broken, so it runs the
 * page again with one part swapped, next to a run with nothing changed. the
 * part that fixes it gets rewritten, and the new version starts over.
 */

const PARTS = [
  { name: "Budget", what: "when to stop polishing" },
  { name: "Sampling", what: "how adventurous it gets" },
  { name: "Reading", what: "the notes it reads first" },
  { name: "Model", what: "the model itself" },
  { name: "Checking", what: "how it checks its own page" },
] as const;

// which part is broken each time round, and which one only looks like it
const WEAK = [2, 4, 1, 2, 4, 0];
const LUCKY = [1, 0, 3, 4, 1, 2];

const INK = "#141414";
const BLUE = "#1f4fff";
const RED = "#c8432b";

const pen = (seed: number, stroke = INK, strokeWidth = 1.7) => ({
  seed,
  roughness: 0.9,
  stroke,
  strokeWidth,
  fill: "#fff",
  fillStyle: "solid",
});
const slab = (seed: number, stroke: string, fill: string, w: number) =>
  gen.rectangle(0, 0, 154, 31, { ...pen(seed, stroke, w), fill });
const SLABS = PARTS.map((_, i) => ({
  plain: [slab(i + 1, INK, "#fff", 1.7)],
  swapped: [slab(i + 1, BLUE, "#fff", 2.4)],
  weak: [slab(i + 1, BLUE, BLUE, 2.4)],
}));
const HEAD = [
  gen.line(111, 22, 111, 10, pen(20)),
  gen.circle(111, 8, 6, pen(21)),
  gen.rectangle(78, 22, 66, 36, pen(22)),
];
const SHEET = [
  gen.rectangle(0, 0, 78, 94, pen(30)),
  gen.rectangle(11, 11, 56, 24, pen(31, "#a8a8a8", 1.2)),
  gen.line(11, 47, 66, 47, pen(32, "#a8a8a8", 1.2)),
  gen.line(11, 59, 58, 59, pen(33, "#a8a8a8", 1.2)),
  gen.line(11, 71, 63, 71, pen(34, "#a8a8a8", 1.2)),
];
const CROSS = [
  gen.line(20, 27, 58, 68, pen(40, RED, 4.5)),
  gen.line(58, 27, 20, 68, pen(41, RED, 4.5)),
];
const TICK = [
  gen.linearPath(
    [
      [17, 48],
      [33, 66],
      [62, 25],
    ],
    { ...pen(42, BLUE, 4.5), fill: undefined },
  ),
];
const AGAIN = "M321 287C312 316 126 318 111 258";

type Phase = "fail" | "swap" | "rewrite" | "again";

function Sheet({ y, ok, hide }: { y: number; ok: boolean; hide?: boolean }) {
  return (
    <g
      className={css.slide}
      style={{ transform: `translate(282px, ${y}px)`, opacity: hide ? 0 : 1 }}
    >
      <Paths shapes={SHEET} />
      <Paths shapes={ok ? TICK : CROSS} />
    </g>
  );
}

export function Loop({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const clock = useRef(0);
  const [phase, setPhase] = useState<Phase>("fail");
  const [on, setOn] = useState<number | null>(null);
  const [loop, setLoop] = useState(1);
  const [made, setMade] = useState<readonly number[]>([1, 1, 1, 1, 1]);
  const round = mini ? (loop - 1) % 2 : (loop - 1) % WEAK.length;
  const weak = WEAK[round];
  const lucky = !mini && on === LUCKY[round];

  const to = (p: Phase, part: number | null) => {
    clock.current = 0;
    setPhase(p);
    setOn(part);
  };
  const rewrite = () => {
    setMade((m) => m.map((v, i) => (i === weak ? v + 1 : v)));
    to("rewrite", weak);
  };
  const again = () => {
    setLoop((n) => n + 1);
    to("again", null);
  };

  useFrame(
    boxRef,
    (dt) => {
      if (mini && still()) {
        if (phase === "fail") to("swap", weak);
        return;
      }
      clock.current += dt;
      const t = clock.current;
      if (phase === "rewrite" && t > (still() ? 0 : 1)) again();
      else if (phase === "again" && t > (still() ? 0 : 0.8)) to("fail", null);
      else if (!mini) return;
      else if (phase === "fail" && t > 0.8) to("swap", weak === 2 ? 1 : 3);
      else if (phase === "swap" && on !== weak && t > 0.9) to("swap", weak);
      else if (phase === "swap" && on === weak && t > 1.2) rewrite();
    },
    !mini,
  );

  const pair = phase === "swap" || phase === "rewrite";
  const passes = pair && (on === weak || lucky);
  const found = pair && on === weak;
  const happy = found || phase === "again";
  const say =
    phase === "fail"
      ? "It broke"
      : phase === "again"
        ? "Go again"
        : phase === "rewrite"
          ? "Rewrite it"
          : found
            ? "Found it"
            : "swap a part";

  return (
    <div ref={boxRef}>
      <svg
        className="toy-svg"
        viewBox="0 0 400 320"
        role="img"
        aria-label={`An AI drawn as a robot made of five parts, on loop ${loop}. ${say}`}
      >
        <Paths shapes={HEAD} />
        <circle cx="99" cy="37" r="3" fill={INK} />
        <circle cx="123" cy="37" r="3" fill={INK} />
        <path
          d={happy ? "M100 46Q111 54 122 46" : "M101 50Q111 44 121 50"}
          fill="none"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {PARTS.map((p, i) => {
          const out = pair && on === i;
          const hot = out && found;
          return (
            <g key={p.name}>
              {out && phase === "swap" ? (
                <rect
                  x="34"
                  y={64 + i * 37}
                  width="154"
                  height="31"
                  fill="none"
                  stroke="#b5b5b5"
                  strokeDasharray="3 4"
                />
              ) : null}
              <g
                className={css.slide}
                style={{
                  transform: `translate(${out && phase === "swap" ? 52 : 34}px, ${64 + i * 37}px)`,
                }}
              >
                <Paths
                  shapes={SLABS[i][hot ? "weak" : out ? "swapped" : "plain"]}
                />
                <text
                  x="12"
                  y="20.5"
                  className="toy-tag"
                  style={{ fontSize: 14 }}
                  fill={hot ? "#fff" : INK}
                >
                  {p.name}
                </text>
                <text
                  x="143"
                  y="20.5"
                  textAnchor="end"
                  className="toy-tag"
                  style={{ fontSize: 12 }}
                  fill={hot ? "#fff" : made[i] > 1 ? BLUE : "#a8a8a8"}
                >
                  v{made[i]}
                </text>
              </g>
            </g>
          );
        })}

        <Sheet y={pair ? 170 : 92} ok={lucky && pair} hide={!pair} />
        <Sheet y={pair ? 24 : 92} ok={passes} hide={phase === "again"} />
        <g
          textAnchor="middle"
          className="toy-tag"
          fill="#767676"
          opacity={pair ? 1 : 0}
        >
          <text x="321" y="136" style={{ fontSize: 12 }}>
            Part swapped
          </text>
          <text x="321" y="282" style={{ fontSize: 12 }}>
            Nothing changed
          </text>
        </g>

        <g textAnchor="middle" className="toy-tag">
          <text x="214" y="18" style={{ fontSize: 13 }} fill={INK}>
            {say}
          </text>
          <text x="234" y="135" style={{ fontSize: 12 }} fill="#767676">
            Loop
          </text>
          <text x="234" y="168" style={{ fontSize: 34 }} fill={BLUE}>
            {loop}
          </text>
        </g>
        <g
          fill="none"
          stroke={phase === "again" ? BLUE : "#b5b5b5"}
          strokeWidth={phase === "again" ? 3 : 1.6}
          strokeLinecap="round"
        >
          <path
            className={phase === "again" ? css.run : undefined}
            d={AGAIN}
            strokeDasharray={phase === "again" ? "9 8" : undefined}
          />
          <path d="M103 268L111 257L121 266" />
        </g>
      </svg>
      {mini ? null : (
        <>
          <div className="toy-steps">
            {PARTS.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={pair && on === i}
                disabled={phase === "rewrite" || phase === "again"}
                onClick={() => to("swap", i)}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="toy-row">
            <output data-ok={phase === "swap" ? found : undefined}>
              {phase === "swap" && on !== null
                ? found
                  ? `Only the swapped one passed. it's ${PARTS[on].name}: ${PARTS[on].what}`
                  : lucky
                    ? "Both passed. that's luck, so no credit"
                    : `Still broken. not ${PARTS[on].name}`
                : phase === "fail"
                  ? "A page came out broken. swap one part."
                  : phase === "rewrite"
                    ? `Rewriting ${PARTS[weak].name}`
                    : "same loop, slightly better agent"}
            </output>
            {phase === "swap" && found ? (
              <button type="button" className="toy-do" onClick={rewrite}>
                Rewrite it
              </button>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}
