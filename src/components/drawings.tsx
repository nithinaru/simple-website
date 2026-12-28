import { useState } from "react";
import { gen, Paths } from "@/components/sketch";
import { PAINT } from "@/components/toys/tape";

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
