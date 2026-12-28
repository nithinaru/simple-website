import { useRef, useState } from "react";
import { sized, still, useFrame } from "./use-frame";

/*
 * prompt2pump: every dot is one real molecule from the team's saved search.
 * blue ones push blood genes the way exercise does, grey ones push them back.
 * how many there are depends a lot on when you look.
 */

const TIMES = [
  { when: "20 min in", same: 66, back: 33 },
  { when: "40 min in", same: 39, back: 25 },
  { when: "10 min after", same: 483, back: 256 },
  { when: "15 to 45 min after", same: 539, back: 75 },
  { when: "about 4 hours after", same: 29, back: 4 },
] as const;
const TURN = Math.PI * (3 - Math.sqrt(5));

export function Matches({ mini }: { mini?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(2);
  const now = useRef({ same: 0, back: 0 });
  const clock = useRef(0);

  useFrame(
    canvasRef,
    (dt, t) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const calm = still();
      if (mini && !calm) {
        clock.current += dt;
        const to = Math.floor(clock.current / 1.7) % TIMES.length;
        if (to !== step) setStep(to);
      }
      const { ctx, w, h } = sized(canvas);
      if (!ctx) return;
      const goal = TIMES[step];
      const n = now.current;
      const ease = calm ? 1 : Math.min(1, dt * 5);
      n.same += (goal.same - n.same) * ease;
      n.back += (goal.back - n.back) * ease;
      ctx.clearRect(0, 0, w, h);
      const gap = Math.min(w * 0.3, h * 0.47) / Math.sqrt(539);
      const cloud = (cx: number, count: number, blue: boolean) => {
        const many = Math.round(count);
        for (let i = 0; i < many; i++) {
          const a = i * TURN + (calm ? 0 : t * 0.05) * (blue ? 1 : -1);
          const r = gap * Math.sqrt(i + 0.5);
          ctx.beginPath();
          ctx.arc(
            cx + Math.cos(a) * r,
            h / 2 + Math.sin(a) * r,
            gap * 0.34,
            0,
            Math.PI * 2,
          );
          if (blue) ctx.fill();
          else ctx.stroke();
        }
      };
      ctx.fillStyle = "#1f4fff";
      ctx.strokeStyle = "#8a8a8a";
      ctx.lineWidth = 1;
      cloud(w * 0.33, n.same, true);
      cloud(w * 0.79, n.back, false);
    },
    true,
  );

  const time = TIMES[step];
  return (
    <div>
      <canvas
        ref={canvasRef}
        className="toy-matches"
        role="img"
        aria-label={`${time.when}: ${time.same} molecules match exercise, ${time.back} do the opposite`}
      />
      {mini ? null : (
        <>
          <div className="toy-two">
            <span>
              <b>{time.same}</b> push the same way
            </span>
            <span>
              <b>{time.back}</b> push back
            </span>
          </div>
          <label className="toy-range">
            <input
              type="range"
              min={0}
              max={TIMES.length - 1}
              value={step}
              aria-label="When the blood was taken"
              aria-valuetext={time.when}
              onChange={(e) => setStep(Number(e.target.value))}
            />
            <span className="toy-when">{time.when}</span>
          </label>
        </>
      )}
    </div>
  );
}
