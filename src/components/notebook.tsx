import { useState } from "react";
import commits from "@/utils/commits.json";

/*
 * the pieces a project page is made of. it reads like a design notebook: the
 * date in the margin, the thing in the middle, and graphs you can poke at.
 */

const BLUE = "#1f4fff";
const RED = "#c8432b";
const GREY = "#a8a8a8";

/** one dated entry. the date hangs in the margin when there's room */
export function Entry({
  when,
  title,
  children,
}: {
  when?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="entry">
      {when ? <p className="entry-when">{when}</p> : null}
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** what it's made of, as a short table */
export function Facts({ rows }: { rows: readonly [string, string][] }) {
  return (
    <dl className="facts">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k[0].toUpperCase() + k.slice(1)}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---- every commit ---- */

type Commit = [gap: number, when: string, message: string, lines: number];

const pause = (min: number) =>
  min >= 2880
    ? `${Math.round(min / 1440)} days`
    : min >= 60
      ? `${Math.round(min / 60)} h`
      : "";

/** the whole build on one ruler. one tick is one commit, taller is bigger */
export function Commits({
  slug,
  children,
}: {
  slug: keyof typeof commits;
  children?: React.ReactNode;
}) {
  const all = commits[slug] as Commit[];
  const [at, setAt] = useState(all.length - 1);
  // where the drag really is, since the tick can only sit on a commit
  const [drag, setDrag] = useState<number | null>(null);
  // a long pause gets a gap, so you can see where people slept
  const xs: number[] = [];
  let x = 0;
  for (const [gap] of all) {
    x += xs.length ? (gap > 240 ? 7 : 1) : 0;
    xs.push(x);
  }
  const span = Math.max(1, x);
  const px = (i: number) => 4 + (xs[i] / span) * 592;
  // each step up is a lot more lines, or one big paste flattens the rest
  const most = Math.log1p(Math.max(...all.map((c) => c[3])));
  // rounded, or the server and the browser disagree about the last digit
  const tall = (n: number) =>
    Math.round(5 + (Math.log1p(n) / (most || 1)) ** 2 * 62);
  // the long pauses get named, unless two names would land on each other
  const named = new Set<number>();
  let last = -100;
  all.forEach(([gap], i) => {
    const mid = i ? (px(i) + px(i - 1)) / 2 : 0;
    if (!i || gap <= 240 || mid - last < 68) return;
    named.add(i);
    last = mid;
  });
  const [, when, message, lines] = all[at];
  return (
    <figure className="commits">
      <div className="commits-strip">
        <svg viewBox="0 0 600 92" aria-hidden="true">
          <line x1="0" x2="600" y1="76" y2="76" stroke="#dcdcdc" />
          {all.map(([gap, , , n], i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: history doesn't move
            <g key={i}>
              {named.has(i) ? (
                <text
                  x={(px(i) + px(i - 1)) / 2}
                  y="90"
                  textAnchor="middle"
                  className="tick-label"
                >
                  {pause(gap)}
                </text>
              ) : null}
              <line
                x1={px(i)}
                x2={px(i)}
                y1="76"
                y2={76 - tall(n)}
                stroke={i === at ? BLUE : i < at ? "#141414" : "#c4c4c4"}
                strokeWidth={i === at ? 3 : 1.5}
              />
            </g>
          ))}
          {drag === null ? null : (
            <circle cx={4 + drag * 0.592} cy="76" r="4" fill={BLUE} />
          )}
        </svg>
        <input
          type="range"
          min="0"
          max="1000"
          value={drag ?? Math.round((xs[at] / span) * 1000)}
          onPointerUp={() => setDrag(null)}
          onPointerCancel={() => setDrag(null)}
          onBlur={() => setDrag(null)}
          aria-label="Go through the commits"
          aria-valuetext={`${when}: ${message}`}
          onKeyDown={(e) => {
            const step =
              e.key === "ArrowRight" || e.key === "ArrowUp"
                ? 1
                : e.key === "ArrowLeft" || e.key === "ArrowDown"
                  ? -1
                  : 0;
            if (!step) return;
            e.preventDefault();
            setDrag(null);
            setAt(Math.max(0, Math.min(all.length - 1, at + step)));
          }}
          onChange={(e) => {
            const to = Number(e.target.value);
            setDrag(to);
            const want = (to / 1000) * span;
            let best = 0;
            for (let i = 1; i < xs.length; i++)
              if (Math.abs(xs[i] - want) < Math.abs(xs[best] - want)) best = i;
            setAt(best);
          }}
        />
      </div>
      <p className="commits-now">
        <span>
          {at + 1}/{all.length}
        </span>
        <span>{when}</span>
        <q>{message}</q>
        <span>{lines.toLocaleString("en-US")} lines</span>
      </p>
      <figcaption>
        {children ?? "Every commit. Taller is bigger. Drag through the build."}
      </figcaption>
    </figure>
  );
}

/* ---- graphs ---- */

/** the same numbers as a table, for anyone who'd rather read them */
function Numbers({
  head,
  rows,
}: {
  head: readonly string[];
  rows: readonly (readonly (string | number)[])[];
}) {
  return (
    <details className="numbers">
      <summary>The numbers</summary>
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

export type Bar = {
  name: string;
  value: number;
  /** the ones the story's about are blue, a failure is red */
  tone?: "main" | "bad";
  /** more to say when you point at it */
  more?: string;
};

export function Bars({
  rows,
  unit = "",
  label,
  max,
  children,
}: {
  rows: readonly Bar[];
  unit?: string;
  /** what's being measured, over the graph */
  label: string;
  max?: number;
  children?: React.ReactNode;
}) {
  const [on, setOn] = useState<number | null>(null);
  const top = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <figure className="plot">
      <p className="plot-label">{label}</p>
      <ul className="bars">
        {rows.map((r, i) => (
          <li
            key={r.name}
            data-tone={r.tone}
            data-dim={on !== null && on !== i ? "" : undefined}
            onPointerEnter={() => setOn(i)}
            onPointerLeave={() => setOn(null)}
          >
            <span>{r.name}</span>
            <span className="bars-track">
              <i style={{ width: `${(r.value / top) * 100}%` }} />
            </span>
            <span className="bars-value">
              {r.value.toLocaleString("en-US")}
              {unit}
            </span>
          </li>
        ))}
      </ul>
      {rows.some((r) => r.more) ? (
        <p className="plot-more" aria-live="polite">
          {on === null ? "Point at a bar." : rows[on].more}
        </p>
      ) : null}
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}

export type Series = {
  name: string;
  points: readonly (readonly [number, number])[];
  tone?: "main" | "bad" | "quiet";
};

const nice = (n: number) =>
  Math.abs(n) >= 1000
    ? n.toLocaleString("en-US", { maximumFractionDigits: 0 })
    : String(Number(n.toPrecision(3)));

const ticks = (lo: number, hi: number, about = 4) => {
  const raw = (hi - lo) / about;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 5, 10].find((s) => s * mag >= raw) ?? 10) * mag;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-6; v += step)
    out.push(Number(v.toPrecision(10)));
  return out;
};

export function Lines({
  series,
  x,
  y,
  marks = [],
  from,
  dots,
  xText = nice,
  yText = nice,
  children,
}: {
  series: readonly Series[];
  /** what each axis is, in words */
  x: string;
  y: string;
  /** upright lines worth pointing out */
  marks?: readonly { at: number; text: string; left?: boolean }[];
  /** where the y axis starts. leave it out and it starts at the lowest value */
  from?: number;
  dots?: boolean;
  xText?: (n: number) => string;
  yText?: (n: number) => string;
  children?: React.ReactNode;
}) {
  const [on, setOn] = useState<number | null>(null);
  const all = series.flatMap((s) => s.points);
  const x0 = Math.min(...all.map((p) => p[0]));
  const x1 = Math.max(...all.map((p) => p[0]));
  const y0 = from ?? Math.min(...all.map((p) => p[1]));
  const y1 = Math.max(...all.map((p) => p[1])) + 1e-9;
  const px = (v: number) => 48 + ((v - x0) / (x1 - x0 || 1)) * 540;
  const py = (v: number) => 226 - ((v - y0) / (y1 - y0 || 1)) * 200;
  const stops = [...new Set(all.map((p) => p[0]))].sort((a, b) => a - b);
  const ink = (s: Series) =>
    s.tone === "bad" ? RED : s.tone === "quiet" ? GREY : BLUE;
  const near = (s: Series, v: number) =>
    s.points.reduce((a, b) =>
      Math.abs(b[0] - v) < Math.abs(a[0] - v) ? b : a,
    );
  return (
    <figure className="plot">
      <p className="plot-label">{y}</p>
      {series.length > 1 ? (
        <ul className="plot-key">
          {series.map((s) => (
            <li key={s.name}>
              <i style={{ background: ink(s) }} />
              {s.name}
            </li>
          ))}
        </ul>
      ) : null}
      <svg
        viewBox="0 0 600 262"
        role="img"
        aria-label={y}
        onPointerLeave={() => setOn(null)}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const at = ((e.clientX - box.left) / box.width) * 600;
          setOn(
            stops.reduce((a, b) =>
              Math.abs(px(b) - at) < Math.abs(px(a) - at) ? b : a,
            ),
          );
        }}
      >
        {ticks(y0, y1).map((t) => (
          <g key={t}>
            <line x1="48" x2="588" y1={py(t)} y2={py(t)} stroke="#ececec" />
            <text x="40" y={py(t) + 3} textAnchor="end" className="tick-label">
              {yText(t)}
            </text>
          </g>
        ))}
        {ticks(x0, x1, 6).map((t) => (
          <text
            key={t}
            x={px(t)}
            y="244"
            textAnchor="middle"
            className="tick-label"
          >
            {xText(t)}
          </text>
        ))}
        <text x="588" y="259" textAnchor="end" className="tick-label">
          {x}
        </text>
        {marks.map((m) => (
          <g key={m.text}>
            <line
              x1={px(m.at)}
              x2={px(m.at)}
              y1="6"
              y2="226"
              stroke="#141414"
              strokeDasharray="3 4"
            />
            <text
              x={px(m.at) + (m.left ? -5 : 5)}
              y="14"
              textAnchor={m.left ? "end" : "start"}
              className="tick-label strong"
            >
              {m.text}
            </text>
          </g>
        ))}
        {series.map((s) => (
          <g key={s.name}>
            <path
              d={`M${s.points.map((p) => `${px(p[0]).toFixed(1)} ${py(p[1]).toFixed(1)}`).join("L")}`}
              fill="none"
              stroke={ink(s)}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {dots
              ? s.points.map((p) => (
                  <circle
                    key={p[0]}
                    cx={px(p[0]).toFixed(1)}
                    cy={py(p[1]).toFixed(1)}
                    r="4"
                    fill={ink(s)}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                ))
              : null}
          </g>
        ))}
        {on === null ? null : (
          <g pointerEvents="none">
            <line x1={px(on)} x2={px(on)} y1="20" y2="226" stroke={BLUE} />
            {series.map((s) => {
              const p = near(s, on);
              return (
                <circle
                  key={s.name}
                  cx={px(p[0])}
                  cy={py(p[1])}
                  r="4.5"
                  fill="#fff"
                  stroke={ink(s)}
                  strokeWidth="2"
                />
              );
            })}
          </g>
        )}
      </svg>
      <p className="plot-more">
        {on === null
          ? "Move across it to read it."
          : `${xText(on)} ${x}: ${series
              .map(
                (s) =>
                  `${series.length > 1 ? `${s.name} ` : ""}${yText(near(s, on)[1])}`,
              )
              .join(", ")}`}
      </p>
      {children ? <figcaption>{children}</figcaption> : null}
      <Numbers
        head={["", x, y]}
        rows={series.flatMap((s) =>
          s.points
            .filter(
              (_, i) => i % Math.max(1, Math.ceil(s.points.length / 24)) === 0,
            )
            .map((p) => [s.name, xText(p[0]), yText(p[1])]),
        )}
      />
    </figure>
  );
}

/* ---- early versions ---- */

export type Shot = {
  file: string;
  /** when it looked like this */
  when: string;
  text: string;
};

/** the same thing at different points in the build. drag to go through them */
export function Versions({
  shots,
  ratio,
  alt,
  children,
}: {
  shots: readonly Shot[];
  ratio: string;
  alt: string;
  children?: React.ReactNode;
}) {
  const [at, setAt] = useState(shots.length - 1);
  return (
    <figure className="versions">
      <div className="versions-view" style={{ aspectRatio: ratio }}>
        {shots.map((s, i) => (
          // biome-ignore lint/performance/noImgElement: already sized for the page
          <img
            key={s.file}
            src={`/images/projects/${s.file}`}
            alt={`${alt}, ${s.when}: ${s.text}`}
            aria-hidden={i !== at}
            loading="lazy"
            style={{ opacity: i === at ? 1 : 0 }}
          />
        ))}
      </div>
      <ol className="versions-steps">
        {shots.map((s, i) => (
          <li key={s.file}>
            <button
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
            >
              {s.when}
            </button>
          </li>
        ))}
      </ol>
      <figcaption>
        <span className="versions-text">{shots[at].text}</span>
        {children ? <> {children}</> : null}
      </figcaption>
    </figure>
  );
}
