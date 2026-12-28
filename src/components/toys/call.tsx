import { useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";
import { still, useFrame } from "./use-frame";

/*
 * healthflow: the demo call, start to finish. the paramedic talks, the usual
 * drug gets written down, and one word from the call crosses it out.
 */

const SAID =
  "68-year-old male, suspected stroke, left-side paralysis, on Warfarin for atrial fibrillation".split(
    " ",
  );
const KEY = SAID.indexOf("Warfarin");
const STEPS = [
  "Voice",
  "Structure",
  "History",
  "Diagnosis",
  "Plan",
  "Drug check",
  "Safety",
  "Supervisor",
  "Doctor",
];
const STRIKE = [
  gen.line(2, 11, 98, 9, {
    seed: 5,
    roughness: 0.7,
    stroke: "#1f4fff",
    disableMultiStroke: true,
  }),
];
const BARS = Array.from({ length: 46 }, (_, i) => ({
  x: i * 8 + 4,
  h: 5 + ((i * 37) % 23) + ((i * 13) % 11),
}));

export function Call({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(mini ? 0 : 1);
  const [playing, setPlaying] = useState(false);
  useFrame(boxRef, (dt) => {
    if (!dt || !(mini || playing)) return;
    const to = at + dt / 9;
    if (to < 1) setAt(to);
    else if (mini) setAt(to > 1.25 ? 0 : to);
    else {
      setAt(1);
      setPlaying(false);
    }
  });

  const heard = Math.floor((at / 0.5) * SAID.length);
  const step = Math.min(STEPS.length - 1, Math.floor(at * STEPS.length));
  return (
    <div ref={boxRef} className="toy-call" data-mini={mini ? "" : undefined}>
      <svg viewBox="0 0 368 44" aria-hidden="true" className="call-voice">
        {BARS.map((b, i) => (
          <rect
            key={b.x}
            x={b.x}
            y={22 - b.h / 2}
            width="3"
            height={b.h}
            rx="1.5"
            fill={i / BARS.length < at / 0.5 ? "#141414" : "#d9d9d9"}
          />
        ))}
      </svg>
      <p>
        {SAID.map((w, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: one fixed sentence
            key={i}
            data-heard={i < heard ? "" : undefined}
            data-key={i === KEY && at > 0.68 ? "" : undefined}
          >
            {w}{" "}
          </span>
        ))}
      </p>
      <ul>
        <li data-in={at > 0.55 ? "" : undefined}>
          <span className="call-out" data-off={at > 0.74 ? "" : undefined}>
            tPA
            <svg
              viewBox="0 0 100 20"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <Paths shapes={STRIKE} fixedWeight />
            </svg>
          </span>
          <small data-in={at > 0.74 ? "" : undefined}>
            Blocked by the demo&rsquo;s rule: not with Warfarin
          </small>
        </li>
        <li data-in={at > 0.85 ? "" : undefined}>
          Mechanical thrombectomy <small data-in="">Goes to the doctor</small>
        </li>
      </ul>
      {mini ? null : (
        <>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s} data-on={i <= step ? "" : undefined}>
                {s}
              </li>
            ))}
          </ol>
          <div className="toy-range">
            <button
              type="button"
              className="toy-do"
              onClick={() => {
                if (still()) {
                  setAt(at < 1 ? 1 : 0);
                  return;
                }
                if (!playing && at >= 1) setAt(0);
                setPlaying(!playing);
              }}
            >
              {playing ? "Stop" : "Play the call"}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={at}
              aria-label="How far through the call"
              aria-valuetext={STEPS[step]}
              onChange={(e) => {
                setPlaying(false);
                setAt(Number(e.target.value));
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}
