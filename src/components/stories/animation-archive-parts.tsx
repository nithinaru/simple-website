import { useEffect, useRef, useState } from "react";
import { at } from "@/components/story-bits";
import s from "./animation-archive.module.css";

/* ---- boards out of the paper files ---- */

export type Board = {
  file: string;
  title: string;
  fate: "Built" | "Cut" | "Not built";
  text: string;
};

/** one board big, the rest under it. each one says what happened to it */
export function Boards({
  boards,
  children,
}: {
  boards: readonly Board[];
  children?: React.ReactNode;
}) {
  const [on, setOn] = useState(0);
  const b = boards[on];
  return (
    <figure className={`wide ${s.boards}`}>
      {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
      <img
        className={s.board}
        src={at(b.file)}
        alt={`Paper board: ${b.title}`}
        width={1200}
        height={750}
        loading="lazy"
      />
      <div className={s.strip}>
        {boards.map((x, i) => (
          <button
            key={x.file}
            type="button"
            aria-label={x.title}
            aria-pressed={i === on}
            onClick={() => setOn(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
          >
            {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
            <img
              src={at(x.file)}
              alt=""
              width={1200}
              height={750}
              loading="lazy"
            />
          </button>
        ))}
      </div>
      <figcaption>
        <p className={s.told} aria-live="polite">
          <span className={s.fate} data-fate={b.fate}>
            {b.fate}
          </span>
          <b>{b.title}.</b> {b.text}
        </p>
        {children}
      </figcaption>
    </figure>
  );
}

/** the board and the page it turned into, on top of each other */
export function Wipe({
  paper,
  built,
  alt,
  children,
}: {
  paper: string;
  built: string;
  alt: string;
  children?: React.ReactNode;
}) {
  const [cut, setCut] = useState(50);
  return (
    <figure className="wide">
      <div className={s.reelwipe}>
        {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
        <img src={at(built)} alt={`${alt}, built`} loading="lazy" />
        {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
        <img
          src={at(paper)}
          alt={`${alt}, on Paper`}
          loading="lazy"
          style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }}
        />
        <i style={{ left: `${cut}%` }} />
        <input
          type="range"
          min="0"
          max="100"
          step="0.5"
          value={cut}
          aria-label="Slide between the Paper board and the built page"
          aria-valuetext={`${Math.round(cut)}% Paper`}
          onChange={(e) => setCut(Number(e.target.value))}
        />
      </div>
      <p className={s.sides}>
        <span>Paper</span>
        <span>Built</span>
      </p>
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}

/* ---- the sounds, made the way the site makes them ---- */

type Take = "first" | "last";
type Name = "tick" | "key" | "pick" | "gather" | "scatter";

const LINES = 11;
const LAND = 0.12; // the site waits 540ms for the tiles. here there's nothing to wait for

/** plays one sound into a context and says how long it needs */
const voice = (c: BaseAudioContext, take: Take, name: Name, t: number) => {
  const out = c.createGain();
  out.gain.value = take === "first" ? 1 : 1.6;
  out.connect(c.destination);

  // a few ms of noise, through a narrow filter
  const click = (
    when: number,
    freq: number,
    decay: number,
    gain: number,
    q: number,
  ) => {
    const n = Math.round(Math.min(c.sampleRate * 0.03, decay * 8));
    const noise = c.createBuffer(1, n, c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < n; i++)
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / decay);
    const src = c.createBufferSource();
    src.buffer = noise;
    const band = c.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = freq * (1 + (Math.random() - 0.5) * 0.08);
    band.Q.value = q;
    const g = c.createGain();
    g.gain.value = gain;
    src.connect(band).connect(g).connect(out);
    src.start(when);
  };
  // the low thump under the first version
  const knock = (when: number, freq: number, gain: number, len = 0.05) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(freq, when);
    o.frequency.exponentialRampToValueAtTime(freq * 0.6, when + len);
    g.gain.setValueAtTime(gain, when);
    g.gain.exponentialRampToValueAtTime(0.0001, when + len);
    o.connect(g).connect(out);
    o.start(when);
    o.stop(when + len + 0.01);
  };
  const threads = (f: (d: number, when: number) => void) => {
    const mid = (LINES - 1) / 2;
    for (let i = 0; i < LINES; i++) {
      const d = Math.abs(i - mid);
      f(d, LAND + (d * 18 + 168) / 1000);
    }
  };

  if (take === "first") {
    if (name === "tick") click(0, 2000 + t * 2200, 14, 2.6 - t * 1.2, 9);
    if (name === "key") {
      click(0, 2600, 34, 2.2, 5);
      knock(0, 150, 0.18);
      click(0.065, 3600, 16, 0.9, 7);
    }
    if (name === "pick") {
      click(0, 1900, 32, 2.2, 5);
      click(0.002, 4000, 22, 1.4, 8);
      knock(0, 220, 0.12, 0.04);
    }
    if (name === "gather") {
      for (let i = 0; i < 14; i++)
        click(
          LAND - 0.07 + Math.random() * 0.11,
          1500 + Math.random() * 1500,
          10,
          0.55,
          4,
        );
      knock(LAND, 110, 0.15, 0.08);
      threads((d, when) => click(when, 2800 + d * 260, 10, 0.5, 10));
    }
    if (name === "scatter")
      for (let i = 0; i < 10; i++)
        click(
          i * 0.014 + Math.random() * 0.01,
          3000 - i * 140,
          10,
          0.5 - i * 0.03,
          4,
        );
    return;
  }
  if (name === "tick") click(0, 2400 + t * 1500, 12, 1.1 - t * 0.35, 8);
  if (name === "key") {
    click(0, 2800, 30, 0.9, 6);
    click(0.001, 4000, 25, 1.6, 8);
    click(0.06, 3400, 14, 0.45, 8);
  }
  if (name === "pick") {
    click(0, 2300, 30, 1.6, 5);
    click(0.001, 4000, 22, 1.2, 8);
  }
  if (name === "gather") {
    for (let i = 0; i < 4; i++)
      click(
        LAND - 0.03 + i * 0.022 + Math.random() * 0.008,
        2200 + i * 300,
        14,
        0.45,
        5,
      );
    threads((d, when) => click(when, 3000 + d * 180, 10, 0.28, 9));
  }
  if (name === "scatter")
    for (let i = 0; i < 5; i++)
      click(i * 0.024, 3600 - i * 280, 12, 0.5 - i * 0.06, 7);
};

const LONG: Record<Name, number> = {
  tick: 0.12,
  key: 0.12,
  pick: 0.12,
  gather: 0.42,
  scatter: 0.2,
};
const SAYS: Record<Name, string> = {
  tick: "A tick",
  key: "A key",
  pick: "A pick",
  gather: "Gather",
  scatter: "Scatter",
};
const PRESS: readonly Name[] = ["key", "pick", "gather", "scatter"];
const HEIGHTS = [8, 20, 14, 12, 74, 86, 48, 26, 42, 14, 11];

/** press one: it's made on the spot, drawn, then played */
export function Sounds() {
  const live = useRef<AudioContext | null>(null);
  const last = useRef(-1);
  const [take, setTake] = useState<Take>("last");
  const [now, setNow] = useState<{ name: Name; ms: number; d: string }>();
  const [on, setOn] = useState<number | null>(null);

  const make = async (name: Name, t: number, which: Take) => {
    const rate = 48000;
    const off = new OfflineAudioContext(1, Math.round(rate * LONG[name]), rate);
    voice(off, which, name, t);
    const sound = await off.startRendering();
    const wave = sound.getChannelData(0);
    // 300 slices, each as tall as its loudest moment
    const step = Math.floor(wave.length / 300);
    let d = "";
    for (let i = 0; i < 300; i++) {
      let top = 0;
      for (let k = 0; k < step; k++)
        top = Math.max(top, Math.abs(wave[i * step + k]));
      const y = Math.min(50, 0.5 + top * 120);
      d += `M${i * 2 + 1} ${(55 - y).toFixed(1)}V${(55 + y).toFixed(1)}`;
    }
    setNow({ name, ms: LONG[name] * 1000, d });
    return sound;
  };

  const play = async (name: Name, t = 0.5, which = take) => {
    live.current ??= new AudioContext();
    const c = live.current;
    if (c.state === "suspended") c.resume();
    const sound = await make(name, t, which);
    const src = c.createBufferSource();
    src.buffer = sound;
    src.connect(c.destination);
    src.start();
  };

  // something to look at before anything's pressed
  const draw = useRef(make);
  useEffect(() => {
    draw.current("gather", 0.5, "last");
    return () => {
      live.current?.close();
      live.current = null;
    };
  }, []);

  const tick = (i: number) => {
    if (i === last.current) return;
    last.current = i;
    setOn(i);
    play("tick", i / (LINES - 1));
  };
  const under = (e: React.PointerEvent) => {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const i = el?.closest<HTMLElement>("[data-tick]")?.dataset.tick;
    if (i !== undefined) tick(Number(i));
  };

  return (
    <figure className="wide">
      <div className={s.sounds}>
        <svg
          viewBox="0 0 600 110"
          preserveAspectRatio="none"
          role="img"
          aria-label="The shape of the last sound"
        >
          <path d={now?.d ?? "M0 55H600"} stroke="#edebe6" strokeWidth="1.4" />
        </svg>
        <div
          className={s.detents}
          onPointerDown={under}
          onPointerMove={(e) => {
            // a finger drags, a mouse just has to pass over
            if (e.pointerType === "mouse" && !live.current) return;
            under(e);
          }}
          onPointerLeave={() => {
            last.current = -1;
            setOn(null);
          }}
        >
          {HEIGHTS.map((h, i) => (
            <button
              // biome-ignore lint/suspicious/noArrayIndexKey: eleven bars, always
              key={i}
              type="button"
              data-tick={i}
              data-on={on === i ? "" : undefined}
              aria-label={`Tick for the ${1920 + i * 10}s`}
              onClick={(e) => {
                // a click with no pointer behind it came from the keyboard
                if (e.detail) return;
                last.current = -1;
                tick(i);
              }}
            >
              <i style={{ height: `${h}%` }} />
            </button>
          ))}
        </div>
      </div>
      <div className="toy-steps">
        {PRESS.map((name) => (
          <button key={name} type="button" onClick={() => play(name)}>
            {SAYS[name]}
          </button>
        ))}
      </div>
      <div className="toy-steps">
        {(["first", "last"] as const).map((x) => (
          <button
            key={x}
            type="button"
            aria-pressed={take === x}
            onClick={() => {
              setTake(x);
              play(now?.name === "tick" || !now ? "key" : now.name, 0.5, x);
            }}
          >
            {x === "first" ? "First version" : "Thirteen minutes later"}
          </button>
        ))}
      </div>
      <figcaption>
        {now ? `${SAYS[now.name]}, ${now.ms} ms of it. ` : ""}Press the buttons,
        then run along the bars and hear them climb. Makes noise.
      </figcaption>
    </figure>
  );
}
