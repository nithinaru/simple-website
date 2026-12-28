import { useRef, useState } from "react";
import { useFrame } from "./use-frame";

/*
 * two pictures of the same place on top of each other, and a cobalt edge to
 * pull across them. the edge is always right under the cursor. a third one is
 * a closer look, so it fades in over the top instead of joining the wipe.
 */

export type Layer = { src: string; alt: string; label: string };

export function Layers({
  layers,
  ratio,
  mini,
  start = 0.5,
}: {
  layers: readonly [Layer, Layer, Layer];
  ratio: string;
  mini?: boolean;
  start?: number;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(start);
  const [close, setClose] = useState(false);

  // by the list it wipes the trees off, looks closer, and starts again
  const clock = useRef(0);
  useFrame(boxRef, (dt) => {
    if (!mini || !dt) return;
    clock.current += dt;
    const t = clock.current % 6.4;
    const part = Math.min(1, Math.max(0, t < 5.6 ? t - 1 : 6.4 - t));
    setAt(part * part * (3 - 2 * part));
    setClose(t > 3 && t < 5.2);
  });

  const on = close ? 2 : at >= 0.995 ? 1 : at <= 0.005 ? 0 : -1;

  return (
    <div className="toy-layers" ref={boxRef}>
      <div className="toy-stack" style={{ aspectRatio: ratio }}>
        {layers.map((layer, i) => (
          // biome-ignore lint/performance/noImgElement: already sized for the page
          <img
            key={layer.src}
            src={layer.src}
            alt={mini ? "" : layer.alt}
            draggable={false}
            style={
              i === 1
                ? { clipPath: `inset(0 ${(1 - at) * 100}% 0 0)` }
                : i === 2
                  ? { opacity: close ? 1 : 0, transition: "opacity 260ms" }
                  : undefined
            }
          />
        ))}
        <i
          style={{
            left: `${at * 100}%`,
            opacity: !close && at > 0.005 && at < 0.995 ? 1 : 0,
          }}
        />
        {mini ? null : (
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={at}
            aria-label="Pull the trees away"
            aria-valuetext={`${Math.round(at * 100)}% of the trees gone`}
            onChange={(e) => {
              setClose(false);
              setAt(Number(e.target.value));
            }}
          />
        )}
      </div>
      {mini ? null : (
        <div className="toy-steps">
          {layers.map((layer, i) => (
            <button
              key={layer.src}
              type="button"
              aria-pressed={on === i}
              onClick={() => {
                setClose(i === 2);
                setAt(i ? 1 : 0);
              }}
            >
              {layer.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
