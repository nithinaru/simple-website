import { useEffect, useEffectEvent, useRef, useState } from "react";
import css from "@/components/stories/prelude.module.css";
import { useFrame } from "./use-frame";

/*
 * prelude: what a patient said, and where each bit landed in the chart. the
 * bit she wasn't sure of doesn't become a fact, it becomes a question.
 * priya is one of the demo's made-up patients. her words and her note are
 * both from the repo's demo data, with the agent's side taken out.
 */

const SAID = [
  { text: "Just my annual physical.", row: 0 },
  {
    text: "My seasonal allergies have been a bit worse this spring, some sneezing and itchy eyes. About three weeks.",
    row: 1,
  },
  {
    text: "Just over-the-counter Zyrtec when it gets bad, maybe twice a week.",
    row: 2,
  },
  { text: "My mom has type 2 diabetes.", row: 3 },
  {
    text: "I think my Tdap might be due soon, not sure exactly when I got my last one.",
    row: 4,
  },
] as const;

const CHART = [
  {
    name: "Here for",
    value: "Annual physical",
    why: "Short and clear, so it goes at the top.",
  },
  {
    name: "Symptoms",
    value: "Sneezing and itchy eyes for three weeks",
    why: "Two answers, put together into one line.",
  },
  {
    name: "Medication",
    value: "Cetirizine 10mg as needed, about twice a week",
    why: "She said Zyrtec. The chart uses the drug's real name, and the dose was already on her record.",
  },
  {
    name: "Family",
    value: "Mother with type 2 diabetes",
    why: "Flagged for the doctor to think about. It isn't a diagnosis of anything.",
  },
  {
    name: "Ask the doctor",
    value: "When was the last Tdap?",
    why: "She wasn't sure, so the chart doesn't pretend to be. It stays a question.",
  },
] as const;

export function Chart({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const said = useRef<(HTMLElement | null)[]>([]);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const clock = useRef(0);
  const [on, setOn] = useState(4);
  const [wire, setWire] = useState("");

  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const next = Math.floor(clock.current / 2.2) % 2 ? 2 : 4;
    if (next !== on) setOn(next);
  });

  // a pen line from the words to the row, wherever they've ended up
  const draw = useEffectEvent(() => {
    const box = boxRef.current?.getBoundingClientRect();
    const from = said.current[on];
    const to = rows.current[on]?.getBoundingClientRect();
    if (!box || !from || !to) return;
    const lines = [...from.getClientRects()];
    const a = lines.reduce((x, y) => (y.right > x.right ? y : x));
    const x1 = a.right - box.left + 5;
    const y1 = a.top + a.height / 2 - box.top;
    const x2 = to.left - box.left - 4;
    const y2 = to.top + to.height / 2 - box.top;
    const bend = (x2 - x1) * 0.55;
    setWire(
      `M${x1.toFixed(1)} ${y1.toFixed(1)}C${(x1 + bend).toFixed(1)} ${(y1 + 3).toFixed(1)} ${(x2 - bend).toFixed(1)} ${(y2 - 4).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    );
  });
  // biome-ignore lint/correctness/useExhaustiveDependencies: redraw when the pick changes
  useEffect(() => {
    const box = boxRef.current;
    if (mini || !box) return;
    draw();
    const sized = new ResizeObserver(() => draw());
    sized.observe(box);
    return () => sized.disconnect();
  }, [on, mini]);

  const show = mini ? [2, 4] : [0, 1, 2, 3, 4];
  const say = (i: number) =>
    `${i === show[0] ? "\u201c" : ""}${SAID[i].text}${i === 4 ? "\u201d" : ""}`;
  return (
    <div ref={boxRef} className={css.box} data-mini={mini ? "" : undefined}>
      <p className={css.said}>
        {show.map((i) => (
          <span key={SAID[i].text}>
            {mini ? (
              <span data-on={i === on ? "" : undefined}>{say(i)}</span>
            ) : (
              <button
                type="button"
                ref={(el) => {
                  said.current[i] = el;
                }}
                data-on={i === on ? "" : undefined}
                aria-pressed={i === on}
                onClick={() => setOn(i)}
                onFocus={() => setOn(i)}
                onPointerEnter={() => setOn(i)}
              >
                {say(i)}
              </button>
            )}
          </span>
        ))}
      </p>
      <dl className={css.sheet}>
        {show.map((i) => (
          <div
            key={CHART[i].name}
            ref={(el) => {
              rows.current[i] = el;
            }}
            data-on={i === on ? "" : undefined}
            data-ask={i === 4 ? "" : undefined}
            onPointerEnter={mini ? undefined : () => setOn(i)}
          >
            <dt>{CHART[i].name}</dt>
            <dd>{CHART[i].value}</dd>
          </div>
        ))}
      </dl>
      {mini ? null : (
        <>
          <p className={css.why} aria-live="polite">
            {CHART[on].why}
          </p>
          <svg className={css.wire} aria-hidden="true">
            <path
              key={on}
              d={wire}
              fill="none"
              stroke="#1f4fff"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}
    </div>
  );
}
