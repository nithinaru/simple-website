import { useState } from "react";
import { at } from "@/components/story-bits";
import css from "./lost-house.module.css";

/* the figures on the lost house page. every count came out of the real scan */

const STAGES = [
  { n: 1730, text: "hollows that looked like pits, in the whole scan" },
  { n: 99, text: "places where the pits, walls or dams sat together" },
  { n: 74, text: "left after dropping anything within 35 metres of a road" },
  { n: 61, text: "left once newer map data came in, trails included" },
  { n: 8, text: "looked up properly in old maps and air photos" },
  { n: 1, text: "held up" },
] as const;

// a scattered order, so what's left isn't just the first few rows
// and the last one standing is near the middle
const COLS = 62;
const mixed = (i: number) => ((i + 834) * 7919) % 1733;
const DOTS = Array.from({ length: 1730 }, (_, i) => i).sort(
  (a, b) => mixed(a) - mixed(b),
);
const path = (list: readonly number[]) =>
  list
    .map((i) => `M${6 + (i % COLS) * 9.6} ${6 + Math.floor(i / COLS) * 9.6}h0`)
    .join("");

export function Funnel() {
  const [step, setStep] = useState(0);
  const { n, text } = STAGES[step];
  return (
    <figure className="plot">
      <svg
        className={css.dots}
        viewBox="0 0 600 275"
        style={{ cursor: "auto" }}
        role="img"
        aria-label={`${n.toLocaleString("en-US")} of 1,730 dots are blue: ${text}`}
        strokeLinecap="round"
      >
        <path d={path(DOTS.slice(n))} stroke="#dedede" strokeWidth="3.4" />
        <path
          d={path(DOTS.slice(0, n))}
          stroke="#1f4fff"
          strokeWidth={n > 99 ? 4.4 : n > 8 ? 7 : 10}
        />
      </svg>
      <div className="toy-steps">
        {STAGES.map((s, i) => (
          <button
            key={s.n}
            type="button"
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            {s.n.toLocaleString("en-US")}
          </button>
        ))}
      </div>
      <p className={css.count} aria-live="polite">
        <b>{n.toLocaleString("en-US")}</b> {text}
      </p>
      <figcaption>
        The real counts. The dots are only counters, not a map. The 8 came from
        three slightly different lists, so read it as a sieve and not a straight
        line.
      </figcaption>
    </figure>
  );
}

const YEARS = [2016, 2023] as const;
const PITS = [
  { key: "kept", name: "The house", deep: [1.28, 1.39] },
  { key: "rejected", name: "Another spot", deep: [0.4, 1.99], bad: true },
] as const;

export function Flights() {
  const [year, setYear] = useState(1);
  return (
    <figure className="plot">
      <div className={css.flights}>
        {PITS.map((p) => (
          <div key={p.key} data-bad={"bad" in p ? "" : undefined}>
            <div className={css.pit}>
              {YEARS.map((y, i) => (
                // biome-ignore lint/performance/noImgElement: already sized for the page
                <img
                  key={y}
                  src={at(`lost-house-${p.key}-${y}.webp`)}
                  alt={`Laser scan of ${p.name}, ${y} flight, pit ${p.deep[i]} metres deep`}
                  aria-hidden={i !== year}
                  loading="lazy"
                  style={{ opacity: i === year ? 1 : 0 }}
                />
              ))}
            </div>
            <p>
              {p.name}, <b>{p.deep[year].toFixed(2)} m</b> deep
            </p>
          </div>
        ))}
      </div>
      <div className="toy-steps">
        {YEARS.map((y, i) => (
          <button
            key={y}
            type="button"
            aria-pressed={i === year}
            onClick={() => setYear(i)}
          >
            {y}
          </button>
        ))}
      </div>
      <figcaption>
        Flip between the two flights. One pit stays put. The other one mostly
        turns up in 2023.
      </figcaption>
    </figure>
  );
}

const OUT = [
  ["stream banks and flood channels", "water leaves long, thin ridges"],
  ["the edge of an old railbed", "long, straight, not a wall"],
  ["a garden clearing", "somebody lives there"],
  ["walls beside a road", "real walls, no lost house"],
  ["a bank by a work yard", "probably modern"],
  ["two small hollows", "no house on the old map"],
  ["a real old farm", "already on a map"],
] as const;

export function RuledOut() {
  return (
    <figure>
      <table className={css.out}>
        <tbody>
          {OUT.map(([what, why]) => (
            <tr key={what}>
              <td>{what}</td>
              <td>{why}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>Things that looked like a lost farm to a script.</figcaption>
    </figure>
  );
}
