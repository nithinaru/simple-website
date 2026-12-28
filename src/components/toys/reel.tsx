import { useEffect, useRef } from "react";
import { still } from "./use-frame";

/** a short silent clip of the real thing, for the ones that film well */
export function Reel({
  file,
  alt,
  w,
  h,
}: {
  file: string;
  alt: string;
  w: number;
  h: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!still()) ref.current?.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      className="toy-reel"
      src={`/images/projects/${file}`}
      width={w}
      height={h}
      aria-label={alt}
      muted
      loop
      playsInline
      preload="auto"
    />
  );
}
