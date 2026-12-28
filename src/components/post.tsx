import { useEffect, useRef, useState } from "react";

const X = "https://platform.twitter.com";

/**
 * a post from x, with its live likes. it's just x's own frame, without the
 * script they'd like you to add; the frame says how tall it wants to be.
 */
export function Post({
  id,
  note,
  tall: guess,
}: {
  id: string;
  note?: string;
  /** about how tall it ends up, on a phone and on a computer */
  tall: readonly [number, number];
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [tall, setTall] = useState(0);
  useEffect(() => {
    const hear = (e: MessageEvent) => {
      if (e.origin !== X || e.source !== ref.current?.contentWindow) return;
      const said = e.data?.["twttr.embed"];
      const height = said?.params?.[0]?.height;
      if (said?.method === "twttr.private.resize" && height) setTall(height);
    };
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, []);
  return (
    <figure className="post">
      <iframe
        ref={ref}
        title="The post on X"
        src={`${X}/embed/Tweet.html?id=${id}&dnt=true&theme=light&conversation=none`}
        allowFullScreen
        style={
          {
            height: tall || undefined,
            "--phone": `${guess[0]}px`,
            "--desk": `${guess[1]}px`,
          } as React.CSSProperties
        }
      />
      <figcaption>
        {note ? `${note} ` : null}
        <a
          className="lnk"
          href={`https://x.com/nithinaru/status/${id}`}
          target="_blank"
          rel="noreferrer"
        >
          <span className="lnk-t">See it on X</span>
        </a>
      </figcaption>
    </figure>
  );
}
