import { useRef, useState } from "react";
import { POSE } from "./pose";
import { inSvg, useFrame } from "./use-frame";

/*
 * player two: a person on the left, a robot copying on the right. it plays
 * one real clip's tracking until you take a hand, then you're player one.
 */

type P = { x: number; y: number };
const J = { nose: 0, sl: 1, sr: 2, el: 3, er: 4, wl: 5, wr: 6, hl: 7, hr: 8 };

const at = (frame: number): P[] => {
  const n = POSE.length - 1;
  // there and back, so it never jumps
  const f = Math.abs(((frame + n) % (n * 2)) - n);
  const i = Math.min(n - 1, Math.floor(f));
  const k = f - i;
  return Array.from({ length: 13 }, (_, j) => ({
    x: POSE[i][j * 2] * (1 - k) + POSE[i + 1][j * 2] * k,
    y: POSE[i][j * 2 + 1] * (1 - k) + POSE[i + 1][j * 2 + 1] * k,
  }));
};
const gap = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);

/** shoulder, hand and two bone lengths: where the elbow has to be */
const bend = (s: P, want: P, side: number, up = 118, low = 122) => {
  const far = Math.min(up + low - 2, Math.max(26, gap(s, want)));
  const a = Math.atan2(want.y - s.y, want.x - s.x);
  const c = (up * up + far * far - low * low) / (2 * up * far);
  const turn = Math.acos(Math.min(1, Math.max(-1, c))) * side;
  return {
    elbow: {
      x: s.x + Math.cos(a + turn) * up,
      y: s.y + Math.sin(a + turn) * up,
    },
    hand: { x: s.x + Math.cos(a) * far, y: s.y + Math.sin(a) * far },
  };
};

const line = (...p: P[]) =>
  `M${p.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join("L")}`;

export function Mirror({ mini }: { mini?: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [you, setYou] = useState(() => at(8));
  const [robot, setRobot] = useState(() => at(8));
  const clock = useRef(8);
  const hands = useRef<{ l: P; r: P } | null>(null);
  const held = useRef<"l" | "r" | null>(null);
  const trail = useRef<P[][]>([]);
  const [yours, setYours] = useState(false);

  useFrame(svgRef, (dt) => {
    if (!dt) return;
    clock.current += dt * 10;
    const pose = at(hands.current ? 8 : clock.current);
    if (hands.current) {
      const l = bend(pose[J.sl], hands.current.l, 1);
      const r = bend(pose[J.sr], hands.current.r, -1);
      pose[J.el] = l.elbow;
      pose[J.wl] = l.hand;
      pose[J.er] = r.elbow;
      pose[J.wr] = r.hand;
    }
    setYou(pose);
    // slowed right down so you can see it. the real lag is 20 ms
    trail.current.push(pose);
    if (trail.current.length > 9) trail.current.shift();
    setRobot(trail.current[0]);
  });

  const grab = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const here = inSvg(svgRef.current, e);
    if (!hands.current) hands.current = { l: you[J.wl], r: you[J.wr] };
    held.current ??= gap(here, you[J.wl]) < gap(here, you[J.wr]) ? "l" : "r";
    hands.current = { ...hands.current, [held.current]: here };
  };

  // filmed at an angle, so stand them up straight: hips go under shoulders
  const body = (p: P[]) => {
    const mid = (p[J.sl].x + p[J.sr].x) / 2;
    const y = p[J.sl].y + (p[J.hl].y - p[J.sl].y) * 0.68;
    const side = Math.sign(p[J.sr].x - p[J.sl].x) || 1;
    return line(
      p[J.sl],
      p[J.sr],
      { x: mid + side * 46, y },
      { x: mid - side * 46, y },
      p[J.sl],
    );
  };
  const limbs = [
    [J.sl, J.el, J.wl],
    [J.sr, J.er, J.wr],
  ];

  return (
    <div>
      <svg
        ref={svgRef}
        className="toy-svg toy-mirror"
        viewBox="-250 70 1000 700"
        role="img"
        aria-label="A stick figure lifting its arms, and a robot doing the same beside it"
        onPointerDown={(e) => {
          if (mini) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setYours(true);
          grab(e);
        }}
        onPointerMove={(e) => held.current && grab(e)}
        onPointerUp={() => {
          held.current = null;
        }}
        onPointerCancel={() => {
          held.current = null;
        }}
      >
        {/* you */}
        <g
          fill="none"
          stroke="#141414"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx={you[0].x} cy={you[0].y - 18} r="44" fill="#fff" />
          <path d={body(you)} />
          {limbs.map((l) => (
            <path key={l[0]} d={line(...l.map((j) => you[j]))} />
          ))}
        </g>
        {[J.wl, J.wr].map((j) => (
          <circle
            key={j}
            cx={you[j].x}
            cy={you[j].y}
            r={mini ? 15 : 21}
            fill="#1f4fff"
          />
        ))}
        {/* player two */}
        <g
          transform="translate(490 0)"
          fill="#fff"
          stroke="#141414"
          strokeWidth="6"
          strokeLinejoin="round"
        >
          <rect
            x={robot[0].x - 36}
            y={robot[0].y - 66}
            width="72"
            height="84"
            rx="22"
          />
          <rect
            x={robot[0].x - 25}
            y={robot[0].y - 40}
            width="50"
            height="26"
            rx="9"
            fill="#141414"
          />
          <path d={body(robot)} />
          {limbs.map((l) =>
            [0, 1].map((k) => {
              const a = robot[l[k]];
              const b = robot[l[k + 1]];
              const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
              return (
                <rect
                  key={`${l[0]}-${k}`}
                  x={a.x}
                  y={a.y - 15}
                  width={gap(a, b)}
                  height="30"
                  rx="9"
                  transform={`rotate(${deg.toFixed(1)} ${a.x.toFixed(1)} ${a.y.toFixed(1)})`}
                />
              );
            }),
          )}
          {limbs.flat().map((j) => (
            <circle key={j} cx={robot[j].x} cy={robot[j].y} r="14" />
          ))}
        </g>
        {mini ? null : (
          <g className="toy-num" style={{ fontSize: 24 }} textAnchor="middle">
            <text x="0" y="755">
              {yours ? "you" : "player one"}
            </text>
            <text x="490" y="755">
              player two
            </text>
          </g>
        )}
      </svg>
      {mini || !yours ? null : (
        <div className="toy-row">
          <button
            type="button"
            className="toy-do"
            onClick={() => {
              hands.current = null;
              setYours(false);
            }}
          >
            back to the real clip
          </button>
        </div>
      )}
    </div>
  );
}
