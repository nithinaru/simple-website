import { useEffect, useRef, useState } from "react";
import { still } from "./use-frame";

/*
 * ordinary days: the film, sped through. halfway in it runs backwards, so
 * here you can too. pull the strip either way.
 */

const FRAMES = 181;

export function Film({ mini }: { mini?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || still()) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  const go = (to: number) => {
    setFrame(to);
    const video = videoRef.current;
    if (!video?.duration) return;
    video.pause();
    video.currentTime = (to / FRAMES) * video.duration;
  };

  const video = (
    <video
      ref={videoRef}
      className="toy-dark toy-film"
      src="/images/projects/ordinary-days.mp4"
      poster="/images/projects/film-questions.webp"
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="The film, sped through without sound"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onTimeUpdate={(e) => {
        const v = e.currentTarget;
        if (mini || v.paused || !v.duration) return;
        setFrame(Math.round((v.currentTime / v.duration) * (FRAMES - 1)));
      }}
    />
  );
  if (mini) return video;
  return (
    <div>
      {video}
      <div className="toy-range">
        <button
          type="button"
          className="toy-do"
          onClick={() => {
            const v = videoRef.current;
            if (v?.paused) v.play().catch(() => {});
            else v?.pause();
          }}
        >
          {playing ? "Stop" : "Play"}
        </button>
        <input
          type="range"
          min={0}
          max={FRAMES - 1}
          value={frame}
          aria-label="Frame"
          onChange={(e) => go(Number(e.target.value))}
        />
        <span>{String(frame).padStart(3, "0")}</span>
      </div>
    </div>
  );
}
