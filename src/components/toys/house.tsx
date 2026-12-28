import { useRef, useState } from "react";
import { sized, still, useFrame } from "./use-frame";

/*
 * a house that only exists where somebody took a photo. each friend's photos
 * fly to where they were standing, and that room gets built around them. it's
 * a tiny bit of real 3d, so you can turn it.
 */

type P3 = [x: number, y: number, z: number];

const INK = "#141414";
const BLUE = "#1f4fff";
const FAINT = "#c4c4c4";
const WALL = 1.15;
const TILT = 0.58;

const ROOMS = [
  { name: "living room", where: "in the living room", x: [-2, 0], z: [0, 1.6] },
  { name: "kitchen", where: "in the kitchen", x: [-2, 0], z: [-1.6, 0] },
  { name: "stairs", where: "on the stairs", x: [0, 2], z: [-1.6, 0] },
  { name: "bedroom", where: "in the bedroom", x: [0, 2], z: [0, 1.6] },
];

type Block = { room: number; at: P3; size: P3; tone: string };
const box = (
  room: number,
  x: number,
  z: number,
  w: number,
  h: number,
  d: number,
  tone = "#fff",
  y = 0,
): Block => ({ room, at: [x, y, z], size: [w, h, d], tone });

const BLOCKS: Block[] = [
  // sofa, back and seat, and a low table
  box(0, -1.85, 0.28, 0.42, 0.28, 1.02, "#e3e3e3"),
  box(0, -1.95, 0.28, 0.14, 0.56, 1.02, "#cfcfcf"),
  box(0, -1.05, 0.55, 0.5, 0.18, 0.46),
  // worktop along two walls, and a fridge
  box(1, -1.92, -1.52, 1.3, 0.42, 0.34, "#e3e3e3"),
  box(1, -1.92, -1.18, 0.34, 0.42, 0.66, "#e3e3e3"),
  box(1, -0.56, -1.52, 0.4, 0.9, 0.36, "#cfcfcf"),
  // five steps up to nowhere
  ...[0, 1, 2, 3, 4].map((i) =>
    box(2, 0.35 + i * 0.3, -1.52, 0.3, 0.2 * (i + 1), 0.62, "#efefef"),
  ),
  // bed and pillow
  box(3, 0.72, 0.62, 1.16, 0.26, 0.78, "#e3e3e3"),
  box(3, 1.55, 0.7, 0.28, 0.1, 0.62, "#fff", 0.26),
];

/** who stood where. the names are the ones in the prototype */
const PEOPLE = [
  {
    name: "you",
    photos: [
      { room: 0, x: -0.75, z: 1.2 },
      { room: 1, x: -1.15, z: -0.7 },
    ],
  },
  {
    name: "maya",
    photos: [
      { room: 0, x: -1.25, z: 0.3 },
      { room: 0, x: -0.35, z: 0.55 },
    ],
  },
  {
    name: "theo",
    photos: [
      { room: 1, x: -0.4, z: -0.55 },
      { room: 2, x: 0.7, z: -0.5 },
    ],
  },
  { name: "ines", photos: [{ room: 3, x: 0.42, z: 1.15 }] },
];
const SHOTS = PEOPLE.flatMap((p, who) =>
  p.photos.map((at, i) => ({ ...at, who, wait: i * 0.35 })),
);
const FLIGHT = 0.9;

const ease = (t: number) => 1 - (1 - t) ** 3;
const clamp = (n: number) => Math.max(0, Math.min(1, n));
/** the same wobble every time, or the lines would fizz as it turns */
const jig = (n: number) => {
  const s = Math.sin(n * 91.7) * 4381.3;
  return (s - Math.floor(s) - 0.5) * 2;
};

export function House({ mini }: { mini?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLCanvasElement>(null);
  const [here, setHere] = useState([true, false, false, false]);
  const [turn, setTurn] = useState(38);
  const [held, setHeld] = useState(false);
  const live = useRef({
    clock: 0,
    yaw: 38,
    air: SHOTS.map(() => 0),
    built: ROOMS.map(() => 0),
    dragX: 0,
    down: false,
  });

  useFrame(
    wrap,
    (dt) => {
      const canvas = paper.current;
      if (!canvas) return;
      const s = live.current;
      const rest = still();
      s.clock += dt;
      const beat = s.clock % 9;
      const on = mini
        ? PEOPLE.map((_, i) => rest || (beat > 0.2 + i * 1.25 && beat < 8.3))
        : here;
      if (!rest && !s.down && (mini || !held)) s.yaw += dt * (mini ? 13 : 5);
      if (held) s.yaw = turn;

      SHOTS.forEach((shot, i) => {
        const to = on[shot.who] ? FLIGHT + shot.wait : 0;
        s.air[i] = rest
          ? to
          : s.air[i] < to
            ? Math.min(to, s.air[i] + dt)
            : Math.max(to, s.air[i] - dt * 2.4);
      });
      const landed = SHOTS.map((shot, i) =>
        clamp((s.air[i] - shot.wait) / FLIGHT),
      );
      ROOMS.forEach((_, r) => {
        const seen = SHOTS.some((p, i) => p.room === r && landed[i] === 1);
        s.built[r] = rest
          ? Number(seen)
          : clamp(s.built[r] + (seen ? dt * 1.3 : -dt * 2.6));
      });

      const { ctx, w, h } = sized(canvas);
      if (!ctx || !w) return;
      ctx.clearRect(0, 0, w, h);
      const size = Math.min(w / 5.7, h / 4.35);
      const a = (s.yaw * Math.PI) / 180;
      const [sin, cos] = [Math.sin(a), Math.cos(a)];
      const deep = (x: number, z: number) => x * sin + z * cos;
      const flat = ([x, y, z]: P3): [number, number] => [
        w / 2 + (x * cos - z * sin) * size,
        h * 0.6 +
          deep(x, z) * size * Math.sin(TILT) -
          y * size * Math.cos(TILT),
      ];
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      /** a pencil never goes over the same line twice the same way */
      const line = (
        from: P3,
        to: P3,
        id: number,
        ink = INK,
        thick = 1.1,
        dash: number[] = [],
      ) => {
        const [ax, ay] = flat(from);
        const [bx, by] = flat(to);
        ctx.strokeStyle = ink;
        ctx.lineWidth = thick;
        ctx.setLineDash(dash);
        for (const k of dash.length ? [0] : [0, 1]) {
          const j = (n: number) => jig(id * 7 + k * 31 + n) * 0.9;
          ctx.beginPath();
          ctx.moveTo(ax + j(1), ay + j(2));
          ctx.quadraticCurveTo(
            (ax + bx) / 2 + j(3) * 1.6,
            (ay + by) / 2 + j(4) * 1.6,
            bx + j(5),
            by + j(6),
          );
          ctx.stroke();
        }
        ctx.setLineDash([]);
      };
      const face = (pts: P3[], tone: string, id: number, ink = INK) => {
        ctx.beginPath();
        pts.forEach((p, i) => {
          const [x, y] = flat(p);
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = tone;
        ctx.fill();
        pts.forEach((p, i) => {
          line(p, pts[(i + 1) % pts.length], id + i, ink);
        });
      };

      // floors first, dotted until someone's been in
      ROOMS.forEach(({ x, z, name }, r) => {
        const grown = ease(s.built[r]);
        const pts: P3[] = [
          [x[0], 0, z[0]],
          [x[1], 0, z[0]],
          [x[1], 0, z[1]],
          [x[0], 0, z[1]],
        ];
        if (grown > 0) {
          face(pts, "#fafafa", r * 40 + 1);
          for (let i = 1; i < 6; i++) {
            const at = z[0] + ((z[1] - z[0]) * i) / 6;
            line([x[0], 0, at], [x[1], 0, at], r * 40 + 10 + i, "#e2e2e2", 0.8);
          }
        } else {
          pts.forEach((p, i) => {
            line(p, pts[(i + 1) % 4], i, FAINT, 1.2, [4, 5]);
          });
          const [tx, ty] = flat([(x[0] + x[1]) / 2, 0, (z[0] + z[1]) / 2]);
          ctx.fillStyle = "#8a8a8a";
          ctx.font = `${mini ? 11 : 12}px ui-monospace, monospace`;
          ctx.textAlign = "center";
          ctx.fillText(mini ? "?" : `${name}?`, tx, ty + 4);
        }
      });

      // the two walls on the far side. the near ones would only be in the way
      ROOMS.forEach(({ x, z }, r) => {
        const tall = WALL * ease(s.built[r]);
        if (tall < 0.02) return;
        const outX = x[0] < 0 ? -2 : 2;
        const outZ = z[0] < 0 ? -1.6 : 1.6;
        const wall = (from: P3, to: P3, id: number) => {
          const up = (p: P3, y: number): P3 => [p[0], y, p[2]];
          face([from, to, up(to, tall), up(from, tall)], "#f3f3f3", id);
          const mix = (k: number, y: number): P3 => [
            from[0] + (to[0] - from[0]) * k,
            y * tall,
            from[2] + (to[2] - from[2]) * k,
          ];
          face(
            [
              mix(0.36, 0.45),
              mix(0.64, 0.45),
              mix(0.64, 0.82),
              mix(0.36, 0.82),
            ],
            "#fff",
            id + 5,
          );
          line(mix(0.5, 0.45), mix(0.5, 0.82), id + 10);
        };
        if (deep(outX, 0) < 0)
          wall([outX, 0, z[0]], [outX, 0, z[1]], r * 40 + 200);
        if (deep(0, outZ) < 0)
          wall([x[0], 0, outZ], [x[1], 0, outZ], r * 40 + 220);
      });

      // everything standing up, furthest first
      const queue: { far: number; draw: () => void }[] = [];
      const inner = (from: P3, to: P3, r: number[], id: number) => {
        const tall = 0.34 * ease(Math.max(...r.map((i) => s.built[i])));
        if (tall < 0.01) return;
        queue.push({
          far: deep((from[0] + to[0]) / 2, (from[2] + to[2]) / 2),
          draw: () =>
            face(
              [from, to, [to[0], tall, to[2]], [from[0], tall, from[2]]],
              "#fff",
              id,
            ),
        });
      };
      // low walls between rooms, with a doorway in each
      inner([-2, 0, 0], [-0.75, 0, 0], [0, 1], 400);
      inner([0.75, 0, 0], [2, 0, 0], [2, 3], 410);
      inner([0, 0, -1.6], [0, 0, -0.75], [1, 2], 420);
      inner([0, 0, 0.85], [0, 0, 1.6], [0, 3], 430);

      BLOCKS.forEach(({ room, at: [x, y, z], size: [bw, bh, bd], tone }, n) => {
        const k = ease(clamp(s.built[room] * 1.8 - 0.8));
        if (k < 0.02) return;
        const [y0, y1] = [y * k, (y + bh) * k];
        const [x1, z1] = [x + bw, z + bd];
        const id = 500 + n * 20;
        queue.push({
          far: deep(x + bw / 2, z + bd / 2) + y * 0.01,
          draw: () => {
            const sx = sin > 0 ? x1 : x;
            const sz = cos > 0 ? z1 : z;
            face(
              [
                [sx, y0, z],
                [sx, y0, z1],
                [sx, y1, z1],
                [sx, y1, z],
              ],
              tone,
              id,
            );
            face(
              [
                [x, y0, sz],
                [x1, y0, sz],
                [x1, y1, sz],
                [x, y1, sz],
              ],
              tone,
              id + 4,
            );
            face(
              [
                [x, y1, z],
                [x1, y1, z],
                [x1, y1, z1],
                [x, y1, z1],
              ],
              "#fff",
              id + 8,
            );
          },
        });
      });

      // the people, cut out of card and stood where they took it
      SHOTS.forEach((shot, i) => {
        const up = ease(clamp(s.built[shot.room] * 1.5 - 0.5));
        if (landed[i] < 1 || up < 0.02) return;
        queue.push({
          far: deep(shot.x, shot.z),
          draw: () => {
            const [px, py] = flat([shot.x, 0, shot.z]);
            const u = size * 0.74 * up;
            ctx.beginPath();
            ctx.ellipse(px, py, u * 0.2, u * 0.08, 0, 0, 7);
            ctx.fillStyle = "#d9d9d9";
            ctx.fill();
            const body = () => {
              ctx.beginPath();
              ctx.moveTo(px - u * 0.13, py);
              ctx.quadraticCurveTo(
                px - u * 0.2,
                py - u * 0.62,
                px,
                py - u * 0.62,
              );
              ctx.quadraticCurveTo(
                px + u * 0.2,
                py - u * 0.62,
                px + u * 0.13,
                py,
              );
              ctx.closePath();
              ctx.moveTo(px + u * 0.13, py - u * 0.76);
              ctx.arc(px, py - u * 0.76, u * 0.13, 0, 7);
            };
            body();
            ctx.strokeStyle = "#fff";
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.fillStyle = BLUE;
            ctx.fill();
          },
        });
      });
      queue.sort((p, q) => p.far - q.far);
      for (const { draw } of queue) draw();

      // the roof only goes on when every room's there
      const done = ease(Math.min(...s.built));
      if (done > 0) {
        const up = WALL + 0.35 * (1 - done);
        const [ex, ez, ry] = [2.15, 1.75, up + 0.85];
        const edge = (p: P3, q: P3, id: number) => {
          ctx.globalAlpha = done;
          line(p, q, id, INK, 1.2);
          ctx.globalAlpha = 1;
        };
        for (const x of [-ex, ex]) {
          edge([x, up, -ez], [x, ry, 0], 900 + x);
          edge([x, up, ez], [x, ry, 0], 910 + x);
        }
        edge([-ex, ry, 0], [ex, ry, 0], 920);
        edge([-ex, up, -ez], [ex, up, -ez], 930);
        edge([-ex, up, ez], [ex, up, ez], 940);
      }

      // photos on their way in
      SHOTS.forEach((shot, i) => {
        const t = landed[i];
        if (t <= 0 || t >= 1) return;
        const k = t * t * (3 - 2 * t);
        const [tx, ty] = flat([shot.x, 0.4, shot.z]);
        const fx = i % 2 ? w * 0.93 : w * 0.07;
        const x = fx + (tx - fx) * k;
        const y =
          h * 0.12 + (ty - h * 0.12) * k - Math.sin(k * 3.14) * h * 0.08;
        const u = size * (0.62 - 0.3 * k);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(jig(i + 3) * 0.5 * (1 - k));
        ctx.fillStyle = "#fff";
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.2;
        ctx.fillRect(-u / 2, -u * 0.6, u, u * 1.2);
        ctx.strokeRect(-u / 2, -u * 0.6, u, u * 1.2);
        ctx.fillStyle = BLUE;
        ctx.fillRect(-u * 0.4, -u * 0.5, u * 0.8, u * 0.78);
        ctx.restore();
      });
    },
    !mini,
  );

  const taken = SHOTS.filter((s) => here[s.who]);
  const missing = ROOMS.filter((_, r) => !taken.some((s) => s.room === r));
  const hold = () => {
    setTurn(((live.current.yaw % 360) + 360) % 360);
    setHeld(true);
  };

  return (
    <div ref={wrap}>
      <canvas
        ref={paper}
        className={mini ? undefined : "toy-grab"}
        style={{
          display: "block",
          width: "100%",
          aspectRatio: "5 / 4",
          touchAction: mini ? undefined : "pan-y",
        }}
        role="img"
        aria-label="A small drawn house, cut open. Rooms appear where someone took a photo."
        onPointerDown={(e) => {
          if (mini) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          live.current.down = true;
          live.current.dragX = e.clientX;
          hold();
        }}
        onPointerMove={(e) => {
          const s = live.current;
          if (!s.down) return;
          const by = e.clientX - s.dragX;
          s.dragX = e.clientX;
          setTurn((t) => (t - by * 0.6 + 720) % 360);
        }}
        onPointerUp={() => {
          live.current.down = false;
        }}
        onPointerCancel={() => {
          live.current.down = false;
        }}
      />
      {mini ? null : (
        <>
          <div className="toy-steps">
            {PEOPLE.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={here[i]}
                onClick={() => setHere(here.map((v, j) => (j === i ? !v : v)))}
              >
                {p.name}
              </button>
            ))}
          </div>
          <label className="toy-range">
            <span>turn it</span>
            <input
              type="range"
              min="0"
              max="360"
              value={Math.round(turn)}
              onChange={(e) => {
                setTurn(Number(e.target.value));
                setHeld(true);
              }}
            />
          </label>
          <div className="toy-row" style={{ minHeight: "2.8em" }}>
            <output data-ok={missing.length ? undefined : true}>
              {missing.length === 4
                ? "no photos, no house."
                : missing.length
                  ? `${taken.length} ${taken.length === 1 ? "photo" : "photos"}, ${4 - missing.length} of 4 rooms. nobody took one ${missing.map((m) => m.where).join(" or ")}.`
                  : `${taken.length} photos, and that's the whole house.`}
            </output>
          </div>
        </>
      )}
    </div>
  );
}
