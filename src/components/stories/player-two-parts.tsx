import { useState } from "react";

/* the two drawings the player two page needs: the funnel, and depth from
   how short a limb looks. numbers are from the shoulder press run. */

const BLUE = "#1f4fff";
const RED = "#c8432b";

const SLOTS = 68;
const ROWS = [
  { n: 68, text: "found on YouTube, Creative Commons only" },
  { n: 36, text: "tracked", lost: 24, lostText: "refused by YouTube" },
  { n: 22, text: "kept by the judge" },
];

/** one tick per video, three times over: found, tracked, kept */
export function Funnel() {
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 600 150"
        role="img"
        aria-label="68 videos found, 36 tracked, 22 kept"
      >
        {ROWS.map((row, r) => (
          <g key={row.text} transform={`translate(0 ${r * 50})`}>
            {Array.from({ length: SLOTS }, (_, i) => {
              const kept = i < row.n;
              const refused = !kept && i < row.n + (row.lost ?? 0);
              return (
                <line
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed slots
                  key={i}
                  x1={4 + i * 8.7}
                  x2={4 + i * 8.7}
                  y1="10"
                  y2="34"
                  stroke={
                    kept
                      ? r === 2
                        ? BLUE
                        : "#141414"
                      : refused
                        ? RED
                        : "#d6d6d6"
                  }
                  strokeWidth={kept ? 4 : 3}
                />
              );
            })}
            <text x="4" y="48" className="tick-label">
              <tspan className="strong">{row.n}</tspan> {row.text}
              {row.lost ? (
                <tspan fill={RED}>
                  {"  "}
                  {row.lost} {row.lostText}
                </tspan>
              ) : null}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        One run, one sentence typed in: 68 videos found, 51 download attempts,
        24 of them refused, 9 clips reused from disk, 36 tracked, 22 kept. It
        took 16 minutes 46 seconds and nobody watched a single frame.
      </figcaption>
    </figure>
  );
}

/* ---- depth from foreshortening ---- */

const FULL = 150; // a whole forearm, on screen
const depthOf = (seen: number) => {
  const ratio = Math.min(1, seen / (0.93 * FULL));
  return FULL * Math.sqrt(1 - ratio * ratio);
};

/** drag how long the forearm looks, watch where the hand has to be */
export function Depth() {
  const [seen, setSeen] = useState(96);
  const back = depthOf(seen);
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 600 230"
        role="img"
        aria-label="The same forearm seen from the front and from above"
      >
        {/* what the camera sees */}
        <text x="20" y="24" className="tick-label">
          what the camera sees
        </text>
        <circle cx="60" cy="90" r="7" fill="#141414" />
        <line
          x1="60"
          y1="90"
          x2={60 + seen}
          y2="90"
          stroke="#141414"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle cx={60 + seen} cy="90" r="9" fill={BLUE} />
        <line
          x1="60"
          y1="130"
          x2={60 + FULL}
          y2="130"
          stroke="#c9c9c9"
          strokeWidth="2"
        />
        <text x="60" y="150" className="tick-label">
          a whole forearm
        </text>

        {/* from above */}
        <text x="330" y="24" className="tick-label">
          so the hand must be here
        </text>
        <line
          x1="330"
          y1="40"
          x2="330"
          y2="210"
          stroke="#c9c9c9"
          strokeDasharray="3 4"
        />
        <text x="336" y="206" className="tick-label">
          the camera is this way
        </text>
        <circle cx="400" cy="70" r="7" fill="#141414" />
        <line
          x1="400"
          y1="70"
          x2={400 + seen * 0.75}
          y2={70 + back * 0.75}
          stroke="#141414"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle
          cx={400 + seen * 0.75}
          cy={70 + back * 0.75}
          r="9"
          fill={BLUE}
        />
      </svg>
      <label className="toy-range">
        <input
          type="range"
          min={10}
          max={150}
          value={seen}
          aria-label="How long the forearm looks"
          aria-valuetext={`${Math.round((seen / FULL) * 100)}% as long`}
          onChange={(e) => setSeen(Number(e.target.value))}
        />
        <span className="toy-when">
          {Math.round((seen / FULL) * 100)}% as long
        </span>
      </label>
      <figcaption>
        <code>ratio = seen / (0.93 &times; full)</code>, then{" "}
        <code>depth = full &times; &radic;(1 &minus; ratio&sup2;)</code>. At 93%
        of full length or more the depth is zero, and from there it grows
        smoothly. The pose model&rsquo;s own depth is used for one thing only:
        which way round the hand goes.
      </figcaption>
    </figure>
  );
}
