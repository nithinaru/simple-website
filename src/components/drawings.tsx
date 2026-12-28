import { useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";
import { PAINT } from "@/components/toys/tape";
import { sized, useFrame } from "@/components/toys/use-frame";

/*
 * the drawings further down each project's page. the toy at the top shows you
 * what the thing is; each of these is one number or idea from its story.
 */

const pen = (seed: number, stroke = "#141414", strokeWidth = 1.5) => ({
  seed,
  roughness: 1,
  stroke,
  strokeWidth,
});
const BLUE = "#1f4fff";

/* ---- twenty squares: the grids on the table ---- */

const PLANS = [
  { name: "A", cols: 4, rows: 5, w: 1.875, h: 1.875, gap: 0.5, x: 1, y: 1 },
  { name: "B", cols: 3, rows: 4, w: 2.625, h: 2.625, gap: 0.5, x: 1.06, y: 1 },
  { name: "C", cols: 4, rows: 5, w: 1.5, h: 1.5, gap: 1, x: 1, y: 1 },
  { name: "mine", cols: 4, rows: 5, w: 1.85, h: 1.97, gap: 0.5, x: 1, y: 1 },
] as const;
const SAY = [
  'A: 1⅞" squares, ½" gaps. The bottom margin comes out bigger than the rest.',
  'B: 2⅝" squares, ½" gaps. Room for bigger strokes, but only twelve.',
  'C: 1½" squares, 1" gaps. No cutting tape.',
  'What I taped: 1" margins all round, ½" gaps, and squares a hair taller than they are wide.',
];

export function Plans() {
  const [at, setAt] = useState(3);
  const p = PLANS[at];
  const k = 24;
  const right = p.x + p.w;
  return (
    <figure className="drawn">
      <svg
        viewBox="-4 -22 300 366"
        role="img"
        aria-label={SAY[at]}
        className="plans"
      >
        <rect
          width={11 * k}
          height={14 * k}
          fill="#fff"
          stroke="#141414"
          strokeWidth="1.5"
        />
        {PAINT.map((paint, i) => {
          const c = i % p.cols;
          const r = Math.floor(i / p.cols);
          const there = r < p.rows;
          return (
            <rect
              key={paint}
              fill={paint}
              style={{
                x: (p.x + c * (p.w + p.gap)) * k,
                y: (p.y + Math.min(r, p.rows - 1) * (p.h + p.gap)) * k,
                width: p.w * k,
                height: p.h * k,
                opacity: there ? 1 : 0,
              }}
            />
          );
        })}
        {/* how wide one square is, and one gap */}
        <g stroke={BLUE} strokeWidth="1">
          <path
            d={`M${p.x * k} -7H${right * k}M${p.x * k} -11v8M${right * k} -11v8M${(right + p.gap) * k} -11v8`}
          />
        </g>
        <text
          className="toy-num"
          x={((p.x + right) / 2) * k}
          y="-12"
          textAnchor="middle"
          style={{ fontSize: 10 }}
        >
          {p.w}&quot;
        </text>
      </svg>
      <div className="toy-steps">
        {PLANS.map((q, i) => (
          <button
            key={q.name}
            type="button"
            aria-pressed={at === i}
            onClick={() => setAt(i)}
          >
            {q.name}
          </button>
        ))}
      </div>
      <figcaption>{SAY[at]}</figcaption>
    </figure>
  );
}

/* ---- d.b. cooper: one minute ---- */

const SHAPE = [gen.ellipse(200, 78, 288, 72, pen(4))];

export function Minute() {
  const [min, setMin] = useState(0);
  const miles = Math.abs(min * 3.5);
  const px = 16; // to the mile
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 400 140"
        role="img"
        aria-label="The landing shape, and how far the best square mile moves"
      >
        <Paths shapes={SHAPE} />
        <path d="M56 128H344M56 123v10M344 123v10" stroke="#767676" />
        <text
          x="200"
          y="124"
          textAnchor="middle"
          className="toy-tag"
          fill="#767676"
          style={{ fontSize: 11 }}
        >
          18 miles
        </text>
        <rect
          x={192}
          y={70}
          width={px}
          height={px}
          fill="none"
          stroke="#b5b5b5"
        />
        <g transform={`translate(${min * 3.5 * px} 0)`}>
          <rect
            x={192}
            y={70}
            width={px}
            height={px}
            fill="#fff"
            stroke={BLUE}
            strokeWidth="2.2"
          />
        </g>
        {min ? (
          <path
            d={`M200 78H${200 + min * 3.5 * px}`}
            stroke={BLUE}
            strokeDasharray="3 4"
          />
        ) : null}
      </svg>
      <label className="toy-range">
        <span>early</span>
        <input
          type="range"
          min={-2.5}
          max={2.5}
          step={0.1}
          value={min}
          aria-label="Minutes the jump time is off by"
          onChange={(e) => setMin(Number(e.target.value))}
        />
        <span>late</span>
      </label>
      <figcaption>
        {min
          ? `Get the jump time wrong by ${Math.round(Math.abs(min) * 60)} seconds and the best square mile is ${miles.toFixed(1)} miles away.`
          : "The best square mile, if the jump time is exactly right. Slide it."}
      </figcaption>
    </figure>
  );
}

/* ---- lidcordion: angle in, air out ---- */

const lidAt = (t: number) => 70 + 24 * Math.sin(t) + 11 * Math.sin(t * 2.3 + 1);
const airAt = (t: number) =>
  Math.abs(24 * Math.cos(t) + 25.3 * Math.cos(t * 2.3 + 1));

export function Air() {
  const ref = useRef<SVGSVGElement>(null);
  const [t, setT] = useState(3);
  useFrame(ref, (dt) => {
    if (dt) setT((n) => n + dt * 1.4);
  });
  const trace = (y: (at: number) => number) =>
    Array.from({ length: 91 }, (_, i) => {
      const at = t - (90 - i) * 0.07;
      return `${i ? "L" : "M"}${i * 3.6 + 8} ${y(at).toFixed(1)}`;
    }).join("");
  const lid = (y: number) => 62 - (y - 70) * 1.1;
  return (
    <figure className="drawn">
      <svg
        ref={ref}
        viewBox="0 0 400 190"
        role="img"
        aria-label="Two lines: how open the lid is, and how loud it plays"
      >
        <g fill="none" strokeWidth="2.2" strokeLinejoin="round">
          <path d={trace((n) => lid(lidAt(n)))} stroke="#141414" />
          <path d={trace((n) => 176 - airAt(n) * 1.15)} stroke={BLUE} />
        </g>
        <circle cx="332" cy={lid(lidAt(t))} r="4.5" fill="#141414" />
        <circle cx="332" cy={176 - airAt(t) * 1.15} r="4.5" fill={BLUE} />
        <g className="toy-tag">
          <text x="344" y={lid(lidAt(t)) + 4} style={{ fontSize: 11 }}>
            lid {Math.round(lidAt(t))}°
          </text>
          <text
            x="344"
            y={180 - airAt(t) * 1.15}
            fill={BLUE}
            style={{ fontSize: 11 }}
          >
            loud
          </text>
        </g>
      </svg>
      <figcaption>
        When the black line goes flat, the lid has stopped, and so has the
        sound.
      </figcaption>
    </figure>
  );
}

/* ---- the house: sixty-one spots ---- */

const SPOTS = Array.from({ length: 61 }, (_, i) => {
  const x = (i % 13) * 29 + 14;
  const y = Math.floor(i / 13) * 29 + 14;
  return {
    i,
    x,
    y,
    pit: [gen.rectangle(x - 7, y - 7, 14, 14, pen(i + 3, "#141414", 1.2))],
    cross: [
      gen.line(x - 11, y + 10, x + 11, y - 10, pen(i + 90, "#c8432b", 1.6)),
    ],
  };
});
const REAL = 37;

export function Sift() {
  const ref = useRef<HTMLElement>(null);
  const [gone, setGone] = useState(0);
  const [on, setOn] = useState(false);
  const clock = useRef(0);
  useFrame(
    ref,
    (dt) => {
      if (!on || gone >= 61) return;
      clock.current += dt;
      if (clock.current < 0.045) return;
      clock.current = 0;
      setGone(gone + 1);
    },
    true,
  );
  return (
    <figure className="drawn" ref={ref}>
      <svg
        viewBox="0 0 378 146"
        role="img"
        aria-label="Sixty-one small squares, crossed out until one is left"
      >
        {SPOTS.map((s) => (
          <g key={s.i}>
            <Paths shapes={s.pit} />
            {s.i < gone && s.i !== REAL ? <Paths shapes={s.cross} /> : null}
          </g>
        ))}
        {gone >= 61 ? (
          <rect
            x={SPOTS[REAL].x - 12}
            y={SPOTS[REAL].y - 12}
            width="24"
            height="24"
            fill="none"
            stroke={BLUE}
            strokeWidth="2.4"
          />
        ) : null}
      </svg>
      <div className="toy-row">
        <button
          type="button"
          className="toy-do"
          onClick={() => {
            if (gone >= 61) setGone(0);
            setOn(gone < 61);
          }}
        >
          {gone >= 61 ? "put them back" : "check them all"}
        </button>
        <output>{gone >= 61 ? "1 held up" : "61 spots"}</output>
      </div>
    </figure>
  );
}

/* ---- jewel city: three books, three heights ---- */

const BOOKS = [432, 433, 435];
const TOWERS = BOOKS.map((ft, i) => {
  const x = 78 + i * 122;
  const top = 34 + (435 - ft) * 14;
  return {
    ft,
    x,
    top,
    art: [
      gen.linearPath(
        [
          [x - 34, 190],
          [x - 34, top + 92],
          [x - 22, top + 92],
          [x - 22, top + 52],
          [x - 11, top + 52],
          [x - 11, top + 20],
          [x, top],
          [x + 11, top + 20],
          [x + 11, top + 52],
          [x + 22, top + 52],
          [x + 22, top + 92],
          [x + 34, top + 92],
          [x + 34, 190],
        ],
        pen(i + 5),
      ),
    ],
  };
});

export function Towers() {
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 400 196"
        role="img"
        aria-label="The same tower drawn three times: 432, 433 and 435 feet tall"
      >
        {TOWERS.map((t) => (
          <g key={t.ft}>
            <path
              d={`M${t.x - 48} ${t.top}H${t.x + 48}`}
              stroke={BLUE}
              strokeWidth="1"
            />
            <Paths shapes={t.art} />
            <text x={t.x} y={t.top - 8} textAnchor="middle" className="toy-num">
              {t.ft} ft
            </text>
          </g>
        ))}
        <path d="M20 190H380" stroke="#141414" strokeWidth="1.5" />
      </svg>
      <figcaption>
        One tower, three books. The difference is stretched here so you can see
        it.
      </figcaption>
    </figure>
  );
}

/* ---- good company: what each one hears ---- */

export function Redact() {
  const [chief, setChief] = useState(false);
  const Hide = ({ children }: { children: string }) => (
    <span className="redact" data-on={chief ? "" : undefined}>
      <span aria-hidden={chief}>{children}</span>
    </span>
  );
  return (
    <figure className="drawn redacted">
      <div className="toy-steps">
        <button
          type="button"
          aria-pressed={!chief}
          onClick={() => setChief(false)}
        >
          Maya&rsquo;s agent
        </button>
        <button
          type="button"
          aria-pressed={chief}
          onClick={() => setChief(true)}
        >
          the chief
        </button>
      </div>
      <p>
        <Hide>Maya is paying off student loans</Hide> and{" "}
        <Hide>has to keep dinner under $25</Hide>, so the answer is{" "}
        <b>DECLINE: budget</b>.
      </p>
    </figure>
  );
}

/* ---- etch: what each sound moves ---- */

const SOUNDS = ["kick", "bass", "synths", "hats"] as const;
const ring = (r: number, wob: number, n: number) =>
  `${Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const q = r + Math.sin(a * n) * wob;
    return `${i ? "L" : "M"}${(200 + Math.cos(a) * q * 1.5).toFixed(1)} ${(105 + Math.sin(a) * q * 0.8).toFixed(1)}`;
  }).join("")}Z`;

export function Sounds() {
  const [on, setOn] = useState<(typeof SOUNDS)[number]>("kick");
  return (
    <figure className="drawn sounds" data-on={on}>
      <svg
        viewBox="0 0 400 210"
        role="img"
        aria-label="Rings of light, with the part each sound moves lit up"
      >
        <rect width="400" height="210" fill="#0b0709" />
        <g fill="none" strokeWidth="1.4">
          <g data-part="bass" stroke="#ff8430">
            {[38, 44, 50, 56].map((r) => (
              <path key={r} d={ring(r, 3, 3)} />
            ))}
          </g>
          <g data-part="synths" stroke="#ffb3a0">
            {[64, 68, 72].map((r) => (
              <path key={r} d={ring(r, 6, 9)} />
            ))}
          </g>
          <g data-part="hats" stroke="#5b7cff">
            {[84, 91, 98].map((r) => (
              <path key={r} d={ring(r, 11, 5)} />
            ))}
          </g>
          <g data-part="kick" stroke="#ff2e40">
            <circle cx="200" cy="105" r="5" fill="#ff2e40" />
            {[12, 20, 28].map((r) => (
              <path key={r} d={ring(r, 0, 1)} />
            ))}
          </g>
        </g>
      </svg>
      <div className="toy-steps">
        {SOUNDS.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={on === s}
            onClick={() => setOn(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </figure>
  );
}

/* ---- celestial: a curtain made of its own number ---- */

export function Curtain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const hand = useRef({ x: -1, y: 0 });
  useFrame(ref, (_, t) => {
    const canvas = ref.current;
    if (!canvas) return;
    const { ctx, w, h } = sized(canvas);
    if (!ctx) return;
    ctx.fillStyle = "#070b14";
    ctx.fillRect(0, 0, w, h);
    ctx.font = "11px ui-monospace, Menlo, monospace";
    const word = "557.7nm";
    const cols = Math.floor(w / 9);
    for (let c = 0; c < cols; c++) {
      const u = c / cols;
      const fold =
        Math.sin(u * 7 + t * 0.35) * 0.5 + Math.sin(u * 17 - t * 0.5) * 0.24;
      const top = h * (0.3 + fold * 0.22);
      for (let r = 0; r < 13; r++) {
        let x = c * 9 + Math.sin(t * 0.6 + r * 0.25 + u * 9) * 4;
        const y = top + r * 12;
        const near = x - hand.current.x;
        const pull = hand.current.x < 0 ? 0 : Math.exp(-(near * near) / 2600);
        x += Math.sign(near) * pull * 26;
        const light =
          Math.max(0, 1 - r / 13) * (0.45 + 0.55 * Math.abs(fold + 0.3));
        ctx.fillStyle = `rgba(${r < 2 ? 190 : 96}, 255, ${r < 2 ? 190 : 140}, ${light.toFixed(3)})`;
        ctx.fillText(word[(c + r) % word.length], x, y);
      }
    }
  });
  return (
    <figure className="drawn">
      <canvas
        ref={ref}
        className="curtain"
        role="img"
        aria-label="A green aurora made of the characters 557.7nm"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          hand.current = { x: e.clientX - r.left, y: e.clientY - r.top };
        }}
        onPointerLeave={() => {
          hand.current.x = -1;
        }}
      />
      <figcaption>
        An aurora written in its own wavelength. Move across it to part it.
      </figcaption>
    </figure>
  );
}

/* ---- ordinary days: a picture from a number ---- */

export function Formula() {
  const [n, setN] = useState(24);
  const dots = Array.from({ length: 48 }, (_, i) => {
    const a = i * 0.42 + n * 0.05;
    const r = 8 + i * 1.7 + Math.sin(n * 0.12 + i * 0.4) * 9;
    return { i, x: 200 + Math.cos(a) * r * 1.7, y: 92 + Math.sin(a) * r };
  });
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 400 184"
        role="img"
        aria-label={`A spiral of circles, frame ${n}`}
      >
        {dots.map((d) => (
          <circle
            key={d.i}
            cx={d.x.toFixed(1)}
            cy={d.y.toFixed(1)}
            r={(1.6 + d.i * 0.13).toFixed(1)}
            fill="none"
            stroke={d.i % 12 === n % 12 ? BLUE : "#141414"}
            strokeWidth="1.4"
          />
        ))}
      </svg>
      <label className="toy-range">
        <span>draw({n})</span>
        <input
          type="range"
          min={0}
          max={180}
          value={n}
          aria-label="Frame number"
          onChange={(e) => setN(Number(e.target.value))}
        />
      </label>
      <figcaption>
        Same idea, drawn right here: a frame number goes in, a picture comes
        out. This one isn&rsquo;t from the film.
      </figcaption>
    </figure>
  );
}

/* ---- prompt2pump: arrows that agree ---- */

const GENES = [1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1];
const DRUGS = [
  { name: "matches", odd: [4] },
  { name: "opposite", odd: [0, 1, 2, 3, 5, 6, 7, 8, 9, 11] },
  { name: "no pattern", odd: [1, 3, 4, 6, 9, 11] },
];

export function Arrows() {
  const [at, setAt] = useState(0);
  const arrow = (x: number, y: number, up: number, ink: string) => (
    <path
      key={`${x}-${y}`}
      d={
        up
          ? `M${x} ${y + 13}V${y - 13}M${x - 6} ${y - 6}L${x} ${y - 13}L${x + 6} ${y - 6}`
          : `M${x} ${y - 13}V${y + 13}M${x - 6} ${y + 6}L${x} ${y + 13}L${x + 6} ${y + 6}`
      }
      fill="none"
      stroke={ink}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
  const odd = DRUGS[at].odd as readonly number[];
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 400 112"
        role="img"
        aria-label="Two rows of arrows, one for exercise and one for a molecule"
      >
        <g className="toy-tag" style={{ fontSize: 11 }}>
          <text x="0" y="34" style={{ fontSize: 11 }}>
            exercise
          </text>
          <text x="0" y="88" style={{ fontSize: 11 }}>
            molecule
          </text>
        </g>
        {GENES.map((g, i) => {
          const x = 92 + i * 26;
          const same = !odd.includes(i);
          return (
            <g key={x}>
              {arrow(x, 30, g, "#141414")}
              {arrow(x, 84, same ? g : 1 - g, same ? BLUE : "#b5b5b5")}
            </g>
          );
        })}
      </svg>
      <div className="toy-steps">
        {DRUGS.map((d, i) => (
          <button
            key={d.name}
            type="button"
            aria-pressed={at === i}
            onClick={() => setAt(i)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <figcaption>
        Each arrow is a gene going up or down. These twelve are made up to show
        the idea.
      </figcaption>
    </figure>
  );
}

/* ---- player two: most of it is thrown out ---- */

export function Funnel() {
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 400 96"
        role="img"
        aria-label="68 videos found, 36 watched, 22 kept"
      >
        {Array.from({ length: 68 }, (_, i) => i).map((i) => {
          const x = (i % 23) * 17 + 13;
          const y = Math.floor(i / 23) * 28 + 20;
          const kept = i < 22;
          const seen = i < 36;
          return (
            <g key={i}>
              <rect
                x={x - 6}
                y={y - 9}
                width="12"
                height="18"
                fill={kept ? BLUE : "#fff"}
                stroke={kept ? BLUE : seen ? "#141414" : "#c9c9c9"}
                strokeWidth="1.3"
              />
              {seen && !kept ? (
                <path
                  d={`M${x - 8} ${y + 9}L${x + 8} ${y - 9}`}
                  stroke="#c8432b"
                  strokeWidth="1.6"
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      <figcaption>
        One run: 68 videos found, 36 judged, 22 kept. It took 16 minutes 46
        seconds and nobody touched it.
      </figcaption>
    </figure>
  );
}

/* ---- foundry: a ledger that won't be rubbed out ---- */

const BOOK = [
  "spawned a shop",
  "bought a page",
  "listed the work",
  "nobody paid yet",
];

export function Ledger() {
  const [tries, setTries] = useState(0);
  return (
    <figure className="drawn ledger">
      <ol key={tries} data-shake={tries ? "" : undefined}>
        {BOOK.map((b) => (
          <li key={b}>
            <span>{b}</span>
            <button
              type="button"
              className="toy-do"
              onClick={() => setTries(tries + 1)}
            >
              delete
            </button>
          </li>
        ))}
        {tries ? (
          <li data-new="">
            <span>
              tried to delete something{tries > 1 ? `, ${tries} times` : ""}.
              refused
            </span>
          </li>
        ) : null}
      </ol>
    </figure>
  );
}

/* ---- weaver: sixteen of seventeen ---- */

const TALLY = (n: number, y: number) =>
  Array.from({ length: 17 }, (_, i) => ({
    i,
    x: i * 21 + 26,
    y,
    ok: i < n,
  }));

export function Mends() {
  return (
    <figure className="drawn">
      <svg
        viewBox="0 0 400 118"
        role="img"
        aria-label="Semgrep alone fixed 1 of 17. Weaver fixed 16 of 17."
      >
        {[
          { say: "Semgrep's own fixes: 1", row: TALLY(1, 34) },
          { say: "Weaver: 16", row: TALLY(16, 92) },
        ].map((g) => (
          <g key={g.say}>
            <text x="16" y={g.row[0].y - 18} style={{ fontSize: 12 }}>
              {g.say}
            </text>
            {g.row.map((d) => (
              <path
                key={d.i}
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                stroke={d.ok ? BLUE : "#c8432b"}
                d={
                  d.ok
                    ? `M${d.x - 9} ${d.y}q9 6 18 0`
                    : `M${d.x - 9} ${d.y}q3 2 4 9M${d.x + 9} ${d.y}q-3 2 -4 7`
                }
              />
            ))}
          </g>
        ))}
      </svg>
    </figure>
  );
}
