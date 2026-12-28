import { useRef, useState } from "react";
import { useFrame } from "./use-frame";

/*
 * foundry: type what someone does and it deals them a shop. like the real
 * one, the look is dealt from the name by code, so no two match by accident
 * and the same person always gets the same one.
 */

const LOOKS = [
  ["#f6e7c8", "#7a2f1d", "#e8a33d"],
  ["#12332b", "#f2efe2", "#e4694c"],
  ["#f4f1ea", "#1c2f6b", "#e25b45"],
  ["#1d1a26", "#f5d64e", "#8f7bea"],
  ["#f8d9d6", "#33202a", "#c33d56"],
  ["#dfeaf0", "#17323f", "#f08a3c"],
  ["#e9efd8", "#27401f", "#8aa53b"],
] as const;
const FACES = [
  "Besley, Georgia, serif",
  "Georgia, serif",
  "'Arial Black', 'Helvetica Neue', sans-serif",
  "'Courier New', monospace",
  "'Trebuchet MS', Verdana, sans-serif",
] as const;
const WARES = ["box", "letter", "kit", "club", "drop"] as const;

/** a name in, the same handful of numbers out every time */
const deal = (name: string) => {
  let h = 2166136261;
  for (const c of name.trim().toLowerCase())
    h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (n: number, salt: number) => {
    let v = Math.imul(h ^ (salt * 2654435761), 1597334677);
    v ^= v >>> 15;
    return (v >>> 0) % n;
  };
};

function Shop({ who }: { who: string }) {
  const pick = deal(who);
  const [paper, ink, pop] = LOOKS[pick(LOOKS.length, 1)];
  const face = FACES[pick(FACES.length, 2)];
  const motif = pick(6, 3);
  const low = pick(2, 4) === 1;
  const lean = pick(9, 5) - 4;
  const words = who.trim().slice(0, 22).split(/\s+/);
  const long = Math.max(4, ...words.map((w) => w.length));
  const size = Math.min(34, 200 / long);
  const y = low ? 178 : 48;
  const art = low ? 78 : 168;
  return (
    <svg viewBox="0 0 180 250" className="shop" aria-hidden="true">
      <rect width="180" height="250" fill={paper} />
      <g
        transform={`translate(90 ${art}) rotate(${lean * 3})`}
        fill={pop}
        stroke={pop}
        strokeWidth="0"
      >
        {motif === 0 ? <circle r="46" /> : null}
        {motif === 1
          ? [-40, -20, 0, 20, 40].map((d) => (
              <rect key={d} x={-110} y={d - 5} width="220" height="10" />
            ))
          : null}
        {motif === 2
          ? Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
              <path
                key={a}
                d="M-6 -20L0 -58L6 -20Z"
                transform={`rotate(${a})`}
              />
            ))
          : null}
        {motif === 3
          ? [-24, 0, 24].map((d) => (
              <path
                key={d}
                fill="none"
                strokeWidth="8"
                d={`M-110 ${d}q18.5 -26 37 0t37 0t37 0t37 0t37 0t37 0`}
              />
            ))
          : null}
        {motif === 4
          ? [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <circle
                key={i}
                cx={((i % 3) - 1) * 34}
                cy={(Math.floor(i / 3) - 1) * 34}
                r={7 + (i % 4) * 3}
              />
            ))
          : null}
        {motif === 5 ? <path d="M-60 42L0 -52L60 42Z" /> : null}
      </g>
      <g fill={ink} fontFamily={face}>
        {words.slice(0, 3).map((w, i) => (
          <text
            // biome-ignore lint/suspicious/noArrayIndexKey: words of one name
            key={i}
            x="14"
            y={y + (i - (low ? words.length - 1 : 0)) * size}
            fontSize={size}
            fontWeight="700"
          >
            {w}
          </text>
        ))}
        <text x="14" y="228" fontSize="12">
          {WARES[pick(WARES.length, 6)]}, monthly
        </text>
        <text x="166" y="228" fontSize="12" textAnchor="end">
          ${pick(5, 7) + 1}
        </text>
      </g>
    </svg>
  );
}

const STREET = ["beekeeper", "night nurse", "drummer", "tailor", "surfer"];

export function Shops({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [who, setWho] = useState("");
  const [turn, setTurn] = useState(0);
  const clock = useRef(0);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const to = Math.floor(clock.current / 1.3) % STREET.length;
    if (to !== turn) setTurn(to);
  });

  if (mini)
    return (
      <div ref={boxRef} className="toy-shops" data-mini="">
        <Shop who={STREET[turn]} />
        <Shop who={STREET[(turn + 1) % STREET.length]} />
      </div>
    );
  return (
    <div ref={boxRef}>
      <div className="toy-shops">
        <Shop who={STREET[0]} />
        <Shop who={STREET[1]} />
        <Shop who={who.trim() || "you"} />
      </div>
      <label className="toy-type">
        <span>What do you do?</span>
        <input
          type="text"
          value={who}
          maxLength={22}
          placeholder="type it here"
          autoComplete="off"
          onChange={(e) => setWho(e.target.value)}
        />
      </label>
    </div>
  );
}
