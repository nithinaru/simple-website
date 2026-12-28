import { useRef, useState } from "react";
import { at } from "@/components/story-bits";
import { useFrame } from "@/components/toys/use-frame";
import css from "./therapeuo.module.css";

const LIMIT = 50;
const MOST = 160;
const px = (lb: number) => 8 + (lb / MOST) * 584;

type Go = { lb: number; helped: boolean };

/**
 * stop at fifty pounds without a number to look at. how fast the weight comes
 * on is random and made up, or you'd learn the timing instead of the feeling.
 */
export function GuessFifty() {
  const ref = useRef<HTMLElement>(null);
  const [helped, setHelped] = useState(false);
  const [lb, setLb] = useState(0);
  const [down, setDown] = useState(false);
  const [goes, setGoes] = useState<readonly Go[]>([]);
  const pace = useRef(60);

  useFrame(
    ref,
    (dt) => {
      if (down) setLb(Math.min(MOST, lb + dt * pace.current));
    },
    true,
  );

  const press = () => {
    pace.current = 25 + Math.random() * 65;
    setLb(0);
    setDown(true);
  };
  const lift = () => {
    if (!down) return;
    setDown(false);
    setGoes([...goes.slice(-11), { lb: Math.round(lb), helped }]);
  };
  const last = goes.at(-1);
  const over = helped && down && lb > LIMIT;
  const off = last ? last.lb - LIMIT : 0;

  return (
    <figure className="plot" ref={ref}>
      <div className={`toy-steps ${css.modes}`}>
        {[false, true].map((m) => (
          <button
            key={String(m)}
            type="button"
            aria-pressed={helped === m}
            onClick={() => {
              setDown(false);
              setLb(0);
              setHelped(m);
            }}
          >
            {m ? "With the insole" : "Just guess"}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={css.pad}
        data-over={over ? "" : undefined}
        aria-label="Press and hold to put weight on it. Let go at 50 pounds."
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (e.button) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          press();
        }}
        onPointerUp={lift}
        onPointerCancel={lift}
        onBlur={lift}
        onKeyDown={(e) => {
          if (e.key !== " " && e.key !== "Enter") return;
          e.preventDefault();
          if (!e.repeat && !down) press();
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") lift();
        }}
      >
        <b>
          {down ? (helped ? Math.round(lb) : "?") : last ? last.lb : "0"} lb
        </b>
        {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
        <img
          src={at("therapeuo-layer-1.webp")}
          alt=""
          width={1100}
          height={211}
          style={{ transform: down ? "translateY(5px) scaleY(0.86)" : "none" }}
        />
        <span>
          {down
            ? over
              ? "Threshold exceeded"
              : "Let go at 50"
            : "Press and hold to step on it"}
        </span>
      </button>
      <p className={`toy-say ${css.verdict}`} aria-live="polite">
        {down || !last
          ? "Your limit is 50 pounds. Let go when you think you're there."
          : off === 0
            ? "Exactly 50. Do it again."
            : `${last.lb} pounds, so ${Math.abs(off)} ${off > 0 ? "over" : "under"}.${
                !last.helped && Math.abs(off) > 5
                  ? " Now try it with the insole."
                  : ""
              }`}
      </p>
      <svg
        viewBox="0 0 600 62"
        role="img"
        aria-label={`Your tries, in pounds: ${goes.map((g) => g.lb).join(", ") || "none yet"}. The limit is 50.`}
      >
        <line x1="8" x2="592" y1="34" y2="34" stroke="#dcdcdc" />
        <line
          x1={px(LIMIT)}
          x2={px(LIMIT)}
          y1="14"
          y2="44"
          stroke="#c8432b"
          strokeWidth="2"
        />
        <text
          x={px(LIMIT)}
          y="10"
          textAnchor="middle"
          className="tick-label strong"
        >
          the limit
        </text>
        {[0, 50, 100, 150].map((n) => (
          <text
            key={n}
            x={px(n)}
            y="58"
            textAnchor={n ? "middle" : "start"}
            className="tick-label"
          >
            {n ? n : "0 lb"}
          </text>
        ))}
        {goes.map((g, i) => (
          <circle
            // biome-ignore lint/suspicious/noArrayIndexKey: tries stay in order
            key={i}
            cx={px(g.lb)}
            cy="34"
            r="6"
            fill={g.helped ? "#1f4fff" : "#fff"}
            stroke={g.helped ? "#1f4fff" : "#141414"}
            strokeWidth="1.5"
            opacity={i === goes.length - 1 ? 1 : 0.5}
          />
        ))}
      </svg>
      <figcaption>
        <i className={css.key} />
        Guessing. <i className={css.key} data-with="" />
        With the insole. It&rsquo;s a game, not a real sensor, and the weight
        comes on at a different speed each time.
      </figcaption>
    </figure>
  );
}

/** the film. nothing loads from youtube's player until you press it */
export function Film() {
  const [on, setOn] = useState(false);
  return (
    <figure>
      {on ? (
        <div className={css.film}>
          <iframe
            src="https://www.youtube-nocookie.com/embed/kmYGtSsVqA0?autoplay=1&rel=0"
            title="Introducing Therapeuo"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <button type="button" className={css.film} onClick={() => setOn(true)}>
          {/* biome-ignore lint/performance/noImgElement: youtube's own cover */}
          <img
            src="https://i.ytimg.com/vi/kmYGtSsVqA0/hqdefault.jpg"
            alt=""
            loading="lazy"
          />
          <span>Play the film, 1:11</span>
        </button>
      )}
      <figcaption>
        Introducing Therapeuo, 29 May 2026. Me, Om and Kabir.
      </figcaption>
    </figure>
  );
}
