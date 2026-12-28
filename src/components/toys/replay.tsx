import { useRef, useState } from "react";
import track from "@/utils/posetrack.json";
import { useFrame } from "./use-frame";

/*
 * player two: six real seconds. on the left the pose landmarks the tracker
 * found in the video, on the right a g1 drawn from the eight joint targets
 * the retargeter sent for that same tick.
 */

const KP = track.keypoints as ([number, number] | null)[][];
const CTRL = track.ctrl as number[][];
const FRONTAL = track.frontal as (number | null)[];
const N = KP.length;
const LIMIT = 35; // the judge's bar: shoulders no more than 35 deg off the camera plane
// the g1's own joint ranges, in the order the targets come in
const RANGE: [number, number][] = [
  [-3.0892, 2.6704],
  [-1.5882, 2.2515],
  [-2.618, 2.618],
  [-1.0472, 2.0944],
  [-3.0892, 2.6704],
  [-2.2515, 1.5882],
  [-2.618, 2.618],
  [-1.0472, 2.0944],
];

const P = {
  nose: 0,
  Lsh: 1,
  Rsh: 2,
  Lel: 3,
  Rel: 4,
  Lwr: 5,
  Rwr: 6,
  Lhip: 7,
  Rhip: 8,
  Lknee: 9,
  Rknee: 10,
  Lank: 11,
  Rank: 12,
};
const BONES: [number, number][] = [
  [P.Lsh, P.Rsh],
  [P.Lsh, P.Lel],
  [P.Lel, P.Lwr],
  [P.Rsh, P.Rel],
  [P.Rel, P.Rwr],
  [P.Lsh, P.Lhip],
  [P.Rsh, P.Rhip],
  [P.Lhip, P.Rhip],
  [P.Lhip, P.Lknee],
  [P.Lknee, P.Lank],
  [P.Rhip, P.Rknee],
  [P.Rknee, P.Rank],
];

// one box round the person for the whole clip, so the drawing doesn't jitter
const seen = KP.flat().filter(Boolean) as [number, number][];
const BOX = {
  x0: Math.min(...seen.map((p) => p[0])),
  x1: Math.max(...seen.map((p) => p[0])),
  y0: Math.min(...seen.map((p) => p[1])),
  y1: Math.max(...seen.map((p) => p[1])),
};
const SCALE = 250 / (BOX.y1 - BOX.y0);
const human = (p: [number, number]) => ({
  x: 150 + (p[0] - (BOX.x0 + BOX.x1) / 2) * SCALE * track.aspect,
  y: 55 + (p[1] - BOX.y0) * SCALE,
});

/* ---- the robot, from the g1's own link offsets ---- */

type V = [number, number, number];
type M = [V, V, V];
const I: M = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
const mul = (a: M, b: M): M =>
  a.map((r) =>
    [0, 1, 2].map((j) => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]),
  ) as M;
const on = (m: M, v: V): V =>
  m.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]) as V;
const rot = (axis: 0 | 1 | 2, a: number): M => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  if (axis === 0)
    return [
      [1, 0, 0],
      [0, c, -s],
      [0, s, c],
    ];
  if (axis === 1)
    return [
      [c, 0, s],
      [0, 1, 0],
      [-s, 0, c],
    ];
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1],
  ];
};

/**
 * shoulder, elbow and hand of one arm, walking the g1's real link offsets.
 * each body sits at a fixed place in its parent, then its joint turns it.
 */
function arm(side: 1 | -1, q: number[]): [V, V, V] {
  const [pitch, roll, yaw, elbow] = q;
  const step = (p: V, m: M, off: V, turn: M): [V, M] => [
    p.map((v, i) => v + on(m, off)[i]) as V,
    mul(m, turn),
  ];
  let [p, m] = step([0, 0, 0], I, [0.004, 0.1 * side, 0.248], rot(1, pitch));
  const shoulder = p;
  [p, m] = step(
    p,
    m,
    [0, 0.038 * side, -0.0138],
    mul(rot(0, -0.2786 * side), rot(0, roll)),
  );
  [p, m] = step(p, m, [0, 0.0062 * side, -0.1032], rot(2, yaw));
  [p, m] = step(p, m, [0.0158, 0, -0.0805], rot(1, elbow));
  const elbowAt = p;
  const hand = p.map((v, i) => v + on(m, [0.26, 0, -0.01])[i]) as V;
  return [shoulder, elbowAt, hand];
}
// seen from the front: screen right is the robot's left, screen up is up
const S = 300;
const robot = (v: V) => ({ x: 460 - v[1] * S, y: 258 - v[2] * S });
const SH = robot([0, 0, 0.248]).y; // where the shoulders land
const HIP = robot([0, 0, 0]).y;

const path = (pts: { x: number; y: number }[]) =>
  `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}`;

export function Replay({ mini }: { mini?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const [at, setAt] = useState(0);
  const [run, setRun] = useState(true);
  const clock = useRef(0);

  useFrame(ref, (dt) => {
    if (!dt || (!run && !mini)) return;
    clock.current = (clock.current + dt * 25) % N;
    setAt(Math.floor(clock.current));
  });

  const pose = KP[at];
  const q = CTRL[at];
  const left = arm(1, q.slice(0, 4));
  const right = arm(-1, q.slice(4));
  const turn = FRONTAL[at];
  const pinned = q.filter(
    (v, i) =>
      Math.abs(v - RANGE[i][0]) < 2e-3 || Math.abs(v - RANGE[i][1]) < 2e-3,
  ).length;
  const nose = pose[P.nose];
  const head = nose ? human(nose) : null;
  const ok = turn === null || turn <= LIMIT;

  const limb = (a: V, b: V) => {
    const p = robot(a);
    const r = robot(b);
    const deg = (Math.atan2(r.y - p.y, r.x - p.x) * 180) / Math.PI;
    return (
      <rect
        x={p.x}
        y={p.y - 9}
        width={Math.hypot(r.x - p.x, r.y - p.y)}
        height="18"
        rx="6"
        transform={`rotate(${deg.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})`}
      />
    );
  };

  return (
    <div>
      <svg
        ref={ref}
        className="toy-svg"
        viewBox="0 0 640 360"
        role="img"
        aria-label="A tracked person on the left, a simulated G1 humanoid copying the arms on the right"
      >
        {/* the person, as the tracker sees them */}
        <g
          fill="none"
          stroke="#141414"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {BONES.map(([a, b]) =>
            pose[a] && pose[b] ? (
              <path
                key={`${a}-${b}`}
                d={path([human(pose[a]), human(pose[b])])}
              />
            ) : null,
          )}
          {head ? <circle cx={head.x} cy={head.y - 12} r="20" /> : null}
        </g>
        {[P.Lwr, P.Rwr].map((j) =>
          pose[j] ? (
            <circle
              key={j}
              cx={human(pose[j]).x}
              cy={human(pose[j]).y}
              r="7"
              fill="#1f4fff"
            />
          ) : null,
        )}
        {/* the robot, drawn from the eight numbers */}
        <g
          fill="#fff"
          stroke="#141414"
          strokeWidth="3.5"
          strokeLinejoin="round"
        >
          <rect x="439" y={SH - 56} width="42" height="38" rx="12" />
          <path
            d={`M442 ${SH - 14}h36l6 ${HIP - SH + 14}h-48z`}
            strokeLinejoin="round"
          />
          <rect x="446" y={HIP} width="12" height="62" rx="4" />
          <rect x="462" y={HIP} width="12" height="62" rx="4" />
          {limb(left[0], left[1])}
          {limb(left[1], left[2])}
          {limb(right[0], right[1])}
          {limb(right[1], right[2])}
          {[left, right].map((a, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: two arms, fixed
            <circle key={i} cx={robot(a[1]).x} cy={robot(a[1]).y} r="7" />
          ))}
        </g>
        {[left, right].map((a, i) => (
          <circle
            // biome-ignore lint/suspicious/noArrayIndexKey: two arms, fixed
            key={i}
            cx={robot(a[2]).x}
            cy={robot(a[2]).y}
            r="7"
            fill="#1f4fff"
          />
        ))}
        {mini ? null : (
          <g className="toy-num" style={{ fontSize: 15 }} textAnchor="middle">
            <text x="150" y="346">
              the video
            </text>
            <text x="460" y="346">
              the robot
            </text>
          </g>
        )}
      </svg>
      {mini ? null : (
        <>
          <div className="toy-row">
            <button
              type="button"
              className="toy-do"
              onClick={() => setRun(!run)}
            >
              {run ? "stop" : "play"}
            </button>
            <output data-ok={ok}>
              shoulders turned {turn === null ? "?" : turn.toFixed(1)}&deg;,
              limit {LIMIT}&deg;
            </output>
            <output>
              {pinned} of 8 joints pinned at the robot&rsquo;s own limit
            </output>
          </div>
          <label className="toy-range">
            <input
              type="range"
              min={0}
              max={N - 1}
              value={at}
              aria-label="Go through the six seconds"
              aria-valuetext={`${(at / 25).toFixed(1)} seconds`}
              onChange={(e) => {
                setRun(false);
                clock.current = Number(e.target.value);
                setAt(Number(e.target.value));
              }}
            />
            <span style={{ minWidth: "4em", textAlign: "right" }}>
              {(at / 25).toFixed(2)} s
            </span>
          </label>
        </>
      )}
    </div>
  );
}
