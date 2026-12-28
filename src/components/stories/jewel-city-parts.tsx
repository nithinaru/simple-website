import { useEffect, useRef, useState } from "react";
import { type Shot, Versions } from "@/components/notebook";
import { at } from "@/components/story-bits";
import { still } from "@/components/toys/use-frame";
import css from "./jewel-city.module.css";
import { BOXES, COURT, INK, POINTS, TOWER } from "./jewel-city-map";

const BLUE = "#1f4fff";
const RED = "#c8432b";

/* ---- one camera, seven commits ---- */

const STOPS = [
  ["49e1f55", "11:38"],
  ["fee620d", "12:04"],
  ["dec2db7", "17:54"],
  ["c167721", "21:25"],
  ["6d50297", "22:18"],
  ["caf1159", "08:54"],
  ["2fca9ee", "14:58"],
] as const;

const CAMS: Record<string, { file: string; text: readonly string[] }> = {
  "Fine Arts": {
    file: "pofa",
    text: [
      "A dome on some legs, and a pink wall.",
      "Still a pink wall.",
      "The pink wall survives a third round.",
      "It gets a lagoon.",
      "Rebuilt: the arched rotunda, the curved colonnade, the reflection.",
      "Next morning.",
      "The last commit.",
    ],
  },
  "the tower": {
    file: "hero",
    text: [
      "The tower's top is a stack of round drums. That's wrong.",
      "Square tiers with columns, like the books describe.",
      "The haze gets thicker and the light gets softer.",
      "Real stone textures.",
      "Better domes on the palaces, and 3,000 people.",
      "Sculpture on the arches.",
      "The last commit.",
    ],
  },
  night: {
    file: "night",
    text: [
      "Blue sky, warm tower.",
      "New tower, same light.",
      "Darker sky, and the tower goes white under its floodlights.",
      "Same light, new stone.",
      "The new domes, lit from inside.",
      "Sculpture on the arches.",
      "The last commit.",
    ],
  },
};

export function SameCamera() {
  const [cam, setCam] = useState("Fine Arts");
  const { file, text } = CAMS[cam];
  const shots: Shot[] = STOPS.map(([hash, when], i) => ({
    file: `jewel-city-${file}-${hash}.webp`,
    when,
    text: text[i],
  }));
  return (
    <div className={`wide ${css.block}`}>
      <div className={`toy-steps ${css.cams}`}>
        {Object.keys(CAMS).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === cam}
            onClick={() => setCam(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <Versions
        key={cam}
        ratio="16 / 9"
        alt={`Jewel City, ${cam}`}
        shots={shots}
      >
        Seven real commits, run again and shot from the same spot.
      </Versions>
    </div>
  );
}

/* ---- the old map, pinned down ---- */

const STEPS = [
  {
    name: "Pin it",
    text: "Black is a street corner or pier today. The line runs to where the old map puts it. Red is the worst one, 44 metres out.",
  },
  {
    name: "Trace it",
    text: "Every solid black shape on the map, 56 of them. Only 14 have a name.",
  },
  {
    name: "Fix the size",
    text: "Blue is what got built: positions from the map, sizes from a 1915 book, and the rows straightened.",
  },
] as const;

export function MapFit() {
  const [step, setStep] = useState(0);
  const [on, setOn] = useState<number | null>(null);
  // the pins are spread out, so it comes in closer for the buildings
  const [left, top, wide] = step === 0 ? [-70, 0, 650] : [-62, 56, 424];
  const foot = top + wide * 0.57;
  const said =
    on === null
      ? "Point at a pin."
      : `${POINTS[on][0]}: ${POINTS[on][5]} m out`;
  return (
    <figure className="plot wide">
      <div className={`toy-steps ${css.cams}`}>
        {STEPS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            {s.name}
          </button>
        ))}
      </div>
      <svg
        className={css.map}
        viewBox={`${left} ${top} ${wide} ${wide * 0.57}`}
        style={{ cursor: "auto", "--k": wide / 650 } as React.CSSProperties}
        role="img"
        aria-label={`Plan of the fair and the streets round it. ${STEPS[step].text}`}
        onPointerLeave={() => setOn(null)}
      >
        <path
          className={css.fade}
          d={INK}
          fill={step === 1 ? "#141414" : "#d6d6d6"}
          opacity={step === 0 ? 0.35 : 1}
        />
        <g className={css.fade} opacity={step === 2 ? 1 : 0}>
          <path d={BOXES} fill="none" stroke={BLUE} strokeWidth="1.6" />
          <circle
            cx={COURT[0]}
            cy={COURT[1]}
            r={COURT[2]}
            fill="none"
            stroke={BLUE}
            strokeWidth="1.6"
          />
          <circle cx={TOWER[0]} cy={TOWER[1]} r="4" fill={BLUE} />
          <text
            x={TOWER[0]}
            y={TOWER[1] + 20}
            textAnchor="middle"
            className="tick-label strong"
          >
            The tower
          </text>
        </g>
        <g className={css.fade} opacity={step === 0 ? 1 : 0}>
          {POINTS.map(([name, x, y, mx, my, far], i) => {
            const tone = far > 40 ? RED : BLUE;
            return (
              <g key={name} onPointerEnter={() => setOn(i)}>
                <circle cx={x} cy={y} r="14" fill="transparent" />
                <circle
                  cx={x}
                  cy={y}
                  r={far / 4}
                  fill="none"
                  stroke={tone}
                  strokeWidth={on === i ? 2 : 1}
                />
                <path
                  d={`M${x} ${y}L${mx} ${my}`}
                  stroke={tone}
                  strokeWidth="2"
                />
                <circle cx={x} cy={y} r="2.2" fill="#141414" />
              </g>
            );
          })}
          <text x="548" y="142" textAnchor="end" className="tick-label strong">
            44.3 m
          </text>
        </g>
        <path
          d={`M${left + 10} ${foot - 8}h${step === 0 ? 125 : 50}`}
          stroke="#141414"
          strokeWidth="1.5"
        />
        <text x={left + 10} y={foot - 13} className="tick-label">
          {step === 0 ? "500 m" : "200 m"}
        </text>
      </svg>
      {step === 0 ? <p className="plot-more">{said}</p> : null}
      <figcaption>{STEPS[step].text}</figcaption>
      <details className="numbers">
        <summary>the numbers</summary>
        <table>
          <thead>
            <tr>
              <th>Pin</th>
              <th>Metres out</th>
            </tr>
          </thead>
          <tbody>
            {POINTS.map((p) => (
              <tr key={p[0]}>
                <td>{p[0]}</td>
                <td>{p[5]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

/* ---- press e ---- */

// the clip is the change, then the same change backwards
const TURN = 82 / 24;

export function PressE() {
  const ref = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(false);

  const press = () => {
    const video = ref.current;
    if (!video) return;
    if (still()) {
      video.currentTime = now ? 0 : TURN - 0.05;
    } else {
      video.currentTime = now ? TURN + 0.05 : 0;
      video.play().catch(() => {});
    }
    setNow(!now);
  };

  const pressRef = useRef(press);
  useEffect(() => {
    pressRef.current = press;
  });

  // the e key works while you can see it, as long as you aren't typing
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let seen = false;
    const watch = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    watch.observe(video);
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.(
        "input:not([type=range]), textarea, [contenteditable]",
      );
      if (!seen || typing || e.repeat || e.metaKey || e.ctrlKey || e.altKey)
        return;
      if (e.key.toLowerCase() === "e") pressRef.current();
    };
    window.addEventListener("keydown", key);
    return () => {
      watch.disconnect();
      window.removeEventListener("keydown", key);
    };
  }, []);

  return (
    <figure className="wide">
      <div className={css.press}>
        <video
          ref={ref}
          src={at("jewel-city-press-e.mp4")}
          width={960}
          height={600}
          muted
          playsInline
          preload="auto"
          aria-label={
            now
              ? "The Marina's houses in 2026, where the fair stood"
              : "The 1915 fair, with the Tower of Jewels in the middle"
          }
          onTimeUpdate={(e) => {
            const video = e.currentTarget;
            // going forward it stops halfway, on 2026
            if (now && !video.paused && video.currentTime >= TURN - 0.12)
              video.pause();
          }}
        />
        <button type="button" onClick={press}>
          E, go to {now ? "1915" : "2026"}
        </button>
      </div>
      <figcaption>Filmed in the app itself. Press the button, or E.</figcaption>
    </figure>
  );
}
