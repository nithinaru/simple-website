import { useRef, useState } from "react";
import { useFrame } from "./use-frame";

/*
 * lumen: a loud web page that calms down into words as you pull. the page is
 * made up; the things it gets wrong are the ones the real one looks for.
 */

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** where a piece is when the page is loud, and where it ends up */
const LINES = [
  { text: "How tides work", loud: [150, 62, 9], calm: [34, 58, 25] },
  {
    text: "The moon pulls on the sea.",
    loud: [150, 78, 6],
    calm: [34, 100, 16],
  },
  {
    text: "The side facing it bulges.",
    loud: [150, 88, 6],
    calm: [34, 126, 16],
  },
  {
    text: "So does the side facing away.",
    loud: [150, 98, 6],
    calm: [34, 152, 16],
  },
  { text: "We turn through both,", loud: [150, 108, 6], calm: [34, 178, 16] },
  {
    text: "so most coasts get two a day.",
    loud: [150, 118, 6],
    calm: [34, 204, 16],
  },
] as const;
const NOISE = [
  { x: 14, y: 14, w: 332, h: 26, ink: "#e4572e", say: "SUBSCRIBE NOW" },
  { x: 14, y: 48, w: 124, h: 92, ink: "#f3c623", say: "IMG_4471.jpg" },
  { x: 262, y: 48, w: 84, h: 150, ink: "#7a5cff", say: "AD" },
  { x: 14, y: 148, w: 60, h: 50, ink: "#2bb3a3", say: "click here" },
  { x: 80, y: 148, w: 60, h: 50, ink: "#ff7bac", say: "click here" },
  { x: 150, y: 130, w: 104, h: 68, ink: "#8bc34a", say: "WIN" },
  { x: 40, y: 206, w: 280, h: 34, ink: "#222", say: "we value your privacy" },
] as const;

export function Page({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(mini ? 0 : 0.3);
  const clock = useRef(0);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const swing = 0.5 - 0.62 * Math.cos(clock.current * 0.9);
    setCalm(Math.min(1, Math.max(0, swing)));
  });

  return (
    <div ref={boxRef}>
      <svg
        className="toy-svg toy-page"
        viewBox="0 0 360 254"
        role="img"
        aria-label="A cluttered web page turning into plain, large text"
      >
        <rect
          x="1"
          y="1"
          width="358"
          height="252"
          fill="#fff"
          stroke="#141414"
          strokeWidth="1.5"
        />
        {NOISE.map((n, i) => {
          // they leave one after another
          const t = Math.min(1, Math.max(0, calm * 2.4 - i * 0.2));
          if (t >= 1) return null;
          return (
            <g
              key={`${n.x}-${n.y}`}
              opacity={1 - t}
              transform={`translate(0 ${(t * 26).toFixed(1)})`}
            >
              <rect x={n.x} y={n.y} width={n.w} height={n.h} fill={n.ink} />
              <text
                x={n.x + n.w / 2}
                y={n.y + n.h / 2 + 4}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#fff"
                fontFamily="Arial, sans-serif"
              >
                {n.say}
              </text>
            </g>
          );
        })}
        {LINES.map((l) => {
          const t = Math.max(0, (calm - 0.3) / 0.7);
          const e = t * t * (3 - 2 * t);
          const grey = Math.round(mix(178, 20, e));
          return (
            <text
              key={l.text}
              x={mix(l.loud[0], l.calm[0], e)}
              y={mix(l.loud[1], l.calm[1], e)}
              fontSize={mix(l.loud[2], l.calm[2], e)}
              fontWeight={l.calm[2] > 20 ? 600 : 400}
              fill={`rgb(${grey} ${grey} ${grey})`}
            >
              {l.text}
            </text>
          );
        })}
      </svg>
      {mini ? null : (
        <label className="toy-range">
          <span>As built</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={calm}
            aria-label="Calm the page down"
            onChange={(e) => setCalm(Number(e.target.value))}
          />
          <span>As read</span>
        </label>
      )}
    </div>
  );
}
