import { useRef, useState } from "react";
import { Versions } from "@/components/notebook";
import { at } from "@/components/story-bits";
import { useFrame } from "@/components/toys/use-frame";

/* ---- the same moment in all six cuts ---- */

const MOMENTS = {
  "the opening": [
    "Butterfly wings, cut out and arranged. Every picture is a still.",
    "Real footage arrives. This one's a drawn sunrise.",
    "A title card. The o is a round thing you fall into.",
    "No title. It just starts asking.",
    "Same galaxy, its own colour and grain.",
    "Kept. The film comes back to this shot halfway.",
  ],
  "a question": [
    "Could we read the unreadable?",
    "The same question, now over moving footage.",
    "The word falls to bits as you read it.",
    "New question. Could we stop the storm?",
    "Bigger, and the shot gets its own look.",
    "The one that stayed.",
  ],
  "keep scrolling": [
    "Or we could keep scrolling. Over the whole Earth.",
    "A hand and a phone instead.",
    "The feed gets longer.",
    "Now you can see who's scrolling.",
    "Darker, so the phone does the lighting.",
    "This is the frame it rewinds from.",
  ],
  "the last line": [
    "Cream paper, one butterfly.",
    "The sunrise takes over the ending.",
    "Same line, inkier letters.",
    "Same line, in the typeface that stayed.",
    "Still asking what you're doing today.",
    "Two words. Keep asking.",
  ],
} as const;
const FILES = {
  "the opening": "open",
  "a question": "ask",
  "keep scrolling": "scroll",
  "the last line": "last",
} as const;
type Moment = keyof typeof MOMENTS;

export function Cuts() {
  const [on, setOn] = useState<Moment>("keep scrolling");
  return (
    <div className="wide">
      <div className="toy-steps" style={{ marginBottom: "0.9em" }}>
        {(Object.keys(MOMENTS) as Moment[]).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={on === m}
            onClick={() => setOn(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <Versions
        ratio="16 / 9"
        alt={`The film, ${on}`}
        shots={MOMENTS[on].map((text, i) => ({
          file: `ordinary-days-${FILES[on]}-${i + 1}.webp`,
          when: `cut ${i + 1}`,
          text,
        }))}
      />
    </div>
  );
}

/* ---- the rewind, as a graph you can drag ---- */

const BLUE = "#1f4fff";
const GREY = "#a8a8a8";
// the clip is seconds 14 to 21 of the film, and every number is a frame
const FROM = 350;
const TO = 524;
const GRAB = 373;
const BACK = 428;
const DROP = 513;

/** which frame of the film you see at frame n. the same sums as film/main.py */
const shown = (n: number) => {
  if (n < GRAB || n >= DROP) return n;
  if (n >= BACK) return 0;
  const x = (n - GRAB) / (BACK - GRAB);
  return Math.max(0, 372 * (1 - (0.11 * x + 0.89 * x ** 2.05)));
};
const px = (n: number) => 44 + ((n - FROM) / (TO - FROM)) * 548;
const py = (f: number) => 214 - (f / 530) * 196;
const line = (a: number, b: number) =>
  Array.from({ length: b - a + 1 }, (_, i) => {
    const n = a + i;
    return `${i ? "L" : "M"}${px(n).toFixed(1)} ${py(shown(n)).toFixed(1)}`;
  }).join("");
const PATH = line(FROM, DROP - 1) + line(DROP, TO);

export function Rewind() {
  const figure = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [n, setN] = useState(FROM);
  const [playing, setPlaying] = useState(false);

  // while it plays, the dot follows the film
  useFrame(
    figure,
    () => {
      const v = video.current;
      if (!v || v.paused) return;
      setN(Math.min(TO, FROM + Math.round(v.currentTime * 25)));
    },
    true,
  );

  return (
    <figure className="plot" ref={figure}>
      <video
        ref={video}
        src={at("ordinary-days-rewind.mp4")}
        width={640}
        height={360}
        style={{ display: "block", width: "100%", height: "auto" }}
        muted
        playsInline
        preload="auto"
        aria-label="The film running backwards to its first shot, which shrinks to a dot"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <p className="plot-label" style={{ marginTop: "1.2em" }}>
        which frame of the film you&rsquo;re looking at
      </p>
      <div className="commits-strip">
        <svg viewBox="0 0 600 250" aria-hidden="true">
          {[0, 100, 200, 300, 400, 500].map((f) => (
            <g key={f}>
              <line x1="44" x2="592" y1={py(f)} y2={py(f)} stroke="#ececec" />
              <text
                x="38"
                y={py(f) + 3}
                textAnchor="end"
                className="tick-label"
              >
                {f}
              </text>
            </g>
          ))}
          {[14, 16, 18, 20].map((s) => (
            <text
              key={s}
              x={px(s * 25)}
              y="234"
              textAnchor={s === 14 ? "start" : "middle"}
              className="tick-label"
            >
              {s} s
            </text>
          ))}
          <path
            d={`M${px(FROM)} ${py(FROM)}L${px(TO)} ${py(TO)}`}
            stroke={GREY}
            strokeDasharray="3 4"
          />
          <text x={px(446)} y={py(478)} textAnchor="end" className="tick-label">
            A normal film
          </text>
          <path d={PATH} fill="none" stroke={BLUE} strokeWidth="2" />
          <text x={px(414)} y={py(190)} className="tick-label strong">
            back to frame 0
          </text>
          <text
            x={px(470)}
            y={py(0) - 8}
            textAnchor="middle"
            className="tick-label strong"
          >
            A galaxy shrinks to a dot
          </text>
          <line
            x1={px(n)}
            x2={px(n)}
            y1="18"
            y2="214"
            stroke={BLUE}
            strokeOpacity="0.35"
          />
          <circle
            cx={px(n)}
            cy={py(shown(n))}
            r="5"
            fill="#fff"
            stroke={BLUE}
            strokeWidth="2"
          />
        </svg>
        <input
          type="range"
          min={FROM}
          max={TO}
          value={n}
          aria-label="Drag through the rewind"
          aria-valuetext={`frame ${n} of the finished film shows frame ${Math.round(shown(n))}`}
          onChange={(e) => {
            const to = Number(e.target.value);
            setN(to);
            const v = video.current;
            if (!v) return;
            v.pause();
            v.currentTime = Math.min(6.98, (to - FROM) / 25 + 0.01);
          }}
        />
      </div>
      <div className="toy-range">
        <button
          type="button"
          className="toy-do"
          onClick={() => {
            const v = video.current;
            if (!v) return;
            if (!v.paused) v.pause();
            else v.play().catch(() => {});
          }}
        >
          {playing ? "Stop" : "Play"}
        </button>
        <span>
          ask for {n}, get {Math.round(shown(n))}
        </span>
      </div>
      <figcaption>
        Seconds 14 to 21, silent. Drag across the graph. The curve is the same
        sum the film uses.
      </figcaption>
    </figure>
  );
}
