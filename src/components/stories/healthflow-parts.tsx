import { useState } from "react";
import s from "./healthflow.module.css";

/*
 * the made-up stroke patient, run twice through the real code on 28 dec 2026
 * with the rule-based fallbacks: once as shipped, once with warfarin off the
 * medicine list. these are the orders and the message it gave back.
 */
const PLAN = [
  "tPA, the clot drug",
  "CT scan of head and neck",
  "call the stroke team",
  "blood tests",
];

export function Word() {
  const [on, setOn] = useState(true);
  return (
    <figure className={s.word}>
      <div>
        <p className="plot-label">he takes</p>
        <ul>
          <li>
            <button
              type="button"
              aria-pressed={on}
              className={s.pill}
              onClick={() => setOn(!on)}
            >
              <span>Warfarin</span>
              <small>{on ? "take it off" : "put it back"}</small>
            </button>
          </li>
          <li>Lisinopril</li>
          <li>Metformin</li>
        </ul>
      </div>
      <div aria-live="polite">
        <p className="plot-label">the orders</p>
        <ul>
          {PLAN.map((o, i) => (
            <li key={o} data-bad={on && i === 0 ? "" : undefined}>
              <span>{o}</span>
              <small>{on && i === 0 ? "blocked" : "drafted"}</small>
            </li>
          ))}
          {on ? (
            <li data-new="">
              <span>thrombectomy, taking the clot out by hand</span>
              <small>added</small>
            </li>
          ) : null}
        </ul>
        <p className={s.says}>
          {on
            ? "“SAFETY HOLD: 1 order(s) blocked”"
            : "“All orders cleared safety checks.”"}
        </p>
      </div>
      <figcaption>
        Press Warfarin. Both answers are what the code gave back for a made-up
        patient. It&rsquo;s a demo&rsquo;s rule, so please don&rsquo;t learn
        medicine from it.
      </figcaption>
    </figure>
  );
}

/* which part of the record exists at each of its ten saves */
const PARTS = [
  ["what was said", 1],
  ["vitals", 3],
  ["diagnosis", 5],
  ["orders", 6],
  ["safety flags", 7],
  ["nurse’s triage", 8],
  ["care plan", 9],
] as const;

export function Filling() {
  return (
    <figure>
      <p className="plot-label">
        One patient&rsquo;s record, across its ten saves
      </p>
      <svg
        viewBox="0 0 420 218"
        className={s.chart}
        role="img"
        aria-label="The record fills up over ten saves: the words first, vitals at save 3, a diagnosis at 5, orders at 6, safety flags at 7, triage at 8 and a care plan at 9. At 10 it waits for a doctor."
      >
        {PARTS.map(([name, from], row) => (
          <g key={name}>
            <text
              x="112"
              y={row * 25 + 18}
              textAnchor="end"
              fill={name === "safety flags" ? "#1f4fff" : "#141414"}
            >
              {name}
            </text>
            {Array.from({ length: 10 }, (_, i) => (
              <rect
                // biome-ignore lint/suspicious/noArrayIndexKey: ten saves, always
                key={i}
                x={124 + i * 29}
                y={row * 25 + 3}
                width="26"
                height="20"
                fill={
                  i + 1 < from
                    ? "#f1f1f1"
                    : name === "safety flags"
                      ? "#1f4fff"
                      : "#a9a9a9"
                }
              />
            ))}
          </g>
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <text
            // biome-ignore lint/suspicious/noArrayIndexKey: ten saves, always
            key={i}
            x={137 + i * 29}
            y="192"
            textAnchor="middle"
            fill="#767676"
          >
            {i + 1}
          </text>
        ))}
        <text x="411" y="213" textAnchor="end" fill="#767676">
          stops for a doctor
        </text>
      </svg>
      <figcaption>
        The stroke patient, run again on 28 December 2026 with the backup rules.
      </figcaption>
    </figure>
  );
}

/* the log's own entries, and whether each still matches its fingerprint */
const LOG = [
  ["voice", true],
  ["structuring", false],
  ["history", true],
  ["diagnosis", false],
  ["planner", false],
  ["drug check", true],
  ["safety", true],
  ["supervisor", true],
  ["nurse", false],
  ["care plan", false],
  ["finished", true],
] as const;

export function Log() {
  return (
    <figure>
      <p className="plot-label">
        Does each log entry still match its fingerprint?
      </p>
      <ol className={s.log}>
        {LOG.map(([name, ok]) => (
          <li key={name} data-bad={ok ? undefined : ""}>
            <span>{name}</span>
            <small>{ok ? "yes" : "no"}</small>
          </li>
        ))}
      </ol>
      <figcaption>
        6 match and 5 don&rsquo;t. Leave the timer out and all 11 do.
      </figcaption>
    </figure>
  );
}
