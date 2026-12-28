import { type ReactNode, useId, useRef, useState } from "react";
import s from "@/components/stories/foundry.module.css";
import { useFrame } from "./use-frame";

/*
 * foundry: a name in, a shop out. the hash, the seven decks and their order
 * are the real ones from lib/providers/poster.ts, so these names deal what
 * the live shops got. the drawings are mine and much simpler than the pages.
 */

const LAYOUTS = [
  "diagonal split",
  "giant numeral",
  "banded stack",
  "margin ledger",
  "grid plate",
  "corner wedge",
  "ticket stub",
  "type stack",
  "hatched field",
] as const;
type Layout = (typeof LAYOUTS)[number];

/** name, paper, ink, main colour, second colour */
const INKS = [
  ["press chrome", "#f2efe6", "#14110d", "#d8460f", "#1b4d3e"],
  ["signal yellow", "#eceae4", "#101010", "#f5c400", "#2f2f2f"],
  ["tide chart", "#eaf1f0", "#0d2b2b", "#0f766e", "#b45309"],
  ["drafting film", "#e6e9ec", "#1a1f24", "#0047ab", "#6b7280"],
  ["two-drum riso", "#fbf7ef", "#1c1c1c", "#ff3d71", "#2b46d1"],
  ["field manual", "#e5e0d3", "#24211a", "#7a1f1f", "#4a5b3a"],
  ["market crate", "#fff6df", "#241a00", "#e8590c", "#3f6212"],
  ["plum ticket", "#f2eced", "#1a1013", "#8c1d40", "#b08900"],
  ["ultramarine", "#eef0f7", "#0b1020", "#1b3bbb", "#ff6b35"],
  ["cyanotype", "#0f2a47", "#dfe9f5", "#ffd166", "#7fb2e5"],
  ["pressroom night", "#262019", "#f0ece2", "#e8590c", "#b6b2a5"],
  ["ink and jade", "#14322c", "#eaf3ee", "#f2b705", "#8fbfae"],
] as const;

/** name, font, is it set in capitals, how wide a letter is */
const FACES = [
  ["Didone serif", "Didot, 'Bodoni MT', Georgia, serif", false, 0.56],
  [
    "condensed",
    "Haettenschweiler, 'Arial Narrow Bold', Impact, sans-serif",
    true,
    0.56,
  ],
  [
    "wood type slab",
    "Rockwell, 'Rockwell Nova', 'Bookman Old Style', Georgia, serif",
    false,
    0.62,
  ],
  [
    "geometric sans",
    "Futura, 'Century Gothic', 'Trebuchet MS', sans-serif",
    true,
    0.76,
  ],
  [
    "humanist sans",
    "Optima, Candara, 'Gill Sans', 'Gill Sans MT', sans-serif",
    true,
    0.72,
  ],
  ["old-style serif", "Baskerville, 'Times New Roman', serif", false, 0.54],
  ["engraved caps", "Copperplate, 'Engravers MT', Georgia, serif", true, 0.78],
  [
    "heavy grotesque",
    "'Helvetica Neue', 'Arial Black', Helvetica, sans-serif",
    false,
    0.62,
  ],
] as const;

const MOTIFS = [
  "ruled hatch",
  "register marks",
  "perforation",
  "nested frames",
  "chevrons",
  "tally strokes",
  "halftone dots",
  "ladder rules",
] as const;
type Motif = (typeof MOTIFS)[number];

const RATIOS = ["1.200", "1.250", "1.333", "1.414", "1.500", "1.618"] as const;
const ANGLES = [12, 18, 27, 33, 45] as const;
const MOTIONS = [
  "wipe in",
  "rule draw",
  "type settle",
  "stagger",
  "drift",
  "knock out",
] as const;

/** fnv-1a, 32 bits: the same words in, the same number out, every time */
const hash = (text: string) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
};

const slugOf = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30)
    .replace(/-+$/, "") || "biz";

function dealt(name: string, slug = slugOf(name)) {
  const pick = <T,>(axis: string, deck: readonly T[]) => {
    const h = hash(`${axis}\u0000${slug}`);
    return { h, of: deck.length, got: deck[h % deck.length] };
  };
  return {
    // three stacked lines can't hold a long name, so that card comes out first
    layout: pick(
      "archetype",
      LAYOUTS.filter((l) => l !== "type stack" || name.length <= 24),
    ),
    ink: pick("palette", INKS),
    face: pick("type", FACES),
    motif: pick("motif", MOTIFS),
    ratio: pick("ratio", RATIOS),
    angle: pick("angle", ANGLES),
    motion: pick("motion", MOTIONS),
  };
}

const W = 320;
const H = 220;
const steps = (n: number) => Array.from({ length: n }, (_, i) => i);

function Pattern({
  motif,
  angle,
  ink,
}: {
  motif: Motif;
  angle: number;
  ink: string;
}) {
  switch (motif) {
    case "ruled hatch":
      return (
        <g transform={`rotate(${90 - angle} 160 110)`} fill={ink}>
          {steps(20).map((i) => (
            <rect key={i} x="-60" y={i * 22 - 100} width="440" height="3" />
          ))}
        </g>
      );
    case "register marks":
      return (
        <g fill="none" stroke={ink} strokeWidth="3">
          <circle cx="276" cy="30" r="24" />
          <path d="M276 -20V80M226 30H326" />
        </g>
      );
    case "perforation":
      return (
        <g fill={ink}>
          {steps(26).map((i) => (
            <circle key={i} cx="304" cy={i * 9} r="2.6" />
          ))}
        </g>
      );
    case "nested frames":
      return (
        <g fill="none" stroke={ink} strokeWidth="4">
          <rect x="-4" y="-4" width="190" height="126" />
          <rect x="14" y="13" width="154" height="92" />
          <rect x="32" y="30" width="118" height="58" />
        </g>
      );
    case "chevrons":
      return (
        <g
          fill="none"
          stroke={ink}
          strokeWidth="5"
          transform={`rotate(${-angle} 160 110)`}
        >
          {steps(9).map((i) => (
            <path key={i} d={`M${i * 40 - 20} 122l20 -17l20 17`} />
          ))}
        </g>
      );
    case "tally strokes":
      return (
        <g fill={ink}>
          {steps(5).map((i) => (
            <rect key={i} x={236 + i * 14} y="14" width="5" height="40" />
          ))}
        </g>
      );
    case "halftone dots":
      return (
        <g fill={ink}>
          {steps(60).map((i) => (
            <circle
              key={i}
              cx={214 + (i % 6) * 19}
              cy={10 + Math.floor(i / 6) * 22}
              r={2 + (i % 6) * 0.9}
            />
          ))}
        </g>
      );
    case "ladder rules":
      return (
        <g fill={ink}>
          <rect y="14" width={W} height="8" />
          <rect y="40" width={W} height="5" />
          <rect y="172" width={W} height="6" />
          <rect y="190" width={W} height="3" />
        </g>
      );
  }
}

/** where things go. every layout answers the same four questions */
type Plan = {
  /** the big shape in the main colour */
  field: ReactNode;
  /** the name: x, first baseline box top, width, height, colour */
  name: [x: number, y: number, w: number, h: number, ink: string];
  /** the little sample of what you'd get: x, y, w, h */
  sample: [number, number, number, number];
  /** the button: x, y, w, turn */
  buy: [number, number, number, number];
};

function plan(
  layout: Layout,
  angle: number,
  [, paper, ink, main]: (typeof INKS)[number],
): Plan {
  const rise = Math.tan((angle * Math.PI) / 180);
  const top = (x: number) => 110 + (x - 160) * rise * 0.8;
  switch (layout) {
    case "diagonal split":
      return {
        field: <path fill={main} d={`M0 0H320V${top(320)}L0 ${top(0)}Z`} />,
        name: [16, 124, 160, 84, ink],
        sample: [204, 20, 98, 76],
        buy: [204, 184, 80, 0],
      };
    case "giant numeral":
      return {
        field: (
          <>
            <rect width="160" height={H} fill={main} />
            <text
              x="-22"
              y="214"
              fontSize="250"
              fill={paper}
              fontFamily="Georgia, serif"
            >
              5
            </text>
          </>
        ),
        name: [176, 14, 132, 72, ink],
        sample: [176, 96, 126, 76],
        buy: [176, 184, 126, 0],
      };
    case "banded stack":
      return {
        field: (
          <>
            <rect width={W} height="12" fill={main} />
            <rect y="150" width={W} height="44" fill={main} />
          </>
        ),
        name: [16, 26, 146, 112, ink],
        sample: [186, 40, 116, 122],
        buy: [0, 194, 320, 0],
      };
    case "margin ledger":
      return {
        field: (
          <>
            <rect width="84" height={H} fill={main} />
            {steps(6).map((i) => (
              <rect
                key={i}
                x="12"
                y={62 + i * 26}
                width="60"
                height="3"
                fill={paper}
              />
            ))}
          </>
        ),
        name: [102, 16, 204, 92, ink],
        sample: [102, 122, 200, 80],
        buy: [10, 18, 64, 0],
      };
    case "grid plate":
      return {
        field: (
          <>
            <rect x="12" y="10" width="276" height="194" fill={main} />
            <path
              d="M81 10V204M150 10V204M219 10V204M12 107H288"
              stroke={paper}
              strokeOpacity="0.5"
              fill="none"
            />
          </>
        ),
        name: [26, 24, 140, 104, paper],
        sample: [184, 58, 124, 108],
        buy: [26, 164, 72, 0],
      };
    case "corner wedge":
      return {
        field: (
          <path fill={main} d={`M0 0H238L196 ${70 - angle}L26 150L0 60Z`} />
        ),
        name: [16, 8, 156, 78, paper],
        sample: [176, 72, 122, 134],
        buy: [116, 86, 82, -angle],
      };
    case "ticket stub":
      return {
        field: (
          <>
            <rect x="214" width="106" height={H} fill={main} />
            {steps(16).map((i) => (
              <circle key={i} cx="214" cy={i * 15} r="4.6" fill={paper} />
            ))}
          </>
        ),
        name: [16, 16, 184, 98, ink],
        sample: [16, 126, 160, 82],
        buy: [232, 178, 74, 0],
      };
    case "type stack":
      return {
        field: <rect x="262" y="140" width="58" height="80" fill={main} />,
        name: [8, 4, 306, 150, ink],
        sample: [190, 156, 108, 60],
        buy: [14, 176, 84, 0],
      };
    case "hatched field":
      return {
        field: (
          <>
            <g transform={`rotate(${-angle} 160 110)`} fill={main}>
              {steps(34).map((i) => (
                <rect key={i} x="-60" y={i * 12 - 90} width="440" height="6" />
              ))}
            </g>
            <rect x="20" y="24" width="180" height="112" fill={paper} />
          </>
        ),
        name: [30, 30, 160, 72, ink],
        sample: [176, 148, 124, 58],
        buy: [30, 108, 76, 0],
      };
  }
}

/** ease one part of the build in between two points of it */
const part = (t: number, from: number, to: number) => {
  const p = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return 1 - (1 - p) ** 3;
};

function Shop({
  name,
  slug,
  t = 1,
}: {
  name: string;
  slug?: string;
  t?: number;
}) {
  const id = useId();
  const got = dealt(name, slug);
  const ink = got.ink.got;
  const [, paper, black, main, second] = ink;
  const [, font, caps, wide] = got.face.got;
  const at = plan(got.layout.got, got.angle.got, ink);
  const [x, y, w, h, colour] = at.name;

  const words = name.trim().split(/[\s-]+/);
  const lines = words.slice(0, 3);
  if (words.length > 3) lines[2] = words.slice(2).join(" ");
  const longest = Math.max(4, ...lines.map((l) => l.length));
  const size = Math.min(h / lines.length / 0.98, w / (longest * wide), 58);

  const field = part(t, 0, 0.4);
  const type = part(t, 0.3, 0.6);
  const sample = part(t, 0.5, 0.8);
  const buy = part(t, 0.7, 1);
  const [sx, sy, sw, sh] = at.sample;
  const [bx, by, bw, turn] = at.buy;
  const dark = black !== "#14110d" && ink[1] < "#8";
  const card = dark ? black : "#fffdf8";
  const pen = dark ? paper : black;
  const rows = Math.max(2, Math.floor((sh - 22) / 15));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.shop} aria-hidden="true">
      <clipPath id={id}>
        <rect width={(W * field).toFixed(1)} height={H} />
      </clipPath>
      <rect width={W} height={H} fill={paper} />
      <g clipPath={`url(#${id})`}>
        {at.field}
        <Pattern motif={got.motif.got} angle={got.angle.got} ink={second} />
        {/* the pattern stays out of the name's way */}
      </g>
      <g opacity={type} fill={colour} fontFamily={font}>
        {lines.map((l, i) => (
          <text
            // biome-ignore lint/suspicious/noArrayIndexKey: words of one name
            key={i}
            x={x}
            y={(y + size * (0.86 + i * 0.94) + (1 - type) * 12).toFixed(1)}
            fontSize={size.toFixed(1)}
            fontWeight="700"
            stroke={colour === paper ? main : paper}
            strokeWidth="5"
            strokeLinejoin="round"
            paintOrder="stroke"
          >
            {caps ? l.toUpperCase() : l}
          </text>
        ))}
      </g>
      <g
        opacity={sample}
        transform={`translate(${sx} ${(sy + (1 - sample) * 16).toFixed(1)})`}
      >
        <rect width={sw} height={sh} fill={card} stroke={pen} strokeWidth="2" />
        <rect x="8" y="8" width={sw * 0.5} height="5" fill={main} />
        {steps(rows).map((i) => (
          <g key={i} fill={pen}>
            <rect y={20 + i * 15} width={sw} height="1" />
            <rect x="8" y={26 + i * 15} width={sw * 0.2} height="3" />
            <rect
              x={sw * 0.38}
              y={26 + i * 15}
              width={sw * (0.34 + ((i * 7) % 4) * 0.05)}
              height="3"
              opacity="0.5"
            />
          </g>
        ))}
      </g>
      <g opacity={buy} transform={`translate(${bx} ${by}) rotate(${turn})`}>
        <rect
          width={bw}
          height="26"
          fill={black}
          stroke={paper}
          strokeWidth={bw === W ? 0 : 2}
        />
        <text
          x={bw / 2}
          y="17"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={paper}
          fontFamily="Helvetica, Arial, sans-serif"
        >
          Get it now
        </text>
      </g>
    </svg>
  );
}

/** real ones, with the web names they were really dealt from */
const REAL: readonly (readonly [string, string])[] = [
  ["Builder Pulse", "builder-pulse"],
  ["Surgical Access Brief", "surgical-access-brief"],
  ["Robotics Agent Watch", "robotics-agent-watch"],
  ["Fan Loop Notes", "fan-loop-notes"],
  ["Invoice Nudge Kit", "invoice-nudge-kit"],
  ["Agent Tool Radar", "agent-tool-radar-4"],
];

const BEAT = 3.4;

function Mini() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [clock, setClock] = useState(0);
  useFrame(boxRef, (dt) => {
    if (dt) setClock(clock + dt);
  });
  // they take turns: one gets a new name while the other stands still
  const beat = Math.floor(clock / BEAT);
  const into = clock - beat * BEAT;
  return (
    <div ref={boxRef} className={s.mini}>
      {[0, 1].map((row) => {
        const mine = clock > 0 && beat % 2 === row;
        // how many times this row has changed, counting the one going on now
        const turns = clock > 0 ? Math.floor((beat - row) / 2) + 1 : 0;
        const [name, slug] = REAL[(row + turns * 2) % REAL.length];
        const typed = mine ? Math.min(1, into / 0.9) : 1;
        return (
          <div key={row} className={s.row}>
            <p>
              {name.slice(0, Math.ceil(name.length * typed))}
              {typed < 1 ? <i /> : null}
            </p>
            <Shop
              name={name}
              slug={slug}
              t={mine ? Math.max(0, (into - 0.9) / 1.3) : 1}
            />
          </div>
        );
      })}
    </div>
  );
}

const ROWS = [
  ["layout", "layout"],
  ["colours", "ink"],
  ["type", "face"],
  ["pattern", "motif"],
  ["scale", "ratio"],
  ["angle", "angle"],
  ["motion", "motion"],
] as const;

function Full() {
  const [who, setWho] = useState("Beekeeper Weekly");
  const [other, setOther] = useState(0);
  const name = who.trim() || "Your Shop";
  const mine = dealt(name);
  const [realName, realSlug] = REAL[other];
  const theirs = dealt(realName, realSlug);
  const say = (got: unknown) => String(Array.isArray(got) ? got[0] : got);
  return (
    <div>
      <label className="toy-type">
        <span>Name a shop</span>
        <input
          type="text"
          value={who}
          maxLength={28}
          placeholder="type any name"
          autoComplete="off"
          onChange={(e) => setWho(e.target.value)}
        />
      </label>
      <div className={s.pair}>
        <figure>
          <Shop name={name} />
          <figcaption>Yours</figcaption>
        </figure>
        <figure>
          <Shop name={realName} slug={realSlug} />
          <figcaption>
            <button
              type="button"
              className="toy-do"
              onClick={() => setOther((other + 1) % REAL.length)}
            >
              {realName}, next one
            </button>
          </figcaption>
        </figure>
      </div>
      <table className={s.deal}>
        <thead>
          <tr>
            <th>Deck</th>
            <th className={s.sum}>The sum</th>
            <th>Yours</th>
            <th>{realName}</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, key]) => (
            <tr key={key}>
              <td>{label}</td>
              <td className={s.sum}>
                {mine[key].h} % {mine[key].of} = {mine[key].h % mine[key].of}
              </td>
              <td>{say(mine[key].got)}</td>
              <td>{say(theirs[key].got)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Shops({ mini }: { mini?: boolean }) {
  return mini ? <Mini /> : <Full />;
}
