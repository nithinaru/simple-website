import css from "./scrutineer.module.css";

/* graphs for the scrutineer page. every number is from a real, unscripted run */

const Track = ({
  v,
  lo,
  hi,
  on,
}: {
  v: number;
  lo: number;
  hi: number;
  on?: boolean;
}) => {
  const pc = (n: number) => ((n - lo) / (hi - lo)) * 100;
  return (
    <span
      className={css.track}
      style={{ "--zero": `${pc(0)}%` } as React.CSSProperties}
    >
      <i
        data-on={on ? "" : undefined}
        style={{
          left: `${pc(Math.min(0, v))}%`,
          width: `${(Math.abs(v) / (hi - lo)) * 100}%`,
        }}
      />
    </span>
  );
};

const signed = (n: number, places: number) =>
  `${n < 0 ? "\u2212" : "+"}${Math.abs(n).toFixed(places)}`;

const LUCK = [
  ["credit, the old way", 1.413],
  ["nothing changed", 1.616],
  ["what's really left", -0.202],
] as const;

export const Luck = () => (
  <figure className="plot">
    <p className="plot-label">average seconds gained, 36 re-runs</p>
    <ul className={css.rows} data-short="">
      {LUCK.map(([name, v], i) => (
        <li key={name}>
          <span>{name}</span>
          <Track v={v} lo={-0.4} hi={1.7} on={i === 2} />
          <b>{signed(v, 3)}</b>
        </li>
      ))}
    </ul>
    <figcaption>
      Measured in our simulator, not on live pages. Doing nothing at all scored
      higher than the fixes did.
    </figcaption>
  </figure>
);

const SEASONS = [
  {
    name: "Limit at $3. Kept 0 of 6.",
    cap: 3,
    rows: [
      ["1 reading", 4.481, 3.43],
      ["2 reading", 0.001, 3.39],
      ["3 reading", -2.125, 3.28],
      ["4 checking", 6.811, 4.08],
      ["5 checking", 7.119, 4.08],
      ["6 checking", 0, 3.44],
    ],
  },
  {
    name: "Limit at $6. Kept 2 of 2.",
    cap: 6,
    rows: [
      ["1 reading", 8.217, 4.7],
      ["3 checking", 3.845, 5.0],
    ],
  },
] as const;

export const Seasons = () => (
  <figure className="plot">
    <p className="plot-label">
      seconds gained on pages it had never seen, and what the try cost
    </p>
    {SEASONS.map((s) => (
      <div key={s.name}>
        <p className={css.group}>{s.name}</p>
        <ul className={css.rows}>
          {s.rows.map(([name, v, cost]) => (
            <li key={name}>
              <span>{name}</span>
              <Track v={v} lo={-2.4} hi={8.4} on={s.cap === 6} />
              <b>{v === 0 ? "0.0" : signed(v, 1)}</b>
              <b data-bad={cost > s.cap ? "" : undefined}>${cost.toFixed(2)}</b>
            </li>
          ))}
        </ul>
      </div>
    ))}
    <figcaption>
      Red means over the limit. Blue means kept. Try 3 up top failed three other
      checks as well. In the second lot, run 2 isn&rsquo;t here because it
      didn&rsquo;t try anything.
    </figcaption>
  </figure>
);

const TASKS = [
  ["both", 16, "solved both times"],
  ["fixed", 4, "only after"],
  ["broke", 9, "only before"],
  ["neither", 47, "neither"],
] as const;

export const Tasks = () => (
  <figure className="plot">
    <p className="plot-label">76 coding tasks, before and after</p>
    <div
      className={css.tasks}
      role="img"
      aria-label="16 tasks solved both times, 4 only after the changes, 9 only before, 47 never"
    >
      {TASKS.flatMap(([is, n]) =>
        Array.from({ length: n }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: identical dots
          <i key={`${is}${i}`} data-is={is} />
        )),
      )}
    </div>
    <p className={css.key}>
      {TASKS.map(([is, n, text]) => (
        <span key={is} className={css.dot}>
          <i data-is={is} />
          {n} {text}
        </span>
      ))}
    </p>
    <figcaption>
      BigCodeBench-Hard, one dot a task. Before: 16 + 9 = 25. After: 16 + 4 =
      20.
    </figcaption>
  </figure>
);
