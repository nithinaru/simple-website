import { useRef, useState } from "react";
import css from "./openers.module.css";
import { still, useFrame } from "./use-frame";

/*
 * popper: two of its practice pull requests, really run, in your browser. each
 * test goes through the code before the change and the code after it.
 */

type Item = { price: number; qty: number };
// typed the way the callers get it wrong
const total = (items: readonly Item[]) =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0);

type Test = {
  name: string;
  want: string;
  old: () => unknown;
  now: () => unknown;
};
type Pull = {
  tab: string;
  claim: string;
  diff: readonly string[];
  tests: readonly Test[];
};

const NONE = null as unknown as readonly Item[];
const TWO: readonly Item[] = [{ price: 4, qty: 2 }];
const cart = (name: string, items: readonly Item[], want: string): Test => ({
  name,
  want,
  old: () => total(items),
  now: () => (items.length === 0 ? 0 : total(items)),
});
const ABCD = ["a", "b", "c", "d"];
const page = (name: string, n: number, size: number, want: string): Test => ({
  name,
  want,
  old: () => ABCD.slice(n * size, n * size + size - 1).join(" "),
  now: () =>
    size <= 0
      ? ""
      : ABCD.slice(Math.max(0, n) * size, Math.max(0, n) * size + size).join(
          " ",
        ),
});

const PULLS: readonly Pull[] = [
  {
    tab: "The cart fix",
    claim: "Fix: prevent checkout crash on empty cart",
    diff: [
      "  function cartTotal(items) {",
      "+   if (items.length === 0) return 0;",
      "    return items.reduce(…, 0);",
      "  }",
    ],
    tests: [
      cart("An empty cart", [], "0"),
      cart("Two $4 coffees", TWO, "8"),
      cart("No cart yet", NONE, "0"),
    ],
  },
  {
    tab: "The page fix",
    claim: "Fix: last item on each page goes missing",
    diff: [
      "  function paginate(items, page, size) {",
      "-   return items.slice(start, start + size - 1);",
      "+   return items.slice(start, start + size);",
      "  }",
    ],
    tests: [
      page("All four on a page", 0, 4, "a b c d"),
      page("Page 2, two a page", 1, 2, "c d"),
      page("A page past the end", 9, 2, ""),
    ],
  },
];

const run = (f: () => unknown, want: string) => {
  try {
    const got = String(f());
    return { ok: got === want, got: got || "Nothing" };
  } catch {
    return { ok: false, got: "Crashes" };
  }
};

export function Prove({ mini }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  // each test is two steps: the old code, then the new code
  const [step, setStep] = useState(0);
  const wait = useRef(0);

  const pull = PULLS[at];
  const end = pull.tests.length * 2;
  useFrame(ref, (dt) => {
    if (!dt) {
      if (still()) setStep(end);
      return;
    }
    if (step > end) {
      if (!mini) return;
      wait.current += dt;
      if (wait.current < 3) return;
      wait.current = 0;
      setAt((at + 1) % PULLS.length);
      setStep(0);
      return;
    }
    wait.current += dt;
    if (wait.current < 0.5) return;
    wait.current = 0;
    setStep(step + 1);
  });

  const results = pull.tests.map((t) => ({
    ...t,
    was: run(t.old, t.want),
    is: run(t.now, t.want),
  }));
  const broken = results.some((r) => !r.is.ok);
  const proved = results.some((r) => !r.was.ok && r.is.ok);
  const over = step >= end;
  const go = (i: number) => {
    wait.current = 0;
    setAt(i);
    setStep(still() ? PULLS[i].tests.length * 2 : 0);
  };

  return (
    <div
      ref={ref}
      className={css.pull}
      data-mini={mini ? "" : undefined}
      data-shrink={mini ? "" : undefined}
    >
      <p className={css.claim}>{pull.claim}</p>
      <div className={css.code}>
        {pull.diff.map((line) => (
          <code key={line} data-is={line[0]}>
            {line}
          </code>
        ))}
      </div>
      <table className={css.tests}>
        <thead>
          <tr>
            <th>Test</th>
            <th>Old code</th>
            <th>New code</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, i) => (
            <tr key={r.name}>
              <td>{r.name}</td>
              <td data-ok={r.was.ok} data-off={step <= i * 2 ? "" : undefined}>
                {r.was.got}
              </td>
              <td
                data-ok={r.is.ok}
                data-off={step <= i * 2 + 1 ? "" : undefined}
              >
                {r.is.got}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p
        className={css.stamp}
        data-off={over ? undefined : ""}
        data-bad={broken || !proved ? "" : undefined}
        aria-live={mini ? undefined : "polite"}
      >
        <b>{broken || !proved ? "Block" : "Merge"}</b>
        <span>
          {broken
            ? "It still crashes. The fix isn\u2019t a fix."
            : "Broken before, works now. That\u2019s proof."}
        </span>
      </p>
      {mini ? null : (
        <div className="toy-steps">
          {PULLS.map((p, i) => (
            <button
              key={p.tab}
              type="button"
              aria-pressed={i === at}
              onClick={() => go(i)}
            >
              {p.tab}
            </button>
          ))}
          <button type="button" onClick={() => go(at)}>
            Run it again
          </button>
        </div>
      )}
    </div>
  );
}
