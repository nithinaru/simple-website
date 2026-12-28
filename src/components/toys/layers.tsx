import { useRef, useState } from "react";
import { useFrame } from "./use-frame";

/*
 * pictures of the same place on top of each other, and a cobalt edge to pull
 * across them. more than two and it runs through them all in turn.
 */

export type Layer = { src: string; alt: string; label: string };

export function Layers({
  layers,
  ratio,
  mini,
  start = 0.5,
}: {
  layers: readonly Layer[];
  ratio: string;
  mini?: boolean;
  start?: number;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(start);
  const last = layers.length - 1;

  // on its own it rests on each picture, then wipes to the next and back
  const clock = useRef(0);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const lap = clock.current / 1.5;
    const step = Math.floor(lap) % (last * 2);
    const part = Math.min(1, Math.max(0, (lap % 1) * 2.2 - 1.2));
    const ease = part * part * (3 - 2 * part);
    setAt(step < last ? step + ease : 2 * last - step - ease);
  });

  const top = Math.min(last - 1, Math.floor(at));
  const edge = (at - top) * 100;
  const shown = layers[Math.round(at)];

  return (
    <div
      className="toy-layers"
      ref={boxRef}
      data-many={last > 1 ? "" : undefined}
    >
      <div className="toy-stack" style={{ aspectRatio: ratio }}>
        {layers.map((layer, i) => (
          // biome-ignore lint/performance/noImgElement: already sized for the page
          <img
            key={layer.src}
            src={layer.src}
            alt={mini ? "" : layer.alt}
            loading={i < 2 ? undefined : "lazy"}
            draggable={false}
            style={{
              clipPath:
                i <= top
                  ? undefined
                  : `inset(0 ${i === top + 1 ? 100 - edge : 100}% 0 0)`,
            }}
          />
        ))}
        <i
          style={{
            left: `${edge}%`,
            opacity: edge > 0.5 && edge < 99.5 ? 1 : 0,
          }}
        />
        {mini ? null : (
          <input
            type="range"
            min={0}
            max={last}
            step={0.002}
            value={at}
            aria-label="Pull across the pictures"
            aria-valuetext={shown.label}
            onChange={(e) => setAt(Number(e.target.value))}
            style={{ "--at": `${(at / last) * 100}%` } as React.CSSProperties}
          />
        )}
      </div>
      {mini ? null : (
        <div className="toy-steps">
          {layers.map((layer, i) => (
            <button
              key={layer.src}
              type="button"
              aria-pressed={Math.round(at) === i}
              onClick={() => setAt(i)}
            >
              {layer.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
