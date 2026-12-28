import { useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";

/*
 * a mark not everyone will know, corrected by hand: point at it and it's
 * struck out in cobalt, with what it's really called written in beside it.
 * nothing else moves. it closes its paragraph, so there's usually room; if
 * there isn't, it goes just above, the way you'd correct it on paper.
 */

const STRIKE = [
  gen.curve(
    [
      [2, 24],
      [30, 17],
      [64, 19],
      [98, 9],
    ],
    { seed: 23, roughness: 1.3, stroke: "#1f4fff", strokeWidth: 2.2 },
  ),
];

export function Aka({
  word,
  means,
  mark,
}: {
  word: string;
  means: string;
  mark: React.ReactNode;
}) {
  const [on, setOn] = useState(false);
  const [above, setAbove] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const meansRef = useRef<HTMLSpanElement>(null);

  const open = () => {
    const from = ref.current?.getBoundingClientRect();
    const wide = meansRef.current?.offsetWidth ?? 0;
    setAbove(!!from && from.right + wide + 12 > window.innerWidth);
    setOn(true);
  };
  return (
    <button
      ref={ref}
      type="button"
      className="aka fade"
      data-on={on ? "" : undefined}
      data-above={above ? "" : undefined}
      aria-label={`${word}, short for ${means}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && open()}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOn(false)}
      onClick={(e) => {
        // a mouse is already showing it; a tap or the keyboard toggles
        const { pointerType } = e.nativeEvent as PointerEvent;
        if (pointerType === "mouse") return;
        if (on) setOn(false);
        else open();
      }}
      onBlur={() => setOn(false)}
    >
      <span className="aka-mark">
        {mark}
        <svg viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
          <Paths shapes={STRIKE} fixedWeight />
        </svg>
      </span>
      <span className="aka-stop tx">.</span>
      <span ref={meansRef} className="aka-means" aria-hidden="true">
        <span className="tx">
          {means}
          {above ? null : "."}
        </span>
      </span>
    </button>
  );
}
