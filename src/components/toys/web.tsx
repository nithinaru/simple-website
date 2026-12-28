import { useRef, useState } from "react";
import { HOLES } from "@/components/stories/weaver-parts";
import css from "./openers.module.css";
import { inSvg, still, useFrame } from "./use-frame";

/*
 * weaver: every thread is a file. tear one and it's a real hole from the
 * recorded run. the spider walks over, and the real patch goes through the
 * real checks before the thread is mended.
 */

const SPOKES = 10;
const RINGS = 5;
const MID = { x: 200, y: 150 };
// a hand-hung web isn't round, so every spoke has its own length
const REACH = [150, 172, 140, 158, 178, 150, 166, 142, 170, 156];

const knot = (spoke: number, ring: number) => {
  const s = ((spoke % SPOKES) + SPOKES) % SPOKES;
  const a = (s / SPOKES) * Math.PI * 2 + 0.16;
  const r = (REACH[s] * ring) / RINGS;
  return {
    x: MID.x + Math.cos(a) * r * 1.12,
    y: MID.y + Math.sin(a) * r * 0.86,
  };
};
type Thread = { a: P; b: P; mid: P };
type P = { x: number; y: number };
const THREADS: readonly Thread[] = Array.from(
  { length: SPOKES * RINGS },
  (_, i) => {
    const a = knot(i % SPOKES, Math.floor(i / SPOKES) + 1);
    const b = knot((i % SPOKES) + 1, Math.floor(i / SPOKES) + 1);
    // threads sag towards the middle
    const mid = {
      x: ((a.x + b.x) / 2) * 0.93 + MID.x * 0.07,
      y: ((a.y + b.y) / 2) * 0.93 + MID.y * 0.07,
    };
    return { a, b, mid };
  },
);
const at = (p: P) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
const LEGS = [-1, 1].flatMap((side) =>
  [0, 1, 2, 3].map((k) => ({ side, k, key: `${side}${k}` })),
);

export function Web({ mini }: { mini?: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [torn, setTorn] = useState<readonly number[]>([23]);
  const [mended, setMended] = useState(0);
  const [spider, setSpider] = useState({ ...MID, turn: 0, walk: 0 });
  const [pluck, setPluck] = useState({ i: -1, for: 0 });
  // how far through the checks the spider is. 0 is still walking
  const [stage, setStage] = useState(0);
  const busy = useRef(0);
  const idle = useRef(0);

  useFrame(
    svgRef,
    (dt) => {
      if (mini && !still()) {
        idle.current += dt;
        if (idle.current > 1.6 && !torn.length) {
          idle.current = 0;
          setTorn([(mended * 17 + 23) % THREADS.length]);
        }
      }
      if (pluck.for > 0) setPluck((p) => ({ ...p, for: p.for - dt }));
      const job = torn[0];
      const to = job === undefined ? MID : THREADS[job].mid;
      const dx = to.x - spider.x;
      const dy = to.y - spider.y;
      const far = Math.hypot(dx, dy);
      if (far > 3 && !still()) {
        const step = Math.min(far, dt * 170);
        setSpider({
          x: spider.x + (dx / far) * step,
          y: spider.y + (dy / far) * step,
          turn: (Math.atan2(dy, dx) * 180) / Math.PI + 90,
          walk: spider.walk + step,
        });
        return;
      }
      if (job === undefined) return;
      busy.current += dt;
      const step = Math.min(4, 1 + Math.floor(busy.current / 0.7));
      if (step !== stage) setStage(step);
      if (busy.current < 3.3 && !still()) return;
      busy.current = 0;
      setStage(0);
      setTorn((t) => t.slice(1));
      setMended((m) => m + 1);
      setPluck({ i: job, for: 0.7 });
    },
    true,
  );

  const tear = (i: number) =>
    setTorn((t) => (t.includes(i) || t.length > 7 ? t : [...t, i]));

  // the hole being fixed, or the last one that was
  const open = torn.length > 0;
  const job = HOLES[(open ? mended : mended + HOLES.length - 1) % HOLES.length];
  const fix = job.tries[job.tries.length - 1];
  const seen = open ? stage : 4;
  const tag = open ? THREADS[torn[0]].mid : null;

  return (
    <div data-shrink={mini ? "" : undefined}>
      <svg
        ref={svgRef}
        className="toy-svg toy-web"
        viewBox="0 0 400 300"
        role="img"
        aria-label="An orb web with a spider that mends any thread you tear"
        onPointerDown={(e) => {
          if (mini || !svgRef.current) return;
          const p = inSvg(svgRef.current, e);
          const near = THREADS.map((t, i) => ({
            i,
            d: Math.hypot(t.mid.x - p.x, t.mid.y - p.y),
          })).sort((a, b) => a.d - b.d)[0];
          if (near.d < 40) tear(near.i);
        }}
      >
        <g fill="none" stroke="#141414" strokeLinecap="round">
          {REACH.map((r, s) => (
            <path
              key={`${r}-${knot(s, 1).x}`}
              strokeWidth="1"
              d={`M${at(MID)}L${at(knot(s, RINGS + 0.5))}`}
            />
          ))}
          {THREADS.map((t, i) => {
            const gone = torn.includes(i);
            const wave =
              pluck.i === i && pluck.for > 0
                ? Math.sin(pluck.for * 60) * pluck.for * 12
                : 0;
            const m = { x: t.mid.x, y: t.mid.y + wave };
            const key = at(t.mid);
            if (!gone)
              return (
                <path
                  key={key}
                  strokeWidth={pluck.i === i && pluck.for > 0 ? 2.2 : 1.1}
                  stroke={
                    pluck.i === i && pluck.for > 0 ? "#1f4fff" : undefined
                  }
                  d={`M${at(t.a)}Q${at(m)} ${at(t.b)}`}
                />
              );
            // two loose ends, hanging
            const end = (p: P, k: number) =>
              `M${at(p)}q${((t.mid.x - p.x) * 0.3).toFixed(1)} ${(6 + k).toFixed(1)} ${((t.mid.x - p.x) * 0.45).toFixed(1)} ${(17 + k).toFixed(1)}`;
            return (
              <path
                key={key}
                strokeWidth="1.8"
                stroke="#c8432b"
                d={end(t.a, 0) + end(t.b, 4)}
              />
            );
          })}
        </g>
        <g
          transform={`translate(${spider.x.toFixed(1)} ${spider.y.toFixed(1)}) rotate(${spider.turn.toFixed(0)})`}
        >
          {LEGS.map(({ side, k, key }) => {
            const step = Math.sin(spider.walk * 0.35 + k * 1.9 + side) * 3;
            const y = -7 + k * 5;
            const out = [-14, -4, 5, 15][k] + step;
            return (
              <path
                key={key}
                fill="none"
                stroke="#141414"
                strokeWidth="1.6"
                strokeLinejoin="round"
                d={`M${side * 4} ${y}L${side * 14} ${(out - 6).toFixed(1)}L${side * 20} ${(out + 3).toFixed(1)}`}
              />
            );
          })}
          <ellipse cy="7" rx="7.5" ry="10" fill="#141414" />
          <circle cy="-6" r="5.4" fill="#141414" />
          <circle cx="-2" cy="-8" r="1.1" fill="#fff" />
          <circle cx="2" cy="-8" r="1.1" fill="#fff" />
        </g>
        {tag ? (
          <text
            x={Math.max(60, Math.min(340, tag.x))}
            y={tag.y > 150 ? tag.y + 34 : tag.y - 26}
            textAnchor="middle"
            className={css.leak}
          >
            {job.file}
          </text>
        ) : null}
      </svg>
      <div className={css.fix} data-mini={mini ? "" : undefined}>
        <p>
          <b>{job.file}</b> {job.hole}
        </p>
        <div className={css.code}>
          <code data-is="-">- {fix.diff[0].slice(1)}</code>
          <code data-is="+" data-off={seen < 1 ? "" : undefined}>
            + {fix.diff[fix.diff.length - 1].slice(1).trim()}
          </code>
        </div>
        <ul>
          {fix.checks.map(([text], i) => (
            <li key={text} data-on={seen > i + 1 ? "" : undefined}>
              {text[0].toUpperCase() + text.slice(1)}
            </li>
          ))}
        </ul>
      </div>
      {mini ? null : (
        <div className="toy-row">
          <button
            type="button"
            className="toy-do"
            onClick={() => tear((mended * 17 + torn.length * 7 + 23) % 50)}
          >
            Tear one
          </button>
          <output>
            {torn.length ? `${torn.length} torn` : `${mended} fixed`}
          </output>
        </div>
      )}
    </div>
  );
}
