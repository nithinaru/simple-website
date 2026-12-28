import { useEffect, useRef, useState } from "react";
import { sized } from "@/components/toys/use-frame";
import { BACK, BUILD, FIREBALLS, GLYPH, INK, LAND } from "./celestial-data";

const BLUE = "#1f4fff";

/* ---- two people, one evening ---- */

const mx = (min: number) => 62 + (min / 128) * 530;
const BASE = [66, 146];

export function Lanes() {
  const [at, setAt] = useState(BUILD.length - 1);
  const [min, who, what, lines] = BUILD[at];
  return (
    <figure className="commits">
      <div className="commits-strip">
        <svg viewBox="0 0 600 172" aria-hidden="true">
          {["Kabir", "Nithin"].map((n, k) => (
            <g key={n}>
              <text
                x="0"
                y={BASE[k]}
                className={k === who ? "tick-label strong" : "tick-label"}
              >
                {n}
              </text>
              <line
                x1={mx(0)}
                x2={mx(128)}
                y1={BASE[k]}
                y2={BASE[k]}
                stroke="#dcdcdc"
              />
            </g>
          ))}
          {BUILD.map(([m, k, title, n], i) => (
            <line
              key={title}
              x1={mx(m)}
              x2={mx(m)}
              y1={BASE[k]}
              y2={BASE[k] - Math.round(7 + (Math.log1p(n) / 7.75) ** 2 * 48)}
              stroke={i === at ? BLUE : i < at ? "#141414" : "#c4c4c4"}
              strokeWidth={i === at ? 3 : 1.6}
            />
          ))}
          {[0, 30, 60, 90, 120].map((m) => (
            <text
              key={m}
              x={mx(m)}
              y="168"
              textAnchor="middle"
              className="tick-label"
            >
              {m ? `${m} min` : "start"}
            </text>
          ))}
        </svg>
        <input
          type="range"
          min={0}
          max={BUILD.length - 1}
          value={at}
          aria-label="Go through the evening's commits"
          aria-valuetext={`Minute ${Math.round(min)}, ${who ? "Nithin" : "Kabir"}: ${what}`}
          onChange={(e) => setAt(Number(e.target.value))}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" && !e.buttons) return;
            const box = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - box.left) / box.width) * 600;
            let best = 0;
            BUILD.forEach(([m], i) => {
              if (Math.abs(mx(m) - x) < Math.abs(mx(BUILD[best][0]) - x))
                best = i;
            });
            setAt(best);
          }}
        />
      </div>
      <p className="commits-now">
        <span>minute {Math.round(min)}</span>
        <span>{who ? "Nithin" : "Kabir"}</span>
        <q>{what}</q>
        {lines ? <span>{lines.toLocaleString("en-US")} lines</span> : null}
      </p>
      <figcaption>
        Every commit that evening. Taller is bigger. Drag through it. Big ones
        include data files, so it isn&rsquo;t a score.
      </figcaption>
    </figure>
  );
}

/* ---- the fireballs, flat ---- */

const YEARS = ["all", "2021", "2022", "2023", "2024", "2025", "2026"];
const fx = (lng: number) => ((lng + 180) / 360) * 600;
const fy = (lat: number) => ((86 - lat) / 168) * 280;
const size = (kt: number) => 1.8 + Math.sqrt(kt) * 3.4;
const land = LAND.flatMap((row, y) =>
  [...row].flatMap((hex, k) =>
    [8, 4, 2, 1].flatMap((bit, b) =>
      Number.parseInt(hex, 16) & bit
        ? [
            `M${(fx(-178.75 + (k * 4 + b) * 2.5) - 0.9).toFixed(1)} ${(fy(82.5 - y * 2.5) - 0.9).toFixed(1)}h1.8v1.8h-1.8z`,
          ]
        : [],
    ),
  ),
).join("");

export function Fireballs() {
  const [year, setYear] = useState("all");
  const [on, setOn] = useState<number | null>(null);
  const shown = FIREBALLS.map((f, i) => ({ f, i })).filter(
    ({ f }) => year === "all" || f[0].startsWith(year),
  );
  const f = on === null ? null : FIREBALLS[on];
  return (
    <figure className="plot">
      <p className="plot-label">
        {shown.length} fireballs, bigger circle is a bigger bang
      </p>
      <svg
        viewBox="0 0 600 280"
        role="img"
        aria-label={`World map with ${shown.length} fireballs, spread over every ocean and continent`}
        onPointerLeave={() => setOn(null)}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - box.left) / box.width) * 600;
          const y = ((e.clientY - box.top) / box.height) * 280;
          let best = -1;
          let gap = 18;
          for (const { f, i } of shown) {
            const d = Math.hypot(fx(f[1]) - x, fy(f[2]) - y);
            if (d < gap) {
              gap = d;
              best = i;
            }
          }
          setOn(best < 0 ? null : best);
        }}
      >
        <path d={land} fill="#d9d9d9" />
        {shown.map(({ f: [, lng, lat, kt, , way], i }) => {
          const x = fx(lng);
          const y = fy(lat);
          const a = (way * Math.PI) / 180;
          const ink = i === on ? BLUE : "#141414";
          return (
            <g key={i} opacity={on === null || i === on ? 1 : 0.35}>
              {way < 0 ? null : (
                // the tail trails behind, so it points at where it came from
                <line
                  x1={x.toFixed(1)}
                  y1={y.toFixed(1)}
                  x2={(x - Math.sin(a) * (7 + size(kt))).toFixed(1)}
                  y2={(y + Math.cos(a) * (7 + size(kt))).toFixed(1)}
                  stroke={ink}
                  strokeWidth="0.9"
                />
              )}
              <circle
                cx={x.toFixed(1)}
                cy={y.toFixed(1)}
                r={size(kt).toFixed(1)}
                fill={i === on ? BLUE : "#fff"}
                stroke={ink}
                strokeWidth="1"
              />
            </g>
          );
        })}
      </svg>
      <p className="plot-more" aria-live="polite">
        {f
          ? `${f[0]}: ${f[3]} kilotons${f[4] ? `, ${f[4]} km/s` : ""}`
          : "Point at one."}
      </p>
      <div className="toy-steps">
        {YEARS.map((y) => (
          <button
            key={y}
            type="button"
            aria-pressed={year === y}
            onClick={() => {
              setYear(y);
              setOn(null);
            }}
          >
            {y}
          </button>
        ))}
      </div>
      <figcaption>
        NASA JPL&rsquo;s list, fetched 28 December 2026. The tails are the real
        directions. Only 127 of the 198 have one, so the rest are plain circles.
      </figcaption>
    </figure>
  );
}

/* ---- read the fireball ---- */

const INKS: Record<string, string> = {
  g: "#0e1524",
  t: "#f1e6c8",
  p: "#5b6fb5",
  s: "#2a3558",
  a: "#9bd24a",
  f: "#e8743b",
};
const COLS = 110;
const ROWS = 44;

export function Read() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  // starts on the town, since that's the bit you can read
  const [look, setLook] = useState({ x: 68, y: 28 });

  useEffect(() => {
    const draw = () => {
      if (!ref.current) return;
      const { ctx, w, h } = sized(ref.current);
      if (!ctx) return;
      ctx.fillStyle = INKS.g;
      ctx.fillRect(0, 0, w, h);
      const cell = (w / COLS) * zoom;
      // keep the sprite filling the frame at any zoom
      const hold = (at: number, all: number, room: number) =>
        Math.min(0, Math.max(room - all * cell, room / 2 - at * cell));
      const x0 = hold(look.x, COLS, w);
      const y0 = hold(look.y, ROWS, h);
      ctx.font = `500 ${cell * 0.95}px ui-monospace, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const X = x0 + x * cell;
          const Y = y0 + y * cell;
          if (X < -cell || Y < -cell || X > w || Y > h) continue;
          const back = INKS[BACK[y][x]];
          if (back) {
            ctx.fillStyle = back;
            ctx.fillRect(X, Y, cell + 0.4, cell + 0.4);
          }
          const glyph = GLYPH[y][x];
          if (!glyph || glyph === " ") continue;
          ctx.fillStyle = INKS[INK[y][x]] ?? INKS.t;
          ctx.fillText(glyph, X + cell / 2, Y + cell / 2);
        }
      }
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [zoom, look]);

  return (
    <figure className="drawn">
      <canvas
        ref={ref}
        style={{ display: "block", width: "100%", aspectRatio: "110 / 44" }}
        role="img"
        aria-label="A fireball made of coloured squares with a character on each. Zoomed in, the characters spell a position, a speed and Ponta Delgada"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          setLook({
            x: ((e.clientX - box.left) / box.width) * COLS,
            y: ((e.clientY - box.top) / box.height) * ROWS,
          });
        }}
      />
      <label className="toy-range">
        <span>closer</span>
        <input
          type="range"
          min={1}
          max={6}
          step={0.1}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
        />
      </label>
      <figcaption>
        The sprite from the app. Pull it closer, then move across it and read
        down the bright middle.
      </figcaption>
    </figure>
  );
}
