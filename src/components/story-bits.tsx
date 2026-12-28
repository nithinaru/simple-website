import { useEffect, useRef } from "react";
import { still } from "@/components/toys/use-frame";

/* the pictures, clips and links the project pages share */

export const at = (file: string) => `/images/projects/${file}`;

export function Pic({
  file,
  alt,
  w,
  h,
  children,
}: {
  file: string;
  alt: string;
  w: number;
  h: number;
  children?: React.ReactNode;
}) {
  return (
    <figure>
      {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
      <img src={at(file)} alt={alt} width={w} height={h} loading="lazy" />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}

/** a silent clip that plays while you can see it, or one with sound to press */
export function Clip({
  file,
  alt,
  w,
  h,
  loud,
  children,
}: {
  file: string;
  alt: string;
  w: number;
  h: number;
  loud?: boolean;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || loud) return;
    if (still()) {
      video.controls = true;
      return;
    }
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, [loud]);
  return (
    <figure>
      <video
        ref={ref}
        src={at(file)}
        width={w}
        height={h}
        aria-label={alt}
        muted={!loud}
        loop={!loud}
        controls={loud}
        playsInline
        preload="metadata"
        poster={loud ? at(file.replace(".mp4", ".webp")) : undefined}
      />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}

export const Out = ({ to, children }: { to: string; children: string }) => (
  <a className="lnk" href={to} target="_blank" rel="noreferrer">
    <span className="lnk-t">{children}</span>
  </a>
);

export const Pranav = () => (
  <Out to="https://github.com/PranavAchar01">Pranav Achar</Out>
);

/** the ones pranav and i built, with whatever else needs saying */
export const Thanks = ({ children }: { children: React.ReactNode }) => (
  <p className="thanks">
    Built with <Pranav />. {children}
  </p>
);
