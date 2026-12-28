import { useState } from "react";
import css from "./wish-you-were-here.module.css";

/*
 * the real rule the app sorts your photos with, on a made-up evening. a new
 * stop starts after a long enough gap, or when you've gone over a kilometre.
 */
const START = 18 * 60;
const SHOTS: { at: number; moved?: boolean }[] = [
  ...[0, 5, 13, 58, 66].map((at) => ({ at })),
  { at: 118, moved: true },
  ...[124, 131, 152, 190, 201, 262, 268, 275].map((at) => ({ at })),
  { at: 304, moved: true },
  ...[311, 419, 426].map((at) => ({ at })),
];
const LAST = 440;
const x = (at: number) => Math.round((14 + (at / LAST) * 572) * 10) / 10;
const clock = (at: number) => {
  const m = START + at;
  return `${Math.floor(m / 60) % 24 || "00"}:${String(m % 60).padStart(2, "0")}`;
};

export function Stops() {
  const [gap, setGap] = useState(90);
  const stops: number[][] = [];
  SHOTS.forEach(({ at, moved }, i) => {
    if (!i || moved || at - SHOTS[i - 1].at > gap) stops.push([]);
    stops[stops.length - 1].push(at);
  });
  return (
    <figure>
      <svg
        viewBox="0 0 600 112"
        role="img"
        aria-label={`${SHOTS.length} photos sorted into ${stops.length} stops`}
        style={{ display: "block", width: "100%", height: "auto" }}
      >
        {stops.map((s, i) => {
          const [a, b] = [x(s[0]) - 9, x(s[s.length - 1]) + 9];
          return (
            <g key={s[0]}>
              <path
                d={`M${a} 74V82H${b}V74`}
                fill="none"
                stroke="#1f4fff"
                strokeWidth="1.8"
              />
              <text
                x={(a + b) / 2}
                y="102"
                textAnchor="middle"
                className="tick-label"
                style={{ fill: "#1f4fff", fontSize: 14 }}
              >
                {i + 1}
              </text>
            </g>
          );
        })}
        {SHOTS.map(({ at, moved }, i) => (
          <g key={at}>
            {moved ? (
              <>
                <line
                  x1={(x(at) + x(SHOTS[i - 1].at)) / 2}
                  x2={(x(at) + x(SHOTS[i - 1].at)) / 2}
                  y1="22"
                  y2="88"
                  stroke="#141414"
                  strokeDasharray="3 4"
                />
                <text
                  x={(x(at) + x(SHOTS[i - 1].at)) / 2}
                  y="14"
                  textAnchor="middle"
                  className="tick-label strong"
                  style={{ fontSize: 12 }}
                >
                  went somewhere else
                </text>
              </>
            ) : null}
            <rect
              x={x(at) - 5}
              y={i % 2 ? 36 : 48}
              width="10"
              height="13"
              fill="#fff"
              stroke="#141414"
              strokeWidth="1.3"
            >
              <title>{clock(at)}</title>
            </rect>
          </g>
        ))}
      </svg>
      <label className="toy-range">
        <span style={{ minWidth: "10.5em" }}>gap of {gap} min</span>
        <input
          type="range"
          min="10"
          max="150"
          step="5"
          value={gap}
          aria-label="How long a gap starts a new stop, in minutes"
          onChange={(e) => setGap(Number(e.target.value))}
        />
      </label>
      <figcaption>
        <span aria-live="polite">
          {SHOTS.length} photos, {stops.length} stops
          {gap === 90 ? ", with the 90 minutes the app uses" : ""}.
        </span>{" "}
        The evening is made up. The rule is the real one. However long you make
        the gap, moving more than a kilometre always starts a new stop.
      </figcaption>
    </figure>
  );
}

export function Tables() {
  return (
    <figure>
      <dl className={css.tables}>
        <div>
          <dt>6 tables to remember a night</dt>
          <dd>
            <b>trips</b>
            <b>moments</b> where, when, which way you faced
            <b>photos</b> spot, compass heading, height, lens
            <b>pairings</b> two people, one moment
            <b>worlds</b> pending, ready or failed
            <b>users</b>
          </dd>
        </div>
        <div>
          <dt>10 tables to sell you things</dt>
          <dd>
            <b>posters, orders, drops</b>
            <b>listings, purchases, gifts</b>
            <b>memberships, promos</b>
            <b>referrers, payouts</b>
          </dd>
        </div>
      </dl>
      <figcaption>The whole database, from the final schema.</figcaption>
    </figure>
  );
}
