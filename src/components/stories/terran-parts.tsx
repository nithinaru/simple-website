import { useEffect, useRef, useState } from "react";
import { still } from "@/components/toys/use-frame";
import css from "./terran.module.css";

/*
 * shield's own decision logic, from the flowchart in the paper. you set up one
 * plant, and it lights up what the robot would do and which cart it'd pull.
 */

type Cart = "soil" | "reel" | "bin";
type Ground = "bare" | "prepared" | "young" | "grown";
type Bug = "none" | "pest" | "helper";

const STEPS = {
  clear: ["soil", "clear weeds and rocks"],
  test: ["soil", "test the soil"],
  plow: ["soil", "plow, add organic matter"],
  lime: ["soil", "pH under 6: add lime"],
  sulfur: ["soil", "pH over 7: add sulphur"],
  again: ["soil", "test it again"],
  mix: ["soil", "mix it in"],
  mulch: ["soil", "smooth it, add mulch"],
  soak: ["soil", "water it"],
  sow: ["soil", "sow a seed, 0.3 inches down"],
  scan: ["grow", "scan for disease"],
  hose: ["grow", "thirsty: unwind the hose"],
  nitro: ["grow", "young: nitrogen feed"],
  liquid: ["grow", "grown: liquid feed"],
  look: ["grow", "look for insects"],
  leave: ["grow", "helpful one: leave it alone"],
  spray: ["grow", "pest: treat for that species"],
  left: ["grow", "check none are left"],
  cut: ["harvest", "cut it with ground shears"],
  camera: ["harvest", "check the crop by camera"],
  store: ["harvest", "drop it in the right bin"],
} as const;

type Step = keyof typeof STEPS;

const PARTS = [
  ["soil", "soil"],
  ["grow", "growing"],
  ["harvest", "harvest"],
] as const;

const route = (g: Ground, pH: number, bug: Bug, ready: boolean): Step[] => {
  const fix: Step[] = pH < 6 ? ["lime"] : pH > 7 ? ["sulfur"] : [];
  if (g === "bare")
    return [
      "clear",
      "test",
      "plow",
      ...fix,
      ...(fix.length ? (["again"] as const) : []),
      "mix",
      "mulch",
      "soak",
    ];
  if (g === "prepared") return ["sow", "soak"];
  if (g === "grown" && ready)
    return [
      "cut",
      "camera",
      "store",
      "plow",
      "test",
      ...fix,
      ...(fix.length ? (["mix", "again"] as const) : []),
      "mulch",
      "soak",
    ];
  return [
    "scan",
    "hose",
    g === "young" ? "nitro" : "liquid",
    "look",
    ...(bug === "helper"
      ? (["leave"] as const)
      : bug === "pest"
        ? (["spray", "left"] as const)
        : []),
  ];
};

const cartFor = (s: Step): Cart =>
  STEPS[s][0] === "soil" ? "soil" : STEPS[s][0] === "grow" ? "reel" : "bin";

const CART_NAMES: Record<Cart, string> = {
  soil: "soil and seed cart",
  reel: "hose reel cart",
  bin: "harvest cart",
};

const Wheel = ({ x, r = 11 }: { x: number; r?: number }) => (
  <>
    <circle cx={x} cy={150 - r} r={r} />
    <circle cx={x} cy={150 - r} r={r / 3} />
  </>
);

function Robot({
  cart,
  ground,
  bug,
  cut,
}: {
  cart: Cart;
  ground: Ground;
  bug: Bug;
  cut: boolean;
}) {
  return (
    <svg
      viewBox="0 0 600 176"
      className={css.robot}
      role="img"
      aria-label={`The robot pulling the ${CART_NAMES[cart]}`}
    >
      <line x1="0" x2="600" y1="150" y2="150" className={css.ground} />
      <g className={css.cart} data-on={cart === "soil" ? "" : undefined}>
        <path d="M48 122H222M84 122V72q0-8 8-8h34q8 0 8 8v50M140 122V74q0-6 5-6t5 6v48" />
        <path d="M176 122v-10h16v10M174 122l10 25 10-25M178 131h12M181 139h6" />
        <path d="M50 124l-22 14M52 130l-20 16M44 128q-3 12-12 14M211 124l18 12M214 130l18 14M224 128q0 10 8 14" />
        <Wheel x={74} />
        <Wheel x={154} />
      </g>
      <g className={css.cart} data-on={cart === "reel" ? "" : undefined}>
        <path d="M104 122H226V132H104Z" />
        <circle cx="164" cy="86" r="36" />
        <circle cx="164" cy="86" r="27" />
        <circle cx="164" cy="86" r="18" />
        <circle cx="164" cy="86" r="7" />
        <path d="M150 119l-6 3M178 119l6 3M20 150V88M20 90Q70 72 128 82M200 82q30-6 40 10t30 2" />
        <Wheel x={128} />
        <Wheel x={202} />
      </g>
      <g className={css.cart} data-on={cart === "bin" ? "" : undefined}>
        <path d="M96 122H226V132H96Z" />
        <rect x="104" y="42" width="112" height="80" rx="14" />
        <path d="M216 74h50M216 104h50M226 74v30M236 74v30M246 74v30M256 74v30" />
        <Wheel x={120} />
        <Wheel x={202} />
      </g>
      <g className={css.body}>
        <path d="M226 127h12M250 127h20M238 122q12-6 12 5t-12 5z" />
        <rect x="268" y="48" width="196" height="80" rx="18" />
        <path d="M282 48v-7h168v7M296 48l7-7M320 48l7-7M344 48l7-7M368 48l7-7M392 48l7-7M416 48l7-7M440 48l7-7" />
        <rect x="296" y="66" width="78" height="32" rx="6" />
        <rect x="396" y="64" width="50" height="24" rx="3" />
        <circle cx="410" cy="76" r="5" />
        <circle cx="427" cy="76" r="5" />
        <path d="M464 84h7v8h-7M330 128v9M400 128v9M452 128v10" />
        <Wheel x={300} r={14} />
        <Wheel x={430} r={14} />
      </g>
      <g className={css.plant}>
        {ground === "bare" ? (
          <path d="M508 150l5-6 7 6M534 150q5-9 12 0M560 150l4-4 6 4" />
        ) : ground === "prepared" ? (
          <path d="M498 150q9-10 18 0 9-10 18 0 9-10 18 0 9-10 18 0" />
        ) : ground === "young" ? (
          <path d="M536 150v-18M536 138q-13 1-14-11 13 0 14 11M536 134q1-12 14-12 0 12-14 12" />
        ) : cut ? (
          <path d="M530 150v-7h12v7" />
        ) : (
          <path d="M530 150l2-32M542 150l-2-32M531 134q-24 2-28-14 20-2 28 14M541 134q24 2 28-14-20-2-28 14M514 116q-10-14 6-20 2-15 17-12 16-4 18 12 14 7 4 20-22 8-45 0" />
        )}
        {bug !== "none" && (ground === "young" || ground === "grown") ? (
          <g
            className={css.bug}
            data-bad={bug === "pest" ? "" : undefined}
            transform={ground === "young" ? "translate(-4 14)" : undefined}
          >
            <ellipse cx="572" cy="92" rx="7" ry="5" />
            <path d="M567 88l-4-5M572 87v-6M577 88l4-5M567 96l-4 5M572 97v6M577 96l4 5" />
          </g>
        ) : null}
      </g>
      <text x="164" y="170" textAnchor="middle" className="tick-label strong">
        {CART_NAMES[cart]}
      </text>
    </svg>
  );
}

function Pick<T extends string>({
  name,
  value,
  all,
  off,
  set,
}: {
  name: string;
  value: T;
  all: readonly (readonly [T, string])[];
  off?: boolean;
  set: (v: T) => void;
}) {
  return (
    <fieldset className={css.pick} disabled={off}>
      <legend>{name}</legend>
      {all.map(([v, text]) => (
        <button
          key={v}
          type="button"
          aria-pressed={v === value}
          onClick={() => set(v)}
        >
          {text}
        </button>
      ))}
    </fieldset>
  );
}

export function BeTheRobot() {
  const [ground, setGround] = useState<Ground>("bare");
  const [pH, setPH] = useState(5.4);
  const [bug, setBug] = useState<Bug>("pest");
  const [ready, setReady] = useState<"yes" | "no">("no");
  const [at, setAt] = useState(99);
  const box = useRef<HTMLElement>(null);

  const steps = route(ground, pH, bug, ready === "yes");
  const key = steps.join();
  const last = steps.length - 1;
  const now = Math.min(at, last);
  const harvest = ground === "grown" && ready === "yes";

  // walk it again whenever the answer changes, but not before you touch it
  const seen = useRef(key);
  useEffect(() => {
    if (seen.current === key) return;
    seen.current = key;
    setAt(still() ? 99 : 0);
  }, [key]);
  useEffect(() => {
    if (at >= last) return;
    const t = setTimeout(() => setAt(at + 1), 520);
    return () => clearTimeout(t);
  }, [at, last]);

  return (
    <figure ref={box} className={`wide ${css.be}`}>
      <Robot
        cart={cartFor(steps[now])}
        ground={ground}
        bug={harvest ? "none" : bug}
        cut={harvest && now >= 1}
      />
      <div className={css.controls}>
        <Pick
          name="what it finds"
          value={ground}
          set={setGround}
          all={[
            ["bare", "bare ground"],
            ["prepared", "ready soil"],
            ["young", "young plant"],
            ["grown", "grown plant"],
          ]}
        />
        <Pick
          name="ready to cut?"
          value={ready}
          set={setReady}
          off={ground !== "grown"}
          all={[
            ["no", "not yet"],
            ["yes", "yes"],
          ]}
        />
        <Pick
          name="on the leaves"
          value={bug}
          set={setBug}
          off={ground === "bare" || ground === "prepared" || harvest}
          all={[
            ["none", "nothing"],
            ["pest", "a pest"],
            ["helper", "a helpful insect"],
          ]}
        />
        <label
          className={css.ph}
          data-off={ground === "bare" || harvest ? undefined : ""}
        >
          <span>soil pH</span>
          <input
            type="range"
            min="5"
            max="8"
            step="0.1"
            value={pH}
            disabled={!(ground === "bare" || harvest)}
            onChange={(e) => setPH(Number(e.target.value))}
          />
          <output>{pH.toFixed(1)}</output>
        </label>
      </div>
      <div className={css.route}>
        {PARTS.map(([part, name]) => (
          <div key={part}>
            <p>{name}</p>
            <ul>
              {(Object.keys(STEPS) as Step[])
                .filter((s) => STEPS[s][0] === part)
                .map((s) => {
                  const i = steps.indexOf(s);
                  const on = i >= 0 && i <= now;
                  return (
                    <li
                      key={s}
                      data-on={on ? "" : undefined}
                      data-now={i === now ? "" : undefined}
                    >
                      <span>{on ? i + 1 : ""}</span>
                      {STEPS[s][1]}
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {now === last ? steps.map((s) => STEPS[s][1]).join(", then ") : ""}
      </p>
      <figcaption>
        One visit to one plant, following the paper&rsquo;s flowchart.
        I&rsquo;ve assumed it&rsquo;s thirsty, hungry and not ill, that one dose
        fixes the soil, and that the hose reel stays on while it looks after
        plants.
      </figcaption>
    </figure>
  );
}

/* ---- terran's two loops ---- */

const TIERS = [58, 112, 166];

const LOOPS = {
  water: "Water: up from the big tank, across each tray, and back down.",
  feed: "Biofertiliser: its own small tank and pipes, so it can be dosed apart.",
  both: "Both at once, with sensors watching the trays.",
} as const;

export function Loops() {
  const [on, setOn] = useState<keyof typeof LOOPS>("both");
  return (
    <figure className={css.loops} data-loop={on}>
      <svg viewBox="0 0 600 262" role="img" aria-label={LOOPS[on]}>
        <line x1="0" x2="600" y1="236" y2="236" className={css.ground} />
        <path
          d="M190 236V28M430 236V28M190 28H430M190 82H430M190 136H430M190 190H430"
          className={css.frame}
        />
        {TIERS.map((y) => (
          <g key={y} className={css.frame}>
            <path d={`M204 ${y}V${y + 12}H416V${y}`} />
            {[226, 262, 298, 334, 370, 400].map((x) => (
              <path
                key={x}
                d={`M${x} ${y + 2}v-12M${x} ${y - 5}q-8 0-9-8 8 0 9 8M${x} ${y - 7}q0-8 9-8 0 8-9 8`}
              />
            ))}
          </g>
        ))}
        <g className={css.water}>
          <rect x="34" y="186" width="84" height="50" rx="9" />
          <path
            className={css.flow}
            d={`M100 186V${TIERS[0] + 7}H204M100 ${TIERS[1] + 7}H204M100 ${TIERS[2] + 7}H204`}
          />
          <path
            className={css.flow}
            d={`M211 ${TIERS[0] + 12}V${TIERS[1] - 14}M211 ${TIERS[1] + 12}V${TIERS[2] - 14}M211 ${TIERS[2] + 12}V226H118`}
          />
          <text
            x="76"
            y="215"
            textAnchor="middle"
            className="tick-label strong"
          >
            Water
          </text>
        </g>
        <g className={css.feed}>
          <rect x="484" y="180" width="70" height="56" rx="9" />
          <path
            className={css.flow}
            d={`M500 180V${TIERS[0] + 7}H416M500 ${TIERS[1] + 7}H416M500 ${TIERS[2] + 7}H416`}
          />
          <text
            x="519"
            y="212"
            textAnchor="middle"
            className="tick-label strong"
          >
            Feed
          </text>
        </g>
        <text x="310" y="254" textAnchor="middle" className="tick-label">
          Three tiers of flood trays
        </text>
      </svg>
      <div className={css.loopPick}>
        {(["both", "water", "feed"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={on === k}
            onClick={() => setOn(k)}
          >
            {k === "both" ? "Both loops" : k[0].toUpperCase() + k.slice(1)}
          </button>
        ))}
      </div>
      <figcaption>
        <span aria-live="polite">{LOOPS[on]}</span> My sketch of the design, not
        a plumbing plan.
      </figcaption>
    </figure>
  );
}

/* ---- what we said, and what we knew ---- */

const CLAIMS = [
  [
    "90% less water",
    "A general figure for hydroponics",
    "No. We never measured ours",
  ],
  ["About 25% profit margins", "Our pitch", "No"],
  ["Farmers profitable in a year", "Our pitch", "No"],
  [
    "$500 frame, $1,500 sensors",
    "Our plan for the price",
    "No farm ever ran one",
  ],
  [
    "SHIELD needs less labour and fewer chemicals",
    "The paper, as “expected”",
    "No. There's no test data in it",
  ],
] as const;

export function Claims() {
  return (
    <figure className={`wide ${css.claims}`}>
      <table>
        <thead>
          <tr>
            <th>What we said</th>
            <th>Where it came from</th>
            <th>did we test it?</th>
          </tr>
        </thead>
        <tbody>
          {CLAIMS.map(([a, b, c]) => (
            <tr key={a}>
              <th scope="row">{a}</th>
              <td data-head="from">{b}</td>
              <td data-head="tested">{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** the two small lab photos, next to each other */
export function Lab({ children }: { children: React.ReactNode }) {
  return (
    <figure className={css.lab}>
      <div>
        {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
        <img
          src="/images/projects/terran-soga.webp"
          alt="Professor Kenichi Soga and Nithin standing side by side under green light at UC Berkeley"
          width={358}
          height={477}
          loading="lazy"
        />
        {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
        <img
          src="/images/projects/terran-sensor.webp"
          alt="A hand holding a small open box with a battery and a red circuit board inside"
          width={241}
          height={284}
          loading="lazy"
        />
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
