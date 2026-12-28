import { useState } from "react";
import { at } from "@/components/story-bits";
import { BASS, KICKS, SNARES } from "./etch-data";

/* ---- fourteen commits, one second of the song ---- */

const STEPS = [
  ["11:27", "First light. Mostly a white blob."],
  ["11:33", "Now it reacts to the whole song."],
  ["11:41", "Soft smoke. Very soft."],
  ["11:54", "Rewritten as an actual laser with actual film."],
  ["12:08", "Fog. I said it looked smudged."],
  ["12:11", "Three minutes later, thin fibres instead."],
  ["12:21", "It gets a name, and proper type."],
  ["12:28", "You can turn it now without wiping the picture."],
  ["12:38", "Film colours. A bit bright."],
  ["12:43", "The dots become continuous strokes."],
  ["12:53", "Swappable lights."],
  ["13:02", "Liquid smoke."],
  ["13:10", "A film strip along the bottom, and a lot of smoke."],
  ["19:23", "Finished. The film strip is gone."],
] as const;

export function Steps() {
  const [i, setI] = useState(STEPS.length - 1);
  return (
    <figure className="versions">
      <div className="versions-view" style={{ aspectRatio: "8 / 5" }}>
        {STEPS.map(([when, text], k) => (
          // biome-ignore lint/performance/noImgElement: already sized for the page
          <img
            key={when}
            src={at(`etch-step-${String(k + 1).padStart(2, "0")}.webp`)}
            alt={`etch at ${when}. ${text}`}
            aria-hidden={k !== i}
            loading="lazy"
            style={{ opacity: k === i ? 1 : 0 }}
          />
        ))}
      </div>
      <div className="toy-range">
        <input
          type="range"
          min={0}
          max={STEPS.length - 1}
          value={i}
          aria-label="Go through the versions"
          aria-valuetext={`${STEPS[i][0]}. ${STEPS[i][1]}`}
          onChange={(e) => setI(Number(e.target.value))}
        />
        <span>{STEPS[i][0]}</span>
      </div>
      <figcaption>
        <span className="versions-text">{STEPS[i][1]}</span> Every one is 24
        seconds into the same song.
      </figcaption>
    </figure>
  );
}

/* ---- what it hears ---- */

const BLUE = "#1f4fff";
const px = (s: number) => 44 + (s / 16) * 544;
const py = (v: number) => 176 - v * 150;

export function Heard() {
  return (
    <figure className="plot">
      <p className="plot-label">
        how full the bass is, and every drum it caught, first 16 seconds
      </p>
      <svg
        viewBox="0 0 600 262"
        style={{ cursor: "auto" }}
        role="img"
        aria-label={`Bass level over 16 seconds, with ${KICKS.length} kicks and ${SNARES.length} snares marked under it`}
      >
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1="44" x2="588" y1={py(v)} y2={py(v)} stroke="#ececec" />
            <text x="38" y={py(v) + 3} textAnchor="end" className="tick-label">
              {v * 100}%
            </text>
          </g>
        ))}
        <path
          d={`M${BASS.map(([s, v]) => `${px(s).toFixed(1)} ${py(v).toFixed(1)}`).join("L")}`}
          fill="none"
          stroke="#8f8f8f"
          strokeWidth="1.2"
        />
        {KICKS.map((s) => (
          <line
            key={s}
            x1={px(s)}
            x2={px(s)}
            y1="188"
            y2="204"
            stroke={BLUE}
            strokeWidth="2"
          />
        ))}
        {SNARES.map((s) => (
          <line
            key={s}
            x1={px(s)}
            x2={px(s)}
            y1="210"
            y2="226"
            stroke="#a8a8a8"
            strokeWidth="2"
          />
        ))}
        <text
          x="38"
          y="200"
          textAnchor="end"
          className="tick-label"
          style={{ fill: BLUE }}
        >
          kick
        </text>
        <text x="38" y="222" textAnchor="end" className="tick-label">
          snare
        </text>
        {[0, 4, 8, 12, 16].map((s) => (
          <text
            key={s}
            x={px(s)}
            y="248"
            textAnchor={s === 16 ? "end" : "middle"}
            className="tick-label"
          >
            {s} s
          </text>
        ))}
      </svg>
      <figcaption>
        Recorded from the app while it played. Across the whole song it caught
        161 kicks and 219 snares.
      </figcaption>
    </figure>
  );
}
