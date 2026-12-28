import { useRef, useState } from "react";
import css from "@/components/stories/therapeuo.module.css";
import { still, useFrame } from "./use-frame";

/*
 * therapeuo: the six layers of the insole, off its own site. grab any one and
 * pull, and it stays under your cursor while the rest spread to match.
 */

const LAYERS = [
  {
    name: "Top liner",
    spec: "Antimicrobial fabric",
    say: "The side your foot touches. It's lined with silicone and wicks sweat.",
  },
  {
    name: "Pressure sensors",
    spec: "3 force-sensitive resistors",
    say: "The bit that does the job. Press on one and its resistance drops, so you can turn a step into a number.",
  },
  {
    name: "Cushion",
    spec: "Soft, flexible core",
    say: "Takes the impact, so it still feels like an insole.",
  },
  {
    name: "Battery",
    spec: "120 mAh lithium polymer",
    say: "Flat enough to stand on. The target is three days on one charge.",
  },
  {
    name: "Circuit board",
    spec: "Bendy board, Bluetooth 5.3",
    say: "Reads the sensors and sends the numbers to your phone. The hole is where the battery sits.",
  },
  {
    name: "Base",
    spec: "Carbon fiber",
    say: "Thin and stiff, so the whole thing slides into a normal shoe.",
  },
] as const;

// how far apart the layers sit, as a share of the drawing's width
const SHUT = 0.012;
const OPEN = 0.122;
const MID = (LAYERS.length - 1) / 2;
const clamp = (n: number) => Math.max(SHUT, Math.min(OPEN, n));

export function Therapeuo({ mini }: { mini?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [gap, setGap] = useState(SHUT);
  const [on, setOn] = useState<number | null>(null);
  // where it's heading by itself. null when it's there, or it's in your hand
  const want = useRef<number | null>(OPEN);
  const clock = useRef(0);
  const held = useRef<{
    layer: number | null;
    y: number;
    from: number;
  } | null>(null);

  useFrame(boxRef, (dt) => {
    if (!dt) {
      if (still()) setGap(OPEN);
      return;
    }
    clock.current += dt;
    if (mini) {
      const wave = 0.5 - Math.cos(clock.current * 1.5) / 2;
      setGap(SHUT + (OPEN - SHUT) * wave * wave * (3 - 2 * wave));
      return;
    }
    if (want.current === null || clock.current < 0.45) return;
    const left = want.current - gap;
    if (Math.abs(left) < 0.0004) {
      setGap(want.current);
      want.current = null;
    } else setGap(gap + left * Math.min(1, dt * 5.5));
  });

  const go = (to: number) => {
    clock.current = 1;
    if (still()) setGap(to);
    else want.current = to;
  };
  const apart = gap > (SHUT + OPEN) / 2;

  const stack = (
    <div ref={boxRef} className={css.stack} data-mini={mini ? "" : undefined}>
      {LAYERS.map((l, i) => (
        // biome-ignore lint/a11y/useKeyWithClickEvents: the buttons below do the same
        // biome-ignore lint/performance/noImgElement: already sized for the page
        <img
          key={l.name}
          className={mini ? undefined : "toy-grab"}
          src={`/images/projects/therapeuo-layer-${i + 1}.webp`}
          alt={mini ? "" : `${l.name}: ${l.spec}`}
          draggable={false}
          data-dim={!mini && apart && on !== null && on !== i ? "" : undefined}
          style={{
            zIndex: LAYERS.length - i,
            transform: `translate(-50%, calc(-50% + ${((i - MID) * gap * 100).toFixed(2)}cqw))`,
          }}
          onClick={() => apart && setOn(i)}
          onPointerEnter={(e) =>
            e.pointerType === "mouse" && !held.current && apart && setOn(i)
          }
          onPointerDown={(e) => {
            if (mini || e.button) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            want.current = null;
            clock.current = 1;
            // shut, every layer's in the same place, so the pull picks one
            const layer = gap > SHUT * 2.5 ? i : null;
            if (layer !== null) setOn(layer);
            held.current = { layer, y: e.clientY, from: gap };
          }}
          onPointerMove={(e) => {
            const h = held.current;
            const w = boxRef.current?.clientWidth;
            if (!h || !w) return;
            const by = (e.clientY - h.y) / w;
            if (h.layer === null) {
              if (Math.abs(by) < 0.006) return;
              h.layer = by < 0 ? 0 : LAYERS.length - 1;
            }
            setGap(clamp(h.from + by / (h.layer - MID)));
          }}
          onLostPointerCapture={() => {
            held.current = null;
          }}
        />
      ))}
    </div>
  );
  if (mini) return stack;

  const now = on === null ? null : LAYERS[on];
  return (
    <div>
      {stack}
      <div className="toy-steps">
        {LAYERS.map((l, i) => (
          <button
            key={l.name}
            type="button"
            aria-pressed={i === on}
            onClick={() => {
              setOn(i);
              go(OPEN);
            }}
          >
            {l.name}
          </button>
        ))}
      </div>
      <p className={`toy-say ${css.say}`} aria-live="polite">
        {now ? (
          <>
            <b>{now.spec}.</b> {now.say}
          </>
        ) : (
          "Six layers, and the whole thing's designed to be under 3 millimeters thick. Pick one."
        )}
      </p>
      <button
        type="button"
        className="toy-do"
        onClick={() => go(apart ? SHUT : OPEN)}
      >
        {apart ? "Squash it flat" : "Pull it apart"}
      </button>
    </div>
  );
}
