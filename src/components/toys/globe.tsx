import { useRef } from "react";
import { LAND } from "./land";
import { sized, still, useFrame } from "./use-frame";

/*
 * celestial: the earth in type. land gets heavier characters by day and dots
 * by night, and the aurora only comes out where it's dark. drag to spin.
 */

const RAD = Math.PI / 180;
// the sun stays put, low on the left, and the earth turns under it. low, so
// the north is dark enough for an aurora
const SUN = [-0.8, -0.3, 0.52];

const isLand = (lat: number, lon: number) => {
  const row = LAND[Math.min(59, Math.max(0, Math.floor((90 - lat) / 3)))];
  const x = Math.floor(((((lon + 180) % 360) + 360) % 360) / 3);
  // four columns to each hex digit
  return ((Number.parseInt(row[x >> 2], 16) >> (3 - (x % 4))) & 1) === 1;
};

export function Globe({ mini }: { mini?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const turn = useRef({
    lon: -100,
    lat: 28,
    speed: 9,
    held: false,
    x: 0,
    y: 0,
  });

  const draw = (dt: number, t: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { ctx, w, h } = sized(canvas);
    if (!ctx) return;
    const g = turn.current;
    if (!g.held) {
      g.lon -= g.speed * dt;
      // however hard it was thrown, it settles back to a slow turn
      g.speed += (9 - g.speed) * Math.min(1, dt * 1.6);
    }
    ctx.fillStyle = "#1b2233";
    ctx.fillRect(0, 0, w, h);

    const r = Math.min(w, h) * 0.43;
    const cell = mini ? 6.5 : 9;
    ctx.font = `${cell * 1.25}px ui-monospace, Menlo, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const tilt = g.lat * RAD;
    const flicker = Math.floor(t * 9);
    for (let y = -r; y <= r; y += cell * 1.12) {
      for (let x = -r; x <= r; x += cell * 0.78) {
        const d = (x * x + y * y) / (r * r);
        if (d > 1) continue;
        const nx = x / r;
        const ny = -y / r;
        const nz = Math.sqrt(1 - d);
        const lit = nx * SUN[0] + ny * SUN[1] + nz * SUN[2];
        // tip the pole towards us, then read off latitude and longitude
        const py = ny * Math.cos(tilt) + nz * Math.sin(tilt);
        const pz = nz * Math.cos(tilt) - ny * Math.sin(tilt);
        const lat = Math.asin(Math.max(-1, Math.min(1, py))) / RAD;
        const lon = Math.atan2(nx, pz) / RAD + g.lon;
        const night = lit < 0.02;
        const oval = Math.abs(Math.abs(lat) - 68 - 3 * Math.sin(lon * RAD * 3));
        let char = "";
        if (night && oval < 4) {
          const f = Math.sin(lon * 0.35 + flicker * 0.4 + lat);
          ctx.fillStyle = f > 0 ? "#a6e35a" : "#5fae63";
          char = f > 0.35 ? "|" : ":";
        } else if (isLand(lat, lon)) {
          ctx.fillStyle = night
            ? "#4a5a94"
            : lit > 0.55
              ? "#f3e9d2"
              : "#8b9be0";
          char = night ? "·" : lit > 0.7 ? "#" : lit > 0.35 ? "+" : "=";
        } else if (d > 0.96 || (!night && lit > 0.2)) {
          ctx.fillStyle = "#46537d";
          char = "·";
        }
        if (char) ctx.fillText(char, w / 2 + x, h / 2 + y);
      }
    }
  };
  useFrame(canvasRef, draw);

  const let_go = () => {
    turn.current.held = false;
  };

  return (
    <canvas
      ref={canvasRef}
      className="toy-dark toy-globe"
      role="img"
      aria-label="The earth, drawn in characters, turning into night"
      onPointerDown={(e) => {
        if (mini) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        Object.assign(turn.current, {
          held: true,
          x: e.clientX,
          y: e.clientY,
          speed: 0,
        });
      }}
      onPointerMove={(e) => {
        const g = turn.current;
        if (!g.held) return;
        const dx = e.clientX - g.x;
        // so the bit of earth you grabbed stays under the cursor
        const per =
          1 /
          (RAD *
            0.43 *
            Math.min(
              e.currentTarget.clientWidth,
              e.currentTarget.clientHeight,
            ));
        g.lon -= (dx * per) / Math.max(0.35, Math.cos(g.lat * RAD));
        g.lat = Math.max(-50, Math.min(75, g.lat + (e.clientY - g.y) * per));
        g.speed = dx * per * 55;
        g.x = e.clientX;
        g.y = e.clientY;
        if (still()) draw(0, 0);
      }}
      onPointerUp={let_go}
      onPointerCancel={let_go}
    />
  );
}
