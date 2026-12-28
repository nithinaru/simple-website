import { useRef, useState } from "react";
import { useFrame } from "./use-frame";

/*
 * terran: the five stages of the 3d model, straight out of the pitch video.
 */

const STAGES = [
  {
    name: "Frame",
    say: "Aluminium, three tiers high, with a small computer beside it.",
  },
  {
    name: "Feed",
    say: "Sensors on the frame. The green line carries biofertiliser.",
  },
  { name: "Water", say: "The purple line is water, on its own tank." },
  {
    name: "Trays",
    say: "Flood trays, so the roots sit in water and not soil.",
  },
  { name: "Plants", say: "Holders on top, and it's ready to plant." },
] as const;

export function Rig({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(mini ? 0 : 4);
  const clock = useRef(0);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const to = Math.floor(clock.current / 0.95) % (STAGES.length + 1);
    // hold on the finished one for a beat
    setAt(Math.min(to, STAGES.length - 1));
  });
  return (
    <div ref={boxRef}>
      <div className="toy-rig">
        {STAGES.map((s, i) => (
          // biome-ignore lint/performance/noImgElement: already sized for the page
          <img
            key={s.name}
            src={`/images/projects/terran-${i + 1}.webp`}
            alt={i === at ? `The model so far. ${s.say}` : ""}
            aria-hidden={i !== at}
            width={1400}
            height={738}
            // each stage only adds to the last, so they can just pile up
            style={{ opacity: i === 0 || i === at ? 1 : 0 }}
          />
        ))}
      </div>
      {mini ? null : (
        <>
          <div className="toy-steps">
            {STAGES.map((s, i) => (
              <button
                key={s.name}
                type="button"
                aria-pressed={i === at}
                onClick={() => setAt(i)}
              >
                {i + 1}. {s.name}
              </button>
            ))}
          </div>
          <p className="toy-say" aria-live="polite">
            {STAGES[at].say}
          </p>
        </>
      )}
    </div>
  );
}
