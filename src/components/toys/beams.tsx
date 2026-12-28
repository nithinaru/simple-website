import { useRef } from "react";
import { sized, useFrame } from "./use-frame";

/*
 * etch: a laser drawn onto film with the shutter left open. nothing is wiped
 * between frames, only dimmed, so wherever the beam lingers it burns in.
 * moving the pointer leans the light.
 */

const INKS = [
  "rgba(255, 74, 30, 0.22)",
  "rgba(255, 132, 48, 0.16)",
  "rgba(62, 92, 255, 0.24)",
  "rgba(255, 46, 64, 0.17)",
  "rgba(150, 190, 255, 0.1)",
];

export function Beams({ mini }: { mini?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lean = useRef({ x: 0, y: 0, tx: 0, ty: 0, near: false });

  useFrame(canvasRef, (dt, t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { ctx, w, h, fresh } = sized(canvas);
    if (!ctx) return;
    const l = lean.current;
    if (!l.near) {
      l.tx = Math.sin(t * 0.31) * 0.5;
      l.ty = Math.cos(t * 0.23) * 0.4;
    }
    l.x += (l.tx - l.x) * Math.min(1, dt * 4);
    l.y += (l.ty - l.y) * Math.min(1, dt * 4);

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = fresh || !dt ? "#0b0709" : "rgba(11, 7, 9, 0.075)";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = 0.8;

    const size = Math.min(w * 0.6, h) * 0.46;
    const spark = { x: w * (0.5 + l.x * 0.3), y: h * (0.5 + l.y * 0.32) };
    // with no motion to build it up, lay the whole exposure down at once
    const passes = dt ? 5 : 60;
    for (let k = 0; k < passes; k++) {
      const at = t * 0.9 + k * (dt ? 0.045 : 0.11);
      const breath = 0.72 + 0.28 * Math.sin(at * 1.7);
      ctx.strokeStyle = INKS[k % INKS.length];
      ctx.beginPath();
      for (let i = 0; i <= 150; i++) {
        const a = (i / 150) * Math.PI * 2;
        const wave =
          1 +
          0.13 * Math.sin(a * 5 + at * 2.6) +
          0.07 * Math.sin(a * 11 - at * 3.4);
        const r = size * breath * wave * (0.5 + (k % 5) * 0.13);
        const tilt = 0.5 + 0.4 * Math.cos(at * 0.4 + l.y);
        const x = Math.cos(a + at * 0.2) * r * 1.35;
        const y = Math.sin(a + at * 0.2) * r * tilt;
        const spin = l.x * 0.9 + (k % 5) * 0.12;
        const px = w / 2 + x * Math.cos(spin) - y * Math.sin(spin);
        const py = h / 2 + x * Math.sin(spin) + y * Math.cos(spin);
        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
        // now and then the beam jumps back to where it comes from
        if (i % 30 === k % 30) {
          ctx.moveTo(spark.x, spark.y);
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";
  });

  return (
    <canvas
      ref={canvasRef}
      className="toy-dark toy-beams"
      role="img"
      aria-label="Rings of laser light, building up like a long exposure"
      onPointerMove={(e) => {
        if (mini) return;
        const r = e.currentTarget.getBoundingClientRect();
        lean.current.near = true;
        lean.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        lean.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      }}
      onPointerLeave={() => {
        lean.current.near = false;
      }}
    />
  );
}
