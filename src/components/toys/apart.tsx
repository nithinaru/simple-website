import { useRef, useState } from "react";
import { useFrame } from "./use-frame";

/*
 * bara: a little keypad, seen from the corner, that comes apart into its
 * layers. the ink blob with two eyes is bara, and it looks at whatever you're
 * pulling out.
 */

const iso = (x: number, y: number, z: number) =>
  `${((x - y) * 0.87).toFixed(1)} ${((x + y) * 0.5 - z).toFixed(1)}`;

/** a box: its two near sides, then its top */
function Box({
  x,
  y,
  z,
  w,
  d,
  h,
  fill = "#fff",
  side = "#ececec",
}: {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  fill?: string;
  side?: string;
}) {
  const a = z + h;
  return (
    <g stroke="#141414" strokeWidth="1.3" strokeLinejoin="round">
      <path
        fill={side}
        d={`M${iso(x, y + d, z)}L${iso(x + w, y + d, z)}L${iso(x + w, y + d, a)}L${iso(x, y + d, a)}Z`}
      />
      <path
        fill={side}
        d={`M${iso(x + w, y, z)}L${iso(x + w, y + d, z)}L${iso(x + w, y + d, a)}L${iso(x + w, y, a)}Z`}
      />
      <path
        fill={fill}
        d={`M${iso(x, y, a)}L${iso(x + w, y, a)}L${iso(x + w, y + d, a)}L${iso(x, y + d, a)}Z`}
      />
    </g>
  );
}

const KEYS = Array.from({ length: 12 }, (_, i) => ({
  x: 14 + (i % 4) * 40,
  y: 14 + Math.floor(i / 4) * 40,
}));
// the traces on the board, as [x, y] corners
const TRACES = [
  "20,24 60,24 76,40 150,40",
  "20,64 96,64 112,80 164,80",
  "20,104 44,104 60,120 150,120",
  "100,16 100,52 84,68 84,124",
];

const LAYERS = ["case", "board", "switches", "caps"] as const;

export function Apart({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(mini ? 0.5 : 0.62);
  const clock = useRef(0.8);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    setOpen(0.5 - 0.5 * Math.cos(clock.current * 1.1));
  });

  const lift = (i: number) => open * i * 62;
  const z = { case: 0, board: 14, switches: 18, caps: 34 };
  const top = z.caps + lift(3);
  // it hovers level with the caps, eyes on them
  const bara = { x: 206, y: 60 - top * 0.72 };

  return (
    <div ref={boxRef}>
      <svg
        className="toy-svg"
        viewBox="-150 -222 420 402"
        role="img"
        aria-label="A small keypad, pulled apart into case, board, switches and keycaps"
      >
        <Box x={0} y={0} z={0} w={184} d={144} h={12} side="#f4f4f4" />
        <Box
          x={6}
          y={6}
          z={z.board + lift(1)}
          w={172}
          d={132}
          h={4}
          fill="#dfe9df"
          side="#b9cbb9"
        />
        {TRACES.map((t) => (
          <path
            key={t}
            fill="none"
            stroke="#1f4fff"
            strokeWidth="1.3"
            d={`M${t
              .split(" ")
              .map((c) => {
                const [x, y] = c.split(",").map(Number);
                return iso(x, y, z.board + lift(1) + 4);
              })
              .join("L")}`}
          />
        ))}
        {KEYS.map((k) => (
          <Box
            key={`s${k.x}-${k.y}`}
            x={k.x + 8}
            y={k.y + 8}
            z={z.switches + lift(2)}
            w={20}
            d={20}
            h={13}
            fill="#141414"
            side="#444"
          />
        ))}
        {KEYS.map((k) => (
          <Box
            key={`c${k.x}-${k.y}`}
            x={k.x}
            y={k.y}
            z={top}
            w={35}
            d={35}
            h={13}
          />
        ))}
        {mini
          ? null
          : LAYERS.map((name, i) => (
              <text
                key={name}
                className="toy-num"
                x={-146}
                y={48 - z[name] - lift(i)}
                opacity={open > 0.3 ? 1 : 0}
                style={{ transition: "opacity 200ms", fontSize: 11 }}
              >
                {name}
              </text>
            ))}
        <g transform={`translate(${bara.x} ${bara.y.toFixed(1)})`}>
          <ellipse rx="25" ry="19" fill="#141414" />
          <ellipse cx="-13" cy="-3" rx="3.6" ry="5.4" fill="#fff" />
          <ellipse cx="0" cy="-3" rx="3.6" ry="5.4" fill="#fff" />
        </g>
      </svg>
      {mini ? null : (
        <label className="toy-range">
          <span>built</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={open}
            aria-label="Pull the keypad apart"
            onChange={(e) => setOpen(Number(e.target.value))}
          />
          <span>in pieces</span>
        </label>
      )}
    </div>
  );
}
