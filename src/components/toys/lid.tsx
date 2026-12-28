import { useEffect, useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";
import { inSvg, useFrame } from "./use-frame";

/*
 * lidcordion: a macbook from the side, with bellows between the lid and the
 * keys. pull the lid to pump it. like the real one, it only sounds while the
 * lid is moving, and the faster it moves the louder it gets.
 */

const HINGE = { x: 168, y: 238 };
const LONG = 196;
const FOLDS = 14;
const LEAST = 14;
const MOST = 122;

const NOTES = [
  ["F", "C", 261.63],
  ["G", "D", 293.66],
  ["H", "E", 329.63],
  ["J", "F", 349.23],
  ["K", "G", 392],
  ["L", "A", 440],
  [";", "B", 493.88],
  ["'", "C", 523.25],
] as const;

// ode to joy, as it's written in the readme: [key, beats]
const ODE: [string, number][] = [
  ["H", 1],
  ["H", 1],
  ["J", 1],
  ["K", 1],
  ["K", 1],
  ["J", 1],
  ["H", 1],
  ["G", 1],
  ["F", 1],
  ["F", 1],
  ["G", 1],
  ["H", 1],
  ["H", 1.5],
  ["G", 0.5],
  ["G", 2],
];
const BEAT = 0.42;

const INK = { stroke: "#141414", roughness: 0.9 };
const BASE = [
  gen.rectangle(HINGE.x, HINGE.y, LONG + 8, 11, {
    ...INK,
    seed: 4,
    strokeWidth: 1.8,
    fill: "#fff",
    fillStyle: "solid",
  }),
  gen.line(HINGE.x + 60, HINGE.y + 6, HINGE.x + 100, HINGE.y + 6, {
    ...INK,
    seed: 6,
    strokeWidth: 1,
  }),
];
const LID = [
  gen.rectangle(HINGE.x, HINGE.y - 8, LONG, 7, {
    ...INK,
    seed: 9,
    strokeWidth: 1.8,
    fill: "#fff",
    fillStyle: "solid",
  }),
];

const spot = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [HINGE.x + Math.cos(a) * r, HINGE.y - 4 - Math.sin(a) * r] as const;
};
const f = (v: number) => v.toFixed(1);

/** the bellows at this angle: one zigzag from the keys up to the lid */
const bellows = (deg: number) => {
  let edge = "";
  let creases = "";
  for (let i = 0; i <= FOLDS; i++) {
    const at = (deg * i) / FOLDS;
    const [x, y] = spot(at, i % 2 ? 172 : 150);
    edge += `${i ? "L" : "M"}${f(x)} ${f(y)}`;
    if (i > 0 && i < FOLDS) {
      const [ix, iy] = spot(at, 34);
      creases += `M${f(ix)} ${f(iy)}L${f(x)} ${f(y)}`;
    }
  }
  return { fill: `${edge}L${HINGE.x} ${HINGE.y - 4}Z`, creases, edge };
};

const START = bellows(62);

type Voice = { out: GainNode; reeds: OscillatorNode[]; audio: AudioContext };

/** two reeds, slightly out of tune with each other, is what an accordion is */
const makeVoice = (): Voice => {
  const audio = new AudioContext();
  const out = audio.createGain();
  out.gain.value = 0;
  const soft = audio.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 2100;
  const reeds = [-5, 6].map((detune) => {
    const reed = audio.createOscillator();
    reed.type = "sawtooth";
    reed.detune.value = detune;
    reed.connect(soft);
    reed.start();
    return reed;
  });
  soft.connect(out).connect(audio.destination);
  return { out, reeds, audio };
};

export function Lid({ mini }: { mini?: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const lidRef = useRef<SVGGElement>(null);
  const partRef = useRef<Record<string, SVGElement | null>>({});
  const voice = useRef<Voice | null>(null);
  const lid = useRef({ want: 62, at: 62, air: 0, held: false });
  const song = useRef<{ start: number; note: number } | null>(null);
  const [note, setNote] = useState("H");
  const [playing, setPlaying] = useState(false);

  const sound = (key: string) => {
    setNote(key);
    voice.current ??= makeVoice();
    voice.current.audio.resume();
    const hz = NOTES.find(([k]) => k === key)?.[2] ?? 330;
    for (const reed of voice.current.reeds) {
      reed.frequency.setTargetAtTime(hz, voice.current.audio.currentTime, 0.01);
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: once is enough
  useEffect(() => {
    if (mini) return;
    const down = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toUpperCase();
      if (NOTES.some(([k]) => k === key)) sound(key);
    };
    window.addEventListener("keydown", down);
    return () => {
      window.removeEventListener("keydown", down);
      voice.current?.audio.close();
      voice.current = null;
    };
  }, [mini]);

  useFrame(
    svgRef,
    (dt, t) => {
      const l = lid.current;
      if (mini && dt)
        l.want = 66 + Math.sin(t * 2.1) * 34 + Math.sin(t * 5) * 5;
      if (song.current) {
        const s = song.current;
        s.start ||= t;
        let end = 0;
        let index = 0;
        while (
          index < ODE.length &&
          t - s.start >= end + ODE[index][1] * BEAT
        ) {
          end += ODE[index][1] * BEAT;
          index++;
        }
        if (index >= ODE.length) {
          song.current = null;
          setPlaying(false);
        } else {
          if (index !== s.note) {
            s.note = index;
            sound(ODE[index][0]);
          }
          l.want = 66 - Math.cos(((t - s.start) / BEAT) * Math.PI * 0.5) * 40;
        }
      }
      const was = l.at;
      l.at += (l.want - l.at) * (dt ? 1 - Math.exp(-dt * 22) : 1);
      const speed = dt ? Math.abs(l.at - was) / dt : 0;
      l.air += (Math.min(1, speed / 190) - l.air) * Math.min(1, dt * 16);
      if (voice.current) {
        voice.current.out.gain.setTargetAtTime(
          l.air < 0.02 ? 0 : l.air * 0.16,
          voice.current.audio.currentTime,
          0.02,
        );
      }

      const shape = bellows(l.at);
      const part = partRef.current;
      lidRef.current?.setAttribute(
        "transform",
        `rotate(${-l.at} ${HINGE.x} ${HINGE.y - 4})`,
      );
      part.fill?.setAttribute("d", shape.fill);
      part.creases?.setAttribute("d", shape.creases);
      part.edge?.setAttribute("d", shape.edge);
      const [x, y] = spot(l.at / 2, 208);
      part.label?.setAttribute("x", f(x));
      part.label?.setAttribute("y", f(y));
      if (part.label) part.label.textContent = `${Math.round(l.at)}°`;
      svgRef.current?.setAttribute("aria-valuenow", String(Math.round(l.at)));
    },
    !mini,
  );

  const pull = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!lid.current.held || !svgRef.current) return;
    const p = inSvg(svgRef.current, e);
    const deg = (Math.atan2(HINGE.y - 4 - p.y, p.x - HINGE.x) * 180) / Math.PI;
    // straight down past the hinge reads as wide open, not shut
    const open = deg < -90 ? 180 : deg;
    lid.current.want = Math.max(LEAST, Math.min(MOST, open));
  };

  const keep = (name: string) => (el: SVGElement | null) => {
    partRef.current[name] = el;
  };

  const drawing = (
    // biome-ignore lint/a11y/noSvgWithoutTitle: it has a label, and by the list it's decoration
    <svg
      ref={svgRef}
      className="toy-svg"
      viewBox="40 14 352 250"
      {...(mini
        ? { "aria-hidden": true }
        : {
            role: "slider",
            tabIndex: 0,
            "aria-label": "MacBook lid",
            "aria-valuemin": LEAST,
            "aria-valuemax": MOST,
            "aria-valuenow": 62,
            onPointerMove: pull,
            onPointerUp: () => {
              lid.current.held = false;
            },
            onPointerCancel: () => {
              lid.current.held = false;
            },
            onKeyDown: (e: React.KeyboardEvent) => {
              const by = { ArrowUp: 14, ArrowDown: -14 }[e.key];
              if (!by) return;
              e.preventDefault();
              lid.current.want = Math.max(
                LEAST,
                Math.min(MOST, lid.current.want + by),
              );
            },
          })}
    >
      <path ref={keep("fill")} d={START.fill} fill="#ff5a1f" opacity="0.9" />
      <path
        ref={keep("creases")}
        d={START.creases}
        stroke="#b93408"
        strokeWidth="1.3"
        fill="none"
      />
      <path
        ref={keep("edge")}
        d={START.edge}
        stroke="#141414"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
      />
      <Paths shapes={BASE} />
      <g
        ref={lidRef}
        transform={`rotate(-62 ${HINGE.x} ${HINGE.y - 4})`}
        className={mini ? undefined : "toy-grab"}
        onPointerDown={
          mini
            ? undefined
            : (e) => {
                lid.current.held = true;
                svgRef.current?.setPointerCapture(e.pointerId);
                sound(note);
              }
        }
      >
        <Paths shapes={LID} />
        {/* easier to catch than a thin lid */}
        <rect
          x={HINGE.x + 40}
          y={HINGE.y - 34}
          width={LONG - 20}
          height="60"
          fill="transparent"
        />
        <circle
          cx={HINGE.x + LONG}
          cy={HINGE.y - 4}
          r="5"
          fill="#fff"
          stroke="#1f4fff"
          strokeWidth="1.5"
        />
      </g>
      <text ref={keep("label")} className="toy-num" textAnchor="middle">
        62°
      </text>
    </svg>
  );
  if (mini) return drawing;

  return (
    <div className="toy-lid">
      {drawing}
      <div className="toy-keys">
        {NOTES.map(([key, name]) => (
          <button
            key={key}
            type="button"
            aria-pressed={note === key}
            aria-label={`${name}, the ${key} key`}
            onPointerDown={() => sound(key)}
            onClick={() => sound(key)}
          >
            {key}
            <small>{name}</small>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="toy-do"
        disabled={playing}
        onClick={() => {
          sound("H");
          setPlaying(true);
          song.current = { start: 0, note: -1 };
        }}
      >
        {playing ? "playing" : "play ode to joy"}
      </button>
    </div>
  );
}
