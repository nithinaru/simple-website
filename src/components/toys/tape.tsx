import { useRef, useState } from "react";
import { inSvg, still, useFrame } from "./use-frame";

/*
 * twenty squares: the painting with its tape still on. pull a strip, or tap
 * it, and there's the clean line. everything's in the photo's own pixels.
 */

const W = 952;
const H = 1254;
const COLS = [86, 253, 297, 460, 502, 660, 706, 867];
const ROWS = [88, 275, 326, 508, 554, 726, 770, 945, 992, 1167];
// what each square averages out to, for the paint that went over the edges
export const PAINT = [
  "#96bccb",
  "#da9d74",
  "#eca2b7",
  "#bbaeb3",
  "#a88f75",
  "#8f95dc",
  "#708faa",
  "#f4d5a0",
  "#b05e5b",
  "#e28776",
  "#ed7d60",
  "#799a71",
  "#b0bdaa",
  "#5780a5",
  "#8480bc",
  "#79afe9",
  "#b67992",
  "#cda4b8",
  "#89a27e",
  "#e89058",
];

type Strip = { x: number; y: number; w: number; h: number };
const down = (x0: number, x1: number): Strip => ({
  x: x0,
  y: 0,
  w: x1 - x0,
  h: H,
});
const across = (y0: number, y1: number): Strip => ({
  x: 0,
  y: y0,
  w: W,
  h: y1 - y0,
});

// the order it went on: margins, then the uprights, then the ones across
const STRIPS: readonly Strip[] = [
  down(0, COLS[0]),
  down(COLS[7], W),
  across(0, ROWS[0]),
  across(ROWS[9], H),
  down(COLS[1], COLS[2]),
  down(COLS[3], COLS[4]),
  down(COLS[5], COLS[6]),
  across(ROWS[1], ROWS[2]),
  across(ROWS[3], ROWS[4]),
  across(ROWS[5], ROWS[6]),
  across(ROWS[7], ROWS[8]),
];
const OFF = [...STRIPS.keys()].reverse();
const FLAP = 74;

// brush strokes that ran past the squares and onto the tape
const SMEARS = PAINT.flatMap((paint, i) => {
  const c = i % 4;
  const r = Math.floor(i / 4);
  const x0 = COLS[c * 2];
  const x1 = COLS[c * 2 + 1];
  const y0 = ROWS[r * 2];
  const y1 = ROWS[r * 2 + 1];
  // wide strokes at all angles, each starting inside and running out past it
  return Array.from({ length: 14 }, (_, k) => {
    const n = ((i * 73 + k * 151) % 101) / 101;
    const m = ((i * 29 + k * 67) % 97) / 97;
    const a = (k / 14) * Math.PI * 2 + n * 0.5;
    const far = 1.02 + m * 0.2;
    const turn = a + 0.9 + n;
    const x =
      (x0 + x1) / 2 +
      Math.max(-1, Math.min(1, Math.cos(a) * 1.35)) * ((x1 - x0) / 2) * far;
    const y =
      (y0 + y1) / 2 +
      Math.max(-1, Math.min(1, Math.sin(a) * 1.35)) * ((y1 - y0) / 2) * far;
    const dx = Math.cos(turn) * (26 + m * 26);
    const dy = Math.sin(turn) * (26 + m * 26);
    return {
      key: `${i}-${k}`,
      paint,
      width: 24 + n * 20,
      d: `M${(x - dx).toFixed(0)} ${(y - dy).toFixed(0)}Q${(x + dy * 0.3).toFixed(0)} ${(y - dx * 0.3).toFixed(0)} ${(x + dx).toFixed(0)} ${(y + dy).toFixed(0)}`,
    };
  });
});

export function Tape({ mini }: { mini?: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [gone, setGone] = useState<readonly number[]>(STRIPS.map(() => 0));
  const pulled = useRef(STRIPS.map(() => 0));
  const goal = useRef(STRIPS.map(() => 0));
  const held = useRef<{ i: number; from: number; at: number } | null>(null);
  const clock = useRef(0);

  useFrame(
    svgRef,
    (dt) => {
      if (mini && !still()) {
        clock.current += dt;
        const step = Math.floor(clock.current / 0.42) - 2;
        for (let k = 0; k < OFF.length; k++)
          goal.current[OFF[k]] = step >= k && step < OFF.length + 8 ? 1 : 0;
        if (step > OFF.length + 12) clock.current = 0;
      }
      let moved = false;
      for (let i = 0; i < STRIPS.length; i++) {
        if (held.current?.i === i) continue;
        const gap = goal.current[i] - pulled.current[i];
        if (!gap) continue;
        moved = true;
        const step = still() ? 1 : dt * 2.6;
        pulled.current[i] =
          Math.abs(gap) <= step
            ? goal.current[i]
            : pulled.current[i] + Math.sign(gap) * step;
      }
      if (moved) setGone([...pulled.current]);
    },
    true,
  );

  const next = OFF.find((i) => gone[i] < 0.5);
  const left = gone.filter((g) => g < 0.5).length;

  return (
    <div>
      <svg
        ref={svgRef}
        className="toy-svg toy-tape"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Twenty small abstract squares of paint in a grid, under strips of tape you can pull off"
        style={mini ? undefined : { maxHeight: "min(680px, 84vh)" }}
      >
        <defs>
          {STRIPS.map((s, i) => {
            const up = s.h > s.w;
            const cut = gone[i];
            return (
              <clipPath
                id={`tape-${mini ? "m" : "f"}-${i}`}
                key={`${s.x}-${s.y}-${s.w}`}
              >
                <rect
                  x={up ? s.x : s.x + s.w * cut}
                  y={up ? s.y + s.h * cut : s.y}
                  width={up ? s.w : s.w * (1 - cut)}
                  height={up ? s.h * (1 - cut) : s.h}
                />
              </clipPath>
            );
          })}
        </defs>
        <image href="/images/projects/squares.webp" width={W} height={H} />
        {STRIPS.map((s, i) => {
          const cut = gone[i];
          if (cut >= 1) return null;
          const up = s.h > s.w;
          const long = up ? s.h : s.w;
          const edge = long * cut;
          const flap = Math.min(edge, FLAP, long - edge);
          return (
            // biome-ignore lint/a11y/noStaticElementInteractions: the button under the painting does the same
            <g
              key={`${s.x}-${s.y}-${s.w}`}
              className={mini ? undefined : "tape-strip"}
              onPointerDown={(e) => {
                if (mini || !svgRef.current) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                const p = inSvg(svgRef.current, e);
                held.current = { i, from: up ? p.y : p.x, at: cut };
              }}
              onPointerMove={(e) => {
                const h = held.current;
                if (h?.i !== i || !svgRef.current) return;
                const p = inSvg(svgRef.current, e);
                const far = Math.abs((up ? p.y : p.x) - h.from) / long;
                pulled.current[i] = Math.min(1, h.at + far * 1.25);
                setGone([...pulled.current]);
              }}
              onPointerUp={() => {
                if (held.current?.i !== i) return;
                const far = pulled.current[i] - held.current.at;
                held.current = null;
                // a tap takes the whole strip; so does a proper pull
                goal.current[i] = far < 0.02 || pulled.current[i] > 0.3 ? 1 : 0;
              }}
              onPointerCancel={() => {
                held.current = null;
              }}
            >
              <g clipPath={`url(#tape-${mini ? "m" : "f"}-${i})`}>
                <rect {...rect(s)} fill="#efe6cd" />
                {SMEARS.map((m) => (
                  <path
                    key={m.key}
                    d={m.d}
                    stroke={m.paint}
                    strokeWidth={m.width}
                    fill="none"
                    strokeLinecap="butt"
                    opacity="0.8"
                  />
                ))}
                <rect
                  {...rect(s)}
                  fill="none"
                  stroke="#b9ab86"
                  strokeWidth="2"
                />
              </g>
              {/* the end that's come up, folded back over the rest */}
              {flap > 0 ? (
                <rect
                  x={up ? s.x : s.x + edge}
                  y={up ? s.y + edge : s.y}
                  width={up ? s.w : flap}
                  height={up ? flap : s.h}
                  fill="#fbf6e6"
                  stroke="#b9ab86"
                  strokeWidth="2"
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      {mini ? null : (
        <div className="toy-row">
          <button
            type="button"
            className="toy-do"
            onClick={() => {
              // by where they're headed, so quick taps each get their own strip
              const strip = OFF.find((i) => goal.current[i] < 1);
              if (strip !== undefined) goal.current[strip] = 1;
              else if (next === undefined) goal.current = STRIPS.map(() => 0);
            }}
          >
            {next === undefined ? "Tape it again" : "Pull a strip"}
          </button>
          <output>
            {left ? `${left} of ${STRIPS.length} strips on` : "Clean"}
          </output>
        </div>
      )}
    </div>
  );
}

const rect = (s: Strip) => ({ x: s.x, y: s.y, width: s.w, height: s.h });
