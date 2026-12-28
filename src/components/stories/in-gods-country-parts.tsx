import { useRef, useState } from "react";
import { Lines } from "@/components/notebook";
import { useFrame } from "@/components/toys/use-frame";
import css from "./in-gods-country.module.css";

/* the graphs on the in god's country page. all of it measured, none of it
   from the film's own files */

// how loud each minute is, in LUFS. measured on both finished films
const THEIRS = [
  -20.1,
  -31.2,
  -21.9,
  -44.1,
  -37.3,
  -40.8,
  -46.0,
  -43.5,
  -50.8,
  -25.7,
  -30.3,
  -28.6,
  -38.1,
  -45.4,
  -29.2,
  -26.1,
  -30.0,
  -34.2,
  -40.5,
  -38.0,
  -29.5,
  -26.3,
  -24.3,
  -23.9,
  -29.2,
  -36.4,
  -39.5,
  -27.2,
  -39.9,
  -44.5,
  -44.3,
  -45.5,
  -43.4,
  -46.2,
  -45.7,
  -40.4,
  -34.1,
  -32.1,
  -31.4,
  -39.7,
  -25.9,
  -31.2,
  -32.9,
  -41.5,
  -26.5,
  -19.4,
  -19.6,
  -31.3,
  -29.5,
  -34.2,
  -27.3,
  -18.4,
  -23.5,
  -30.9,
  -41.0,
  -28.7,
  -36.0,
  -33.8,
  -29.8,
  -32.2,
  -30.5,
  -30.1,
  -25.4,
  -19.8,
  -22.6,
  -28.0,
  -23.1,
  -23.5,
  -24.1,
  -35.4,
  -33.0,
  -31.0,
  -35.8,
  -32.8,
  -26.5,
  -23.1,
  -23.0,
  -35.0,
  -16.6,
  -19.1,
  -20.2,
  -19.6,
  -20.1,
  -13.7,
  -26.0,
  -37.6,
  -25.8,
  -31.6,
  -30.7,
  -27.0,
  -27.9,
  -26.0,
  -30.9,
  -40.8,
  -24.1,
  -33.1,
  -27.3,
  -13.8,
  -29.3,
  -24.3,
  -17.1,
  -17.4,
  -19.1,
  -36.1,
  -30.4,
  -29.5,
  -31.0,
  -36.2,
  -28.9,
  -20.8,
  -23.5,
  -27.6,
  -21.0,
  -36.8,
  -42.2,
  -41.7,
  -42.9,
  -37.6,
  -45.5,
  -46.8,
  -44.8,
  -35.3,
  -35.1,
  -25.9,
  -30.4,
  -32.1,
  -33.3,
  -35.7,
  -38.4,
  -39.9,
  -43.0,
  -33.9,
  -14.3,
  -22.9,
  -21.9,
  -18.5,
  -18.1,
  -18.7,
  -25.4,
  -39.5,
  -40.6,
  -28.9,
  -18.1,
  -30.1,
  -29.8,
  -34.6,
  -34.1,
  -24.1,
  -27.3,
  -13.8,
  -11.6,
  -17.4,
  -14.1,
  null,
];
const MINE = [
  -19.4, -19.1, -20.7, -24.2, -20.2, -22.1, -18.6, -23.0, -18.7, -20.6, -17.8,
  -23.5, -23.6, -20.2, -19.0, -20.3, -18.7, -22.6, -20.5, -20.7, -23.3, -24.4,
  -26.5, -23.0, -20.8, -22.9, -18.8, -21.4, -21.3, -20.3, -24.4, -21.7, -20.6,
  -21.9, -20.2, -19.4, -20.1, -23.3, -17.9, -22.1, -23.2, -24.7, -20.5, -20.9,
  -19.5, -21.1, -20.5, -20.6, -17.2, -18.1, -20.8, -20.9, -21.7, -24.9, -20.7,
  -21.9, -19.6, -20.4, -19.8, -22.3, -25.9, -22.6, -25.2, -20.8, -19.9, -19.8,
  -22.7, -21.6, -20.2, -18.7, -20.9, -21.6, -20.9, -21.3, -19.9, -20.4, -20.7,
  -19.2, -18.5, -21.3, -16.3, -17.1, -17.6, -16.9, -16.9, -17.1, -20.7, -21.1,
  -20.8, -20.0, -26.5, -23.5, -21.6, -21.3, -19.8, -19.9, -18.9, -19.8, -20.2,
  -21.3, -21.7, -19.6, -19.8, -19.7, -19.9, -18.0, -20.5, -18.4, -17.0, -16.8,
  -18.9, -20.7, -19.9, -20.3, -19.7, -20.6, -20.9, -19.7, -20.4, -20.6, -20.6,
  -21.3, -22.3, -21.3, -19.6, -19.7, -20.3, -20.1, -19.6, -20.3, -21.5, -21.0,
  -20.2, -18.3, -17.7, -21.1, -17.3, -16.9, -17.2, -19.0, -21.3, -22.0, -19.7,
  -17.7, -18.0, -21.4, -20.3, -21.8, -21.1, -20.0, -17.6, -19.1, -19.7, -18.3,
  -17.9, -20.9, -16.3, -15.8, -17.6, -17.9,
];

const minutes = (list: readonly (number | null)[]) =>
  list.flatMap((v, i) => (v === null ? [] : [[i, v] as const]));

export function Loudness({ children }: { children: React.ReactNode }) {
  return (
    <Lines
      x="minutes in"
      y="how loud each minute is, in LUFS (higher is louder)"
      from={-52}
      series={[
        { name: "before", points: minutes(THEIRS), tone: "quiet" },
        { name: "after", points: minutes(MINE) },
      ]}
    >
      {children}
    </Lines>
  );
}

/* ---- the light ---- */

// the synth at the start of the song, by ear: beat, how long, which of three
// pitches, how hard
const BEAT = 60 / 110;
const NOTES = [
  [0, 0.56, 0, 0.8],
  [3, 0.42, 0, 0.82],
  [4, 0.55, 0, 0.9],
  [6, 0.54, 1, 0.9],
  [7, 0.52, 2, 0.94],
  [8, 0.54, 0, 0.8],
  [11, 0.45, 0, 0.9],
  [12, 0.55, 0, 0.94],
].map(([beat, long, pitch, hard]) => ({ at: beat * BEAT, long, pitch, hard }));
const LAST = 7.4;
const INKS = ["#1f3fe0", "#4a78ff", "#9fb0ff"];

const ease = (a: number, b: number, x: number) => {
  const y = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return y * y * (3 - 2 * y);
};

/** the shader's own sum: comes up on the note, breathes out after it */
const bright = (t: number) => {
  let sum = 0;
  for (const n of NOTES) {
    const d = t - n.at;
    if (d < -0.04) continue;
    const hold = 1 - 0.3 * ease(0.05, n.long, d);
    const out = d > n.long ? Math.exp(-(d - n.long) / 0.17) : 1;
    const v = n.hard * ease(-0.05, 0.11, d) * hold * out;
    sum = Math.max(sum, v) + Math.min(sum, v) * 0.18;
  }
  return Math.min(1, sum);
};

const inkAt = (t: number) =>
  INKS[NOTES.findLast((n) => n.at <= t + 0.03)?.pitch ?? 0];

const CURVE = Array.from({ length: 297 }, (_, i) => {
  const t = i / 40;
  return `${(8 + (t / LAST) * 584).toFixed(1)} ${(290 - bright(t) * 62).toFixed(1)}`;
}).join("L");

// each ledge of the room, inside out, and how late the light gets to it
const LEDGES = [
  { rx: 292, ry: 206, late: 0.36, much: 0.3 },
  { rx: 236, ry: 166, late: 0.24, much: 0.42 },
  { rx: 186, ry: 130, late: 0.12, much: 0.55 },
  { rx: 142, ry: 98, late: 0, much: 1 },
];

export function Room({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [t, setT] = useState(0.2);
  const yours = useRef(false);
  useFrame(ref, (dt) => {
    if (dt && !yours.current) setT((v) => (v + dt) % LAST);
  });
  return (
    <figure className="plot" ref={ref}>
      <svg viewBox="0 0 600 304" aria-hidden="true">
        <clipPath id="room">
          <rect width="600" height="212" />
        </clipPath>
        <g clipPath="url(#room)">
          <rect width="600" height="212" fill="#07081a" />
          {LEDGES.map((l) => (
            <ellipse
              key={l.rx}
              cx="300"
              cy="106"
              rx={l.rx}
              ry={l.ry}
              fill={inkAt(t - l.late)}
              opacity={0.06 + bright(Math.max(0, t - l.late)) * l.much * 0.8}
            />
          ))}
          <ellipse cx="300" cy="106" rx="112" ry="76" fill="#2f7bf0" />
          <ellipse
            cx="300"
            cy="106"
            rx="112"
            ry="76"
            fill="#07081a"
            opacity={0.6 - bright(t) * 0.6}
          />
        </g>
        <line x1="8" x2="592" y1="290" y2="290" stroke="#dcdcdc" />
        {NOTES.map((n) => (
          <circle
            key={n.at}
            cx={8 + (n.at / LAST) * 584}
            cy="298"
            r="3"
            fill={INKS[n.pitch]}
          />
        ))}
        <path d={`M${CURVE}`} fill="none" stroke="#141414" strokeWidth="1.5" />
        <circle
          cx={8 + (t / LAST) * 584}
          cy={290 - bright(t) * 62}
          r="6"
          fill="#1f4fff"
        />
      </svg>
      <div className="toy-range">
        <input
          type="range"
          min={0}
          max={LAST}
          step={0.02}
          value={t}
          aria-label="Seconds into the opening"
          onChange={(e) => {
            yours.current = true;
            setT(Number(e.target.value));
          }}
        />
        <span>{t.toFixed(1)} s</span>
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  );
}

/* ---- the stutter ---- */

const FRAMES = 20;
// when each frame was really shot, in 30ths of a second. every fifth one was
// thrown away to get from 30 to 24
const DROPPED = Array.from(
  { length: FRAMES },
  (_, i) => Math.floor(i / 4) * 5 + (i % 4),
);
const EVEN = Array.from({ length: FRAMES }, (_, i) => i * 1.25);
const px = (t: number) => 14 + t * 23.6;

const ROWS = [
  { name: "as it was", at: DROPPED, y: 42 },
  { name: "evened out", at: EVEN, y: 112 },
] as const;

/** the same second of movement twice, slowed right down */
export function Stutter({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState(0);
  const clock = useRef(0);
  const yours = useRef(false);

  useFrame(ref, (dt) => {
    if (yours.current) return;
    clock.current += dt * 5;
    const to = Math.floor(clock.current) % FRAMES;
    if (to !== frame) setFrame(to);
  });

  return (
    <figure className="plot" ref={ref}>
      <p className="plot-label">
        where something moving at a steady speed is, frame by frame
      </p>
      <svg
        viewBox="0 0 600 136"
        role="img"
        aria-label="Before, every fourth step is twice as long. After, they are all the same."
      >
        {ROWS.map((row) => (
          <g key={row.name}>
            <text x="8" y={row.y - 24} className="tick-label strong">
              {row.name}
            </text>
            <line x1="8" x2="592" y1={row.y} y2={row.y} stroke="#dcdcdc" />
            {row.at.map((t, i) => {
              const step = i ? t - row.at[i - 1] : 0;
              return (
                <g key={t}>
                  {step > 1.5 ? (
                    <line
                      x1={px(row.at[i - 1])}
                      x2={px(t)}
                      y1={row.y}
                      y2={row.y}
                      stroke="#c8432b"
                      strokeWidth="2.5"
                    />
                  ) : null}
                  <circle
                    cx={px(t)}
                    cy={row.y}
                    r="3.5"
                    fill="#fff"
                    stroke="#a8a8a8"
                  />
                </g>
              );
            })}
            <circle cx={px(row.at[frame])} cy={row.y} r="8" fill="#1f4fff" />
          </g>
        ))}
      </svg>
      <div className="toy-range">
        <input
          type="range"
          min={0}
          max={FRAMES - 1}
          value={frame}
          aria-label="Frame"
          onChange={(e) => {
            yours.current = true;
            setFrame(Number(e.target.value));
          }}
        />
        <span>frame {String(frame + 1).padStart(2, "0")}</span>
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  );
}

/* ---- who talks ---- */

// lines each, and the colour their subtitles are in
const VOICES = [
  ["Ye", 1087, "230 198 152"],
  ["no name yet", 234, "214 212 206"],
  ["Jacques Herzog", 57, "140 255 160"],
  ["A$AP Mob", 48, "232 240 70"],
  ["Kim Kardashian", 41, "255 62 150"],
  ["Travis Scott", 41, "255 122 40"],
  ["Axel Vervoordt", 41, "168 206 222"],
  ["Pharrell Williams", 35, "130 200 245"],
  ["Rick Rubin", 18, "104 156 250"],
  ["Tyler, The Creator", 17, "14 170 131"],
  ["James Turrell", 11, "236 109 118"],
] as const;

export function Voices({ children }: { children: React.ReactNode }) {
  return (
    <figure className="plot">
      <p className="plot-label">lines of subtitles, in their own colours</p>
      <ul className={css.voices}>
        {VOICES.map(([name, lines, ink]) => (
          <li key={name} style={{ color: `rgb(${ink})` }}>
            <span>{name}</span>
            <i>
              <b style={{ width: `${(lines / 1087) * 100}%` }} />
            </i>
            <span>{lines.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ul>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
