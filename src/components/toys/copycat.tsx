import { useEffect, useRef, useState } from "react";
import { still } from "./use-frame";

/*
 * player two: the real thing. a person in an exercise video on the left, and a
 * simulated robot doing the same move on the right. five clips, 3 s each.
 */

const CLIPS = [
  ["Press", "Unitree G1, a humanoid"],
  ["Side raise", "SO-101, an arm for your desk"],
  ["Gym press", "Unitree G1, a humanoid"],
  ["One arm", "SO-101, an arm for your desk"],
  ["Heavy press", "Unitree G1, a humanoid"],
] as const;
const EACH = 3;

export function Copycat({ mini }: { mini?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [at, setAt] = useState(0);
  // one clip on repeat once you've picked it
  const [only, setOnly] = useState<number | null>(null);
  const [run, setRun] = useState(true);

  useEffect(() => {
    if (still()) setRun(false);
    else ref.current?.play().catch(() => setRun(false));
  }, []);

  const pick = (i: number) => {
    const el = ref.current;
    if (!el) return;
    el.currentTime = i * EACH + 0.02;
    setOnly(i);
    setAt(i);
    if (!still()) {
      el.play().catch(() => {});
      setRun(true);
    }
  };

  const video = (
    <video
      ref={ref}
      className="toy-reel"
      src="/images/projects/player-two-reel.mp4"
      width={972}
      height={576}
      aria-label="People lifting weights in videos, each beside a simulated robot making the same move"
      muted
      loop
      playsInline
      preload="auto"
      onTimeUpdate={(e) => {
        const el = e.currentTarget;
        if (only !== null && el.currentTime > (only + 1) * EACH - 0.25)
          el.currentTime = only * EACH + 0.02;
        const now = Math.min(4, Math.floor(el.currentTime / EACH));
        if (now !== at) setAt(now);
      }}
    />
  );
  if (mini) return video;

  return (
    <div>
      {video}
      <div className="toy-two" style={{ marginTop: "0.6em" }}>
        <span>The video</span>
        <span>{CLIPS[at][1]}</span>
      </div>
      <div className="toy-steps">
        {CLIPS.map(([name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === at}
            onClick={() => pick(i)}
          >
            {name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            if (run) ref.current?.pause();
            else ref.current?.play().catch(() => {});
            setRun(!run);
          }}
        >
          {run ? "Stop" : "Play"}
        </button>
      </div>
    </div>
  );
}
