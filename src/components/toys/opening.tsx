import { useEffect, useRef, useState } from "react";
import css from "@/components/stories/in-gods-country.module.css";
import { still } from "./use-frame";

/*
 * in god's country: the film's own opening, then four places in it, on the
 * film's own clock, in the colour each title is.
 */

const END = 9543; // seconds

type Still = {
  file: string;
  name: string;
  at: number;
  ink: string;
  alt: string;
};

const STILLS: readonly Still[] = [
  {
    file: "intro",
    name: "The opening",
    at: 9,
    ink: "#1f4fff",
    alt: "Someone in a hood walks under an oval of blue light, then the title: In God's Country",
  },
  {
    file: "uganda",
    name: "Uganda",
    at: 3749,
    ink: "#a9b400",
    alt: "A helicopter landing on a red dirt airstrip at sunset",
  },
  {
    file: "japan",
    name: "Japan",
    at: 5761,
    ink: "#1fb0a2",
    alt: "A mountain poking out of the clouds, from a plane",
  },
  {
    file: "crater",
    name: "Roden Crater",
    at: 5945,
    ink: "#e41422",
    alt: "The black edge of a crater just before sunrise",
  },
  {
    file: "calabasas",
    name: "Calabasas",
    at: 7276,
    ink: "#1848f0",
    alt: "Three wooden domes, half built, in front of green hills",
  },
];

// every place title in the film. seconds, then its colour
const TITLES = [
  [793, "#e09a2c"],
  [2506, "#ff6222"],
  [3746, "#a9b400"],
  [4228, "#b39a63"],
  [4796, "#ff7898"],
  [5758, "#1fb0a2"],
  [5942, "#e41422"],
  [7273, "#1848f0"],
  [8593, "#fa4a10"],
  [8724, "#d9a31e"],
  [9056, "#a9b400"],
  [9092, "#d9a900"],
] as const;

const px = (s: number) => 4 + (s / END) * 592;
const two = (n: number) => String(n).padStart(2, "0");
const clockOf = (s: number) =>
  `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;

export function Opening({ mini }: { mini?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(0);
  // where the drag really is, between two stills
  const [drag, setDrag] = useState<number | null>(null);

  // the opening only plays while you're looking at it
  useEffect(() => {
    const el = video.current;
    if (!el || still()) return;
    if (on === 0) el.play().catch(() => {});
    else el.pause();
  }, [on]);

  const now = STILLS[on];
  const screen = (
    <div
      className={`toy-dark toy-film ${css.screen}`}
      data-quick={mini ? undefined : ""}
    >
      {STILLS.map((s, i) =>
        i === 0 ? (
          <video
            key={s.file}
            ref={video}
            src="/images/projects/in-gods-country-intro.mp4"
            poster="/images/projects/in-gods-country-title.webp"
            aria-label={s.alt}
            aria-hidden={on !== 0}
            style={{ opacity: on === 0 ? 1 : 0 }}
            muted
            loop
            playsInline
            preload="auto"
          />
        ) : mini ? null : (
          // biome-ignore lint/performance/noImgElement: already sized for the page
          <img
            key={s.file}
            src={`/images/projects/in-gods-country-${s.file}.webp`}
            alt={s.alt}
            aria-hidden={i !== on}
            style={{ opacity: i === on ? 1 : 0 }}
          />
        ),
      )}
    </div>
  );
  if (mini) return screen;

  return (
    <div>
      {screen}
      <div className={css.reel}>
        <svg viewBox="0 0 600 44" aria-hidden="true">
          <line x1="4" x2="596" y1="24" y2="24" stroke="#dcdcdc" />
          {TITLES.map(([at, ink]) => (
            <line
              key={at}
              x1={px(at)}
              x2={px(at)}
              y1="14"
              y2="24"
              stroke={ink}
              strokeWidth="2"
            />
          ))}
          <line
            x1={px(now.at)}
            x2={px(now.at)}
            y1="2"
            y2="30"
            stroke={now.ink}
            strokeWidth="4"
          />
          {drag === null ? null : (
            <circle cx={px(drag)} cy="24" r="4" fill={now.ink} />
          )}
          <text x="4" y="42" className="tick-label">
            0:00:00
          </text>
          <text x="596" y="42" textAnchor="end" className="tick-label">
            2:39:03
          </text>
        </svg>
        <input
          type="range"
          min={0}
          max={END}
          value={drag ?? now.at}
          onPointerUp={() => setDrag(null)}
          onPointerCancel={() => setDrag(null)}
          onBlur={() => setDrag(null)}
          aria-label="Go through the film"
          aria-valuetext={`${clockOf(now.at)}, ${now.name}`}
          onKeyDown={(e) => {
            const step = /^Arrow(Right|Up)$/.test(e.key)
              ? 1
              : /^Arrow(Left|Down)$/.test(e.key)
                ? -1
                : 0;
            if (!step) return;
            e.preventDefault();
            setDrag(null);
            setOn(Math.max(0, Math.min(STILLS.length - 1, on + step)));
          }}
          onChange={(e) => {
            const want = Number(e.target.value);
            setDrag(want);
            let best = 0;
            STILLS.forEach((s, i) => {
              if (Math.abs(s.at - want) < Math.abs(STILLS[best].at - want))
                best = i;
            });
            setOn(best);
          }}
        />
      </div>
      <div className="toy-steps">
        {STILLS.map((s, i) => (
          <button
            key={s.file}
            type="button"
            aria-pressed={i === on}
            onClick={() => setOn(i)}
          >
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
