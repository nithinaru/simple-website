/* two figures for prompt2pump, both from the project's own saved tables */

const BLUE = "#1f4fff";
const RED = "#c8432b";

type P = readonly [number, number];

const UNIFORM: readonly P[] = [
  [-0.263, 1e-5],
  [-0.238, 5e-5],
  [-0.213, 0.00031],
  [-0.188, 0.00121],
  [-0.163, 0.00405],
  [-0.138, 0.01219],
  [-0.113, 0.02895],
  [-0.088, 0.05733],
  [-0.063, 0.09686],
  [-0.038, 0.13623],
  [-0.013, 0.16213],
  [0.013, 0.16085],
  [0.037, 0.13684],
  [0.062, 0.09722],
  [0.087, 0.05839],
  [0.112, 0.02917],
  [0.137, 0.0123],
  [0.162, 0.00427],
  [0.187, 0.00132],
  [0.212, 0.00026],
  [0.237, 5e-5],
  [0.262, 2e-5],
];
const BLOCK: readonly P[] = [
  [-0.263, 4e-5],
  [-0.238, 0.00022],
  [-0.213, 0.00097],
  [-0.188, 0.00358],
  [-0.163, 0.01046],
  [-0.138, 0.02426],
  [-0.113, 0.04728],
  [-0.088, 0.07733],
  [-0.063, 0.1109],
  [-0.038, 0.13703],
  [-0.013, 0.1494],
  [0.013, 0.14443],
  [0.037, 0.12107],
  [0.062, 0.08577],
  [0.087, 0.05035],
  [0.112, 0.02388],
  [0.137, 0.00937],
  [0.162, 0.00279],
  [0.187, 0.0007],
  [0.212, 0.00011],
  [0.237, 3e-5],
];
const REAL = [
  -0.178, -0.13, -0.118, -0.098, -0.064, -0.059, -0.056, -0.031, -0.025, -0.021,
  -0.018, -0.006, -0.005, 0.002, 0.004, 0.01, 0.012, 0.032, 0.033, 0.038, 0.052,
  0.087, 0.094, 0.113, 0.128, 0.166,
];

const nx = (v: number) => 300 + v * 900;
const ny = (v: number) => 170 - (v / 0.17) * 150;

/** the 26 real compounds, drawn on top of 10,000 made-up signatures */
export function Nulls() {
  const curve = (pts: readonly P[]) =>
    `M${pts.map((p) => `${nx(p[0]).toFixed(1)} ${ny(p[1]).toFixed(1)}`).join("L")}`;
  return (
    <figure className="plot">
      <p className="plot-label">
        how often a made-up signature scores this well
      </p>
      <ul className="plot-key">
        <li>
          <i style={{ background: "#141414" }} />
          random genes
        </li>
        <li>
          <i style={{ background: "#a8a8a8" }} />
          random genes, keeping the way genes move together
        </li>
        <li>
          <i style={{ background: BLUE }} />
          the 26 real compounds
        </li>
      </ul>
      <svg
        viewBox="0 0 600 238"
        role="img"
        aria-label="The 26 measured scores sit inside the random distribution"
      >
        <line x1="20" x2="580" y1="170" y2="170" stroke="#dcdcdc" />
        <path
          d={curve(UNIFORM)}
          fill="none"
          stroke="#141414"
          strokeWidth="1.8"
        />
        <path d={curve(BLOCK)} fill="none" stroke="#a8a8a8" strokeWidth="1.8" />
        {REAL.map((v) => (
          <line
            key={v}
            x1={nx(v)}
            x2={nx(v)}
            y1="174"
            y2="196"
            stroke={BLUE}
            strokeWidth="2.4"
          />
        ))}
        <line
          x1={nx(0.166)}
          x2={nx(0.166)}
          y1="16"
          y2="196"
          stroke={BLUE}
          strokeDasharray="3 4"
        />
        <text
          x={nx(0.166) - 6}
          y="12"
          textAnchor="end"
          className="tick-label strong"
        >
          Saracatinib, the best of them
        </text>
        {[-0.2, -0.1, 0, 0.1, 0.2].map((t) => (
          <text
            key={t}
            x={nx(t)}
            y="214"
            textAnchor="middle"
            className="tick-label"
          >
            {t}
          </text>
        ))}
        <text x="300" y="234" textAnchor="middle" className="tick-label">
          Exercise match score
        </text>
      </svg>
      <figcaption>
        Saracatinib looks like something by itself, p = 0.003. But if you try 26
        things, one of them will look lucky. Correct for that and it&rsquo;s
        0.07 against the easy fakes and 0.19 against the hard ones. It needed to
        be under 0.05 on both.
      </figcaption>
    </figure>
  );
}

/* ---- the two questions ---- */

const ix = (v: number) => 12 + ((v + 0.45) / 1.15) * 576;

const ROWS = [
  {
    text: "what does this molecule do to genes?",
    at: 0.62,
    ink: BLUE,
  },
  {
    text: "which molecule looks like exercise?",
    at: 0.16,
    lo: -0.249,
    hi: 0.518,
    ink: RED,
  },
  {
    text: "the same, set up for all 8,228",
    at: -0.26,
    ink: RED,
  },
];

/** three results on the same number line, and a zero that matters */
export function Questions() {
  return (
    <figure className="plot">
      {ROWS.map((r) => (
        <div key={r.text}>
          <p className="plot-label">
            {r.text} <b>{String(r.at).replace("-", "\u2212")}</b>
          </p>
          <svg viewBox="0 0 600 34" aria-hidden="true">
            <line x1="0" x2="600" y1="17" y2="17" stroke="#dcdcdc" />
            <line
              x1={ix(0)}
              x2={ix(0)}
              y1="2"
              y2="32"
              stroke="#141414"
              strokeDasharray="3 4"
            />
            {r.lo !== undefined && r.hi !== undefined ? (
              <line
                x1={ix(r.lo)}
                x2={ix(r.hi)}
                y1="17"
                y2="17"
                stroke={r.ink}
                strokeWidth="2"
              />
            ) : null}
            <circle cx={ix(r.at)} cy="17" r="6" fill={r.ink} />
          </svg>
        </div>
      ))}
      <figcaption>
        The dashed line is zero, which is no better than guessing. The long red
        line is how unsure the second result is, and it goes right across zero.
      </figcaption>
    </figure>
  );
}
