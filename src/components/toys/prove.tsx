import { useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";
import css from "@/components/stories/popper.module.css";
import { useFrame } from "./use-frame";

/*
 * popper: one test, run on the code before and after a change. only one of
 * the four results is worth anything, and it isn't two ticks.
 */

const pen = (seed: number, strokeWidth = 5) => ({
  seed,
  strokeWidth,
  roughness: 1.3,
  stroke: "#141414",
  disableMultiStroke: true,
});
const TICK = [
  gen.linearPath(
    [
      [20, 54],
      [42, 76],
      [82, 24],
    ],
    pen(4),
  ),
];
const CROSS = [
  gen.line(24, 24, 78, 76, pen(8)),
  gen.line(77, 22, 23, 78, pen(9)),
];
const ARROW = [
  gen.line(2, 12, 36, 12, pen(3, 1.5)),
  gen.linearPath(
    [
      [28, 5],
      [37, 12],
      [28, 19],
    ],
    pen(5, 1.5),
  ),
];

// [old, new], same order as the table. the app calls both bottom ones broken
const ROWS = [
  {
    was: false,
    now: true,
    tone: "proof",
    say: "That proves it.",
    why: "The bug was there. Now it isn't.",
    row: "the fix works",
  },
  {
    was: true,
    now: true,
    tone: "none",
    say: "That proves nothing.",
    why: "It already worked before anyone touched it.",
    row: "never touched the bug",
  },
  {
    was: false,
    now: false,
    tone: "false",
    say: "The claim's false.",
    why: "It was broken before. It still is.",
    row: "still broken",
  },
  {
    was: true,
    now: false,
    tone: "false",
    say: "The claim's false, and it's worse.",
    why: "This bit used to work.",
    row: "newly broken",
  },
] as const;

const REAL = [
  { name: "an empty cart", was: true, now: true },
  { name: "no cart at all", was: false, now: false },
  { name: "a cart with things in", was: true, now: true },
] as const;

const Mark = ({ ok }: { ok: boolean }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <Paths shapes={ok ? TICK : CROSS} />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 40 24" aria-hidden="true">
    <Paths shapes={ARROW} />
  </svg>
);

export function Prove({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const clock = useRef(0);
  const [[was, now], setPair] = useState<readonly [boolean, boolean]>(
    mini ? [false, true] : [true, true],
  );
  const [real, setReal] = useState<string | null>(mini ? null : REAL[0].name);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const next = ROWS[Math.floor(clock.current / 1.8) % 3];
    if (next.was !== was || next.now !== now) setPair([next.was, next.now]);
  });

  const at = ROWS.find((r) => r.was === was && r.now === now) ?? ROWS[0];
  const verdict = (
    <p
      className={css.verdict}
      data-tone={at.tone}
      aria-live={mini ? undefined : "polite"}
    >
      <b>{at.say}</b>
      <span>{at.why}</span>
    </p>
  );

  if (mini)
    return (
      <div ref={boxRef}>
        <div className={css.pair}>
          <span className={css.side}>
            <small>old code</small>
            <Mark ok={was} />
          </span>
          <Arrow />
          <span className={css.side}>
            <small>new code</small>
            <Mark ok={now} />
          </span>
        </div>
        {verdict}
      </div>
    );

  const flip = (a: boolean, b: boolean) => {
    setReal(null);
    setPair([a, b]);
  };
  return (
    <div ref={boxRef}>
      <p className={css.claim}>
        <small>the claim</small>
        &ldquo;An empty cart now totals zero. It doesn&rsquo;t crash.&rdquo;
      </p>
      <div className={css.pair}>
        <button
          type="button"
          className={css.side}
          onClick={() => flip(!was, now)}
        >
          <small>test on old code</small>
          <Mark ok={was} />
          <b>{was ? "passes" : "fails"}</b>
        </button>
        <Arrow />
        <button
          type="button"
          className={css.side}
          onClick={() => flip(was, !now)}
        >
          <small>test on new code</small>
          <Mark ok={now} />
          <b>{now ? "passes" : "fails"}</b>
        </button>
      </div>
      {verdict}
      <ul className={css.grid}>
        {ROWS.map((r) => (
          <li key={r.row} data-on={r === at ? "" : undefined}>
            <span>{r.was ? "passes" : "fails"}</span>
            <span>{r.now ? "passes" : "fails"}</span>
            <span>{r.row}</span>
          </li>
        ))}
      </ul>
      <div className="toy-steps">
        <span>Really run it on</span>
        {REAL.map((r) => (
          <button
            key={r.name}
            type="button"
            aria-pressed={real === r.name}
            onClick={() => {
              setReal(r.name);
              setPair([r.was, r.now]);
            }}
          >
            {r.name}
          </button>
        ))}
      </div>
    </div>
  );
}
