import { useEffect, useState } from "react";
import { at } from "@/components/story-bits";

/*
 * the graphs on the d.b. cooper page. every number here comes out of the
 * simulator in github.com/nithinaru/db-cooper, or its wind and radius data.
 */

const BLUE = "#1f4fff";
const RED = "#c8432b";
const GREY = "#a8a8a8";
const INK = "#141414";

const line = (pts: readonly (readonly [number, number])[]) =>
  `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;

function Table({
  head,
  rows,
}: {
  head: readonly string[];
  rows: readonly (readonly (string | number)[])[];
}) {
  return (
    <details className="numbers">
      <summary>the numbers</summary>
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")}>
              {r.map((c, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed columns
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

/* ---- the wind, by height ---- */

// feet, knots, and the compass bearing it blows from
const ERA5 = [
  [0, 5.5, 171],
  [1640, 13.2, 194],
  [3281, 17.7, 209],
  [4921, 19.2, 222],
  [6562, 23.4, 234],
  [8202, 27.3, 239],
  [9843, 30.6, 240],
  [11483, 34.1, 239],
] as const;
const BALLOON = [
  [200, 11.7],
  [430, 15.5],
  [1001, 21],
  [3999, 22.9],
  [6001, 27],
  [7001, 29],
  [7999, 33],
  [8973, 35],
  [9754, 38.9],
  [11188, 38.9],
] as const;
const FILE = [
  [98, 15],
  [2001, 20],
  [5000, 25],
  [7001, 20],
  [10000, 22],
] as const;

export function Wind() {
  const px = (kt: number) => 58 + (kt / 40) * 372;
  const py = (ft: number) => 288 - (ft / 12000) * 268;
  return (
    <figure className="plot">
      <p className="plot-label">
        wind speed by height, 24 November 1971, about 8:12 pm
      </p>
      <svg
        viewBox="0 0 600 330"
        style={{ cursor: "auto" }}
        role="img"
        aria-label="Wind speed by height. It rises from about 5 knots at the ground to 31 knots at 10,000 feet, and turns from southerly to south-westerly on the way up."
      >
        {[0, 3000, 6000, 9000, 12000].map((ft) => (
          <g key={ft}>
            <line x1="58" x2="430" y1={py(ft)} y2={py(ft)} stroke="#ececec" />
            <text x="50" y={py(ft) + 3} textAnchor="end" className="tick-label">
              {ft.toLocaleString("en-US")}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40].map((kt) => (
          <text
            key={kt}
            x={px(kt)}
            y="306"
            textAnchor="middle"
            className="tick-label"
          >
            {kt}
          </text>
        ))}
        <text x="430" y="325" textAnchor="end" className="tick-label">
          Knots
        </text>
        <text x="58" y="10" className="tick-label">
          Feet
        </text>
        <line
          x1="58"
          x2="590"
          y1={py(10000)}
          y2={py(10000)}
          stroke={INK}
          strokeDasharray="3 4"
        />
        <text x="64" y={py(10000) - 6} className="tick-label strong">
          He jumps here
        </text>
        <path
          d={line(BALLOON.map(([ft, kt]) => [px(kt), py(ft)]))}
          fill="none"
          stroke={GREY}
          strokeWidth="1.5"
        />
        <path
          d={line(FILE.map(([ft, kt]) => [px(kt), py(ft)]))}
          fill="none"
          stroke={GREY}
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <path
          d={line(ERA5.map(([ft, kt]) => [px(kt), py(ft)]))}
          fill="none"
          stroke={BLUE}
          strokeWidth="2.2"
        />
        <text x={px(31)} y={py(5200)} className="tick-label">
          Salem balloon
        </text>
        <text x={px(17.5)} y={py(8300)} textAnchor="end" className="tick-label">
          FBI file
        </text>
        <text
          x={px(14.8)}
          y={py(3300)}
          textAnchor="end"
          className="tick-label"
          style={{ fill: BLUE }}
        >
          what I used
        </text>
        {/* the same wind from above: which way it pushes him, north is up */}
        {ERA5.slice(0, 7).map(([ft, kt, from]) => {
          const a = ((from + 180) * Math.PI) / 180;
          const x = 490 + Math.sin(a) * kt * 2.4;
          const y = py(ft) - Math.cos(a) * kt * 2.4;
          const tip = (turn: number) =>
            `${x + Math.sin(a + turn) * 6} ${y - Math.cos(a + turn) * 6}`;
          return (
            <g key={ft} stroke={BLUE} strokeWidth="1.6" fill="none">
              <path d={`M490 ${py(ft)}L${x} ${y}`} />
              <path d={`M${tip(2.6)}L${x} ${y}L${tip(-2.6)}`} />
              <circle cx="490" cy={py(ft)} r="2" fill={BLUE} stroke="none" />
            </g>
          );
        })}
        <text x="530" y="306" textAnchor="middle" className="tick-label">
          North is up
        </text>
      </svg>
      <figcaption>
        Speed on the left, direction on the right. Low down it pushes him north.
        Higher up it&rsquo;s stronger and pushes him north-east.
      </figcaption>
      <Table
        head={["feet", "knots", "blows from"]}
        rows={ERA5.map(([ft, kt, from]) => [
          ft.toLocaleString("en-US"),
          kt,
          `${from}\u00b0`,
        ])}
      />
    </figure>
  );
}

/* ---- the bend ---- */

// where the airway runs, in km east and north of the middle of the map
const BEFORE = [-20.27, 69.21] as const;
const TURN = [-7.11, -5.8] as const;
const AFTER = [-20.58, -54.39] as const;
const unit = (a: readonly number[], b: readonly number[]) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] as const;
};
const IN = unit(BEFORE, TURN);
const ON = unit(TURN, AFTER);
const MILE = 1.609;

export function Bend() {
  // the map lies on its side, so north is left and the plane flies right
  const spot = (from: readonly number[], way: readonly number[], mi: number) =>
    [
      250 - (from[1] + way[1] * mi * MILE - TURN[1]) * 26,
      64 - (from[0] + way[0] * mi * MILE - TURN[0]) * 26,
    ] as const;
  const start = spot(TURN, IN, -1);
  const wrong = spot(TURN, IN, 4);
  const right = spot(TURN, ON, 4);
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 600 190"
        role="img"
        aria-label="The airway turns 25 degrees near Battle Ground. The bug pushed jumpers straight on, off the airway. The fix keeps them on it."
      >
        <path
          d={line([
            spot(TURN, IN, -5.6),
            spot(TURN, IN, 0),
            spot(TURN, ON, 7.6),
          ])}
          fill="none"
          stroke="#d4d4d4"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d={line([start, wrong])}
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d={line([start, spot(TURN, IN, 0), right])}
          fill="none"
          stroke={BLUE}
          strokeWidth="2.2"
        />
        <circle cx={start[0]} cy={start[1]} r="4.5" fill={INK} />
        <circle cx={wrong[0]} cy={wrong[1]} r="4.5" fill={RED} />
        <circle cx={right[0]} cy={right[1]} r="4.5" fill={BLUE} />
        <text
          x={start[0] + 6}
          y={start[1] - 14}
          textAnchor="end"
          className="tick-label strong"
        >
          The clock says here
        </text>
        <text
          x={wrong[0] + 11}
          y={wrong[1] + 4}
          className="tick-label"
          style={{ fill: RED }}
        >
          bug: straight on
        </text>
        <text
          x={right[0] - 8}
          y={right[1] + 24}
          textAnchor="end"
          className="tick-label"
          style={{ fill: BLUE }}
        >
          fixed: round the bend
        </text>
        <text x="16" y="182" className="tick-label">
          {"\u2190 north"}
        </text>
      </svg>
      <figcaption>
        The same jumper with the plane&rsquo;s position off by five miles,
        before and after the fix. Drawn to scale on the real airway.
      </figcaption>
    </figure>
  );
}

/* ---- the pass mark ---- */

// share of landings inside the circle, every quarter mile of radius
const SHARE = [
  0, 0.24, 0.93, 2.09, 3.68, 5.6, 7.87, 10.37, 13.02, 15.83, 18.73, 21.68,
  24.65, 27.56, 30.44, 33.25, 36.04, 38.74, 41.33, 43.78, 46.16, 48.41, 50.58,
  52.66, 54.62,
].map((v, i) => [i / 4, v] as const);

export function PassMark() {
  const px = (mi: number) => 48 + (mi / 6) * 540;
  const py = (pct: number) => 226 - (pct / 60) * 206;
  return (
    <figure className="plot">
      <p className="plot-label">landings inside the best circle, %</p>
      <svg
        viewBox="0 0 600 262"
        style={{ cursor: "auto" }}
        role="img"
        aria-label="Share of landings inside the circle against its radius. At three miles it holds 24.65 percent, under the 30 percent pass mark."
      >
        {[0, 20, 40, 60].map((v) => (
          <g key={v}>
            <line x1="48" x2="588" y1={py(v)} y2={py(v)} stroke="#ececec" />
            <text x="40" y={py(v) + 3} textAnchor="end" className="tick-label">
              {v}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((v) => (
          <text
            key={v}
            x={px(v)}
            y="244"
            textAnchor="middle"
            className="tick-label"
          >
            {v}
          </text>
        ))}
        <text x="588" y="259" textAnchor="end" className="tick-label">
          Radius, miles
        </text>
        <line
          x1="48"
          x2="588"
          y1={py(30)}
          y2={py(30)}
          stroke={INK}
          strokeDasharray="3 4"
        />
        <text x="54" y={py(30) - 7} className="tick-label strong">
          pass mark, 30%
        </text>
        <path
          d={line(SHARE.map(([mi, v]) => [px(mi), py(v)]))}
          fill="none"
          stroke={BLUE}
          strokeWidth="2.2"
        />
        <line
          x1={px(3)}
          x2={px(3)}
          y1={py(30)}
          y2={py(24.65)}
          stroke={RED}
          strokeWidth="2"
        />
        <circle
          cx={px(3)}
          cy={py(24.65)}
          r="6"
          fill={RED}
          stroke="#fff"
          strokeWidth="2"
        />
        <text
          x={px(3) + 14}
          y={py(24.65) + 16}
          className="tick-label"
          style={{ fill: RED }}
        >
          24.65%, failed
        </text>
      </svg>
      <figcaption>
        A million jumps on one flight path. The rule said three miles, so three
        miles is where it gets marked.
      </figcaption>
      <Table
        head={["miles", "% inside"]}
        rows={SHARE.filter((_, i) => i % 2 === 0)}
      />
    </figure>
  );
}

/* ---- when did he jump ---- */

type Stop = { c: [number, number]; share: number; p: number[] };

const TOWNS = [
  ["Ariel", -5.49, 17.46],
  ["Amboy", 3.98, 12.47],
  ["La Center", -13.1, 7.1],
  ["Battle Ground", -2.62, -2.07],
] as const;
// the published circle, from the full million
const HOME = [-5.66, 3.31] as const;
const KM = 600 / 56;
// on its side again, like the big map: north is left
const sx = (north: number) => (31 - north) * KM;
const sy = (east: number) => (8 - east) * KM;
const START = 4; // 8:10, far enough off to see both circles

export function JumpTime() {
  const [stops, setStops] = useState<Stop[]>([]);
  const [i, setI] = useState(START);
  useEffect(() => {
    let live = true;
    fetch(at("db-cooper-times.json"))
      .then((r) => r.json())
      .then((s: Stop[]) => live && setStops(s))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  const clock = `8:${String(8 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"} pm`;
  const now = stops[i];
  const away = now
    ? Math.hypot(now.c[0] - HOME[0], now.c[1] - HOME[1]) / MILE
    : 0;
  const dots: string[] = [];
  if (now)
    for (let k = 0; k < now.p.length; k += 2) {
      const x = sx(now.p[k + 1] / 10);
      const y = sy(now.p[k] / 10);
      if (x > 2 && x < 598 && y > 2 && y < 278)
        dots.push(`M${x.toFixed(1)} ${y.toFixed(1)}h.01`);
    }
  const r = 3 * MILE * KM;
  return (
    <figure className="drawn wide">
      <svg
        viewBox="0 0 600 280"
        role="img"
        aria-label="Map of landings for one exact jump time. Later jumps land further south."
      >
        <rect
          x=".5"
          y=".5"
          width="599"
          height="279"
          fill="none"
          stroke="#dcdcdc"
        />
        <path
          d={line([
            [sx(31), sy(-13.57)],
            [sx(TURN[1]), sy(TURN[0])],
            [sx(-25), sy(-12.43)],
          ])}
          fill="none"
          stroke="#dcdcdc"
          strokeWidth="5"
        />
        <path
          d={dots.join("")}
          stroke={RED}
          strokeOpacity=".65"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle
          cx={sx(HOME[1])}
          cy={sy(HOME[0])}
          r={r}
          fill="none"
          stroke={GREY}
          strokeDasharray="4 4"
        />
        {now ? (
          <circle
            cx={sx(now.c[1])}
            cy={sy(now.c[0])}
            r={r}
            fill="none"
            stroke={BLUE}
            strokeWidth="2.2"
          />
        ) : null}
        {TOWNS.map(([name, x, y]) => (
          <g key={name}>
            <circle cx={sx(y)} cy={sy(x)} r="2.5" fill={INK} />
            <text
              x={sx(y) + 7}
              y={sy(x) + 4}
              className="tick-label strong"
              stroke="#fff"
              strokeWidth="4"
              paintOrder="stroke"
            >
              {name}
            </text>
          </g>
        ))}
        <text x="10" y="270" className="tick-label">
          {"\u2190 north"}
        </text>
      </svg>
      <label className="toy-range">
        <span>8:08</span>
        <input
          type="range"
          min="0"
          max="14"
          step="1"
          value={i}
          aria-label="When he jumped"
          aria-valuetext={clock}
          onChange={(e) => setI(Number(e.target.value))}
        />
        <span>8:15</span>
      </label>
      <p className="plot-more" aria-live="polite">
        {now
          ? `${clock}: circle holds ${now.share}%, ${away.toFixed(1)} miles from the original`
          : clock}
      </p>
      <figcaption>
        Slide the jump time. Blue is the best three mile circle for that second,
        the dashed one is my original answer. This is a new run of the same
        code, 300,000 jumps at every stop, with 300 drawn.
      </figcaption>
    </figure>
  );
}
