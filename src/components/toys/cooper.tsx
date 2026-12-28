import { useEffect, useRef, useState } from "react";
import { sized, still, useFrame } from "./use-frame";

/*
 * d.b. cooper: a map he keeps jumping onto. every landing is a draw from the
 * real two million (see public/images/projects/landings.json), in km east and
 * north of the middle of the search area.
 */

const WEST = -23;
const EAST = 10;
const SOUTH = -21;
const NORTH = 27;
// the likeliest square mile, and its size
const BEST = { x: -6.67, y: 5.61, mile: 1.609 };
const TOWNS: [string, number, number, "left" | "right"][] = [
  ["Battle Ground", -2.62, -2.07, "left"],
  ["Woodland", -19.11, 11.32, "left"],
  ["Ariel", -5.49, 17.46, "left"],
  ["Amboy", 3.98, 12.47, "left"],
  ["Ridgefield", -18.91, 1.86, "left"],
  ["Vancouver", -13.56, -18.82, "left"],
];
const FALL = 1.5; // seconds under the parachute

type Jump = { x: number; y: number; age: number };

let landings: Promise<number[]> | null = null;
const load = () => {
  landings ??= fetch("/images/projects/landings.json").then((r) => r.json());
  return landings;
};

export function Cooper({ mini }: { mini?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spots = useRef<number[]>([]);
  const sim = useRef({ queue: 0, used: 0, next: 0, falling: [] as Jump[] });
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    load().then((all) => {
      if (!live) return;
      spots.current = all;
      setReady(true);
      // a map with nobody on it doesn't say much, so a few have gone already
      sim.current.used = mini ? 300 : 160;
      setCount(sim.current.used);
    });
    return () => {
      live = false;
    };
  }, [mini]);

  const draw = (dt: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { ctx, w, h } = sized(canvas);
    if (!ctx) return;
    const s = sim.current;
    const all = spots.current;
    const total = all.length / 2;
    const px = (x: number) => ((x - WEST) / (EAST - WEST)) * w;
    const py = (y: number) => ((NORTH - y) / (NORTH - SOUTH)) * h;
    const km = w / (EAST - WEST);

    if (mini) s.queue = Math.max(s.queue, 1);
    s.next -= dt;
    const waiting = s.falling.length;
    if (s.queue > 0 && s.next <= 0 && s.used + waiting < total) {
      // a big batch pours out, a single jump just goes
      const out = s.queue > 200 ? 14 : s.queue > 20 ? 3 : 1;
      for (let i = 0; i < out && s.used + s.falling.length < total; i++) {
        const k = s.used + s.falling.length;
        s.falling.push({ x: all[k * 2], y: all[k * 2 + 1], age: -i * 0.03 });
        s.queue--;
      }
      s.next = mini ? 0.35 : 0.05;
    }
    for (const j of s.falling) j.age += dt;
    const down = s.falling.filter((j) => j.age >= FALL).length;
    if (down) {
      s.used += down;
      s.falling = s.falling.filter((j) => j.age < FALL);
      if (!mini) setCount(s.used);
    }

    ctx.clearRect(0, 0, w, h);
    // a surveyor's grid, five km to the square
    ctx.strokeStyle = "#ececec";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -20; x <= EAST; x += 5) {
      ctx.moveTo(px(x), 0);
      ctx.lineTo(px(x), h);
    }
    for (let y = -20; y <= NORTH; y += 5) {
      ctx.moveTo(0, py(y));
      ctx.lineTo(w, py(y));
    }
    ctx.stroke();

    ctx.fillStyle = "rgba(200, 67, 43, 0.72)";
    const r = mini ? 1.6 : 2.2;
    for (let i = 0; i < s.used; i++) {
      const x = px(all[i * 2]);
      const y = py(all[i * 2 + 1]);
      ctx.fillRect(x - r / 2, y - r / 2, r, r);
    }

    if (!mini) {
      ctx.font = "10px 'Necto Mono', monospace";
      ctx.fillStyle = "#141414";
      for (const [name, x, y, side] of TOWNS) {
        ctx.textAlign = side === "left" ? "left" : "right";
        ctx.beginPath();
        ctx.arc(px(x), py(y), 2, 0, 7);
        ctx.fill();
        ctx.fillText(name, px(x) + 6, py(y) + 3);
      }
    }

    // the likeliest square mile, selected
    const size = BEST.mile * km;
    const bx = px(BEST.x) - size / 2;
    const by = py(BEST.y) - size / 2;
    ctx.strokeStyle = "#1f4fff";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(bx, by, size, size);
    if (!mini) {
      ctx.fillStyle = "#fff";
      for (const [x, y] of [
        [bx, by],
        [bx + size, by],
        [bx, by + size],
        [bx + size, by + size],
      ]) {
        ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
        ctx.strokeRect(x - 2.5, y - 2.5, 5, 5);
      }
      ctx.font = "9px 'Necto Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillStyle = "#1f4fff";
      ctx.fillRect(bx + size + 7, by - 1, 47, 14);
      ctx.fillStyle = "#fff";
      ctx.fillText("1 sq mi", bx + size + 11, by + 9);
    }

    // whoever's still in the air
    ctx.strokeStyle = "#141414";
    ctx.lineWidth = 1.1;
    for (const j of s.falling) {
      if (j.age < 0) continue;
      const left = 1 - j.age / FALL;
      const x = px(j.x) + Math.sin(j.age * 5 + j.x) * 5 * left;
      const y = py(j.y) - left * (mini ? 60 : 130);
      ctx.beginPath();
      ctx.arc(x, y - 8, 6, Math.PI, 0);
      ctx.closePath();
      ctx.moveTo(x - 6, y - 8);
      ctx.lineTo(x, y);
      ctx.lineTo(x + 6, y - 8);
      ctx.stroke();
    }
  };

  useFrame(canvasRef, draw);
  // with nothing moving, it only needs drawing when there are more to show
  useEffect(() => {
    if (still()) draw(0);
  });

  const jump = (n: number) => {
    const s = sim.current;
    if (still()) {
      s.used = Math.min(spots.current.length / 2, s.used + n);
      setCount(s.used);
    } else s.queue += n;
  };

  const canvas = (
    <canvas
      ref={canvasRef}
      className="toy-map"
      role="img"
      aria-label="Map of simulated landings between Woodland and Battle Ground, Washington"
    />
  );
  if (mini) return canvas;
  return (
    <div className="toy-cooper">
      {canvas}
      <div className="toy-row">
        <button
          type="button"
          className="toy-do"
          disabled={!ready}
          onClick={() => jump(1)}
        >
          jump
        </button>
        <button
          type="button"
          className="toy-do"
          disabled={!ready}
          onClick={() => jump(100)}
        >
          jump 100 times
        </button>
        <button
          type="button"
          className="toy-do"
          disabled={!ready}
          onClick={() => jump(2400)}
        >
          jump until it&rsquo;s obvious
        </button>
        <output>{count.toLocaleString("en-US")} landed</output>
      </div>
    </div>
  );
}
