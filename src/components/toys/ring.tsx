import { useRef, useState } from "react";
import { WAVES } from "../stories/etch-data";
import { sized, still, useFrame } from "./use-frame";

/*
 * etch's waveform light, taken apart. a line of real sound bends into a ring,
 * then seven of those rings walk from the tip of the cone to its mouth.
 * the cone's shape and colours are the app's own.
 */

const INKS = [
  [255, 43, 31],
  [255, 65, 31],
  [255, 138, 0],
  [255, 168, 0],
  [255, 211, 43],
  [136, 249, 97],
  [43, 224, 237],
  [52, 172, 255],
  [71, 123, 255],
];
const RINGS = 7;
const STEPS = [
  { at: 0, name: "The sound" },
  { at: 0.5, name: "A ring" },
  { at: 1, name: "Seven rings" },
] as const;

const ease = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** how wide the cone is at s, from its tip (0) to its mouth (1) */
const wide = (s: number) =>
  0.035 +
  0.3 * Math.min(s / 0.2, 1) ** 1.4 +
  0.16 * ease(0.18, 0.45, s) +
  0.12 * ease(0.45, 0.65, s) +
  0.17 * ease(0.62, 1, s);
const ink = (s: number, a: number) => {
  const x = Math.min(0.999, Math.max(0, s)) * (INKS.length - 1);
  const i = Math.floor(x);
  const c = INKS[i].map((v, k) =>
    Math.round(v + (INKS[i + 1][k] - v) * (x - i)),
  );
  return `rgba(${c.join(",")},${a.toFixed(3)})`;
};

export function Ring() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [to, setTo] = useState(1);
  const now = useRef({ u: 1, t: 0 });

  useFrame(
    canvas,
    (dt) => {
      if (!canvas.current) return;
      const { ctx, w, h, fresh } = sized(canvas.current);
      if (!ctx) return;
      const calm = still();
      const me = now.current;
      me.u = calm ? to : me.u + (to - me.u) * Math.min(1, dt * 7);
      if (!calm) me.t += dt;

      const bend = ease(0, 0.5, me.u);
      const cone = ease(0.5, 1, me.u);
      ctx.globalCompositeOperation = "source-over";
      // the shutter stays open a little, so each ring smears into the next
      ctx.fillStyle =
        fresh || calm ? "#050506" : `rgba(5,5,6,${0.5 - 0.38 * cone})`;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1.5 - cone * 0.5;

      const wave = WAVES[Math.floor(me.t / 0.8) % WAVES.length];
      const size = Math.min(h * 0.55, w * 0.42);
      for (let r = 0; r < RINGS; r++) {
        // ring 0 is the one you bent. the rest turn up with the cone
        const seen = r ? cone : 1;
        if (seen < 0.02) continue;
        const walk = (r / RINGS + 0.62 + me.t * 0.13) % 1;
        const s = r ? walk : 0.62 + (walk - 0.62) * cone;
        const R = size * (0.6 + (wide(s) - 0.6) * cone);
        const cx = w / 2 + (s - 0.5) * size * 1.7 * cone;
        // seen from the side, a ring is mostly its height
        const squash = 1 - 0.68 * cone;
        const swell = 0.2 - 0.06 * cone;
        const edge =
          1 - cone + cone * ease(0, 0.06, s) * (1 - ease(0.88, 1, s));
        ctx.strokeStyle = ink(s, seen * edge * (0.95 - 0.45 * cone));
        ctx.beginPath();
        const all = Math.PI * 2 * bend;
        const long = w * 0.86 + (Math.PI * 2 * R - w * 0.86) * bend;
        for (let i = 0; i <= wave.length; i++) {
          const v = (wave[i % wave.length] / 100) * swell * R;
          const p = i / wave.length - 0.5;
          let x = p * long;
          let y = -v;
          if (all > 0.01) {
            // the line rolls up, with the middle of it staying at the bottom
            const rad = long / all;
            const a = p * all;
            x = Math.sin(a) * (rad + v);
            y = rad - Math.cos(a) * (rad + v) - rad * bend;
            y = -y;
          }
          const X = cx + x * squash;
          const Y = h / 2 + y;
          if (i && !(i === wave.length && bend < 0.98)) ctx.lineTo(X, Y);
          else if (!i) ctx.moveTo(X, Y);
        }
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    },
    true,
  );

  return (
    <div>
      <canvas
        ref={canvas}
        className="toy-dark"
        role="img"
        aria-label="A line of sound bending into a ring, then seven rings making a cone of coloured light"
      />
      <div className="toy-range">
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(to * 100)}
          aria-label="Bend the sound into a cone"
          onChange={(e) => setTo(Number(e.target.value) / 100)}
        />
      </div>
      <div className="toy-steps">
        {STEPS.map((s) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={Math.abs(to - s.at) < 0.01}
            onClick={() => setTo(s.at)}
          >
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
