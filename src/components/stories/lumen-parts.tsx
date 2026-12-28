import { useState } from "react";
import s from "./lumen.module.css";

/*
 * what the tab key lands on in wikipedia's "screen reader" page, in order,
 * read off the live page on 28 dec 2026 at 1280 wide. the article starts
 * at stop 68.
 */
const STOPS = [
  "Jump to content",
  "Main menu",
  "Move Main menu to sidebar",
  "Visit the main page",
  "Guides to browsing Wikipedia",
  "Articles related to current events",
  "Visit a randomly selected article",
  "Learn about Wikipedia and how it works",
  "How to contact Wikipedia",
  "Guidance on how to use and edit Wikipedia",
  "Learn how to edit Wikipedia",
  "The hub for editors",
  "A list of recent changes to Wikipedia",
  "Add images or other media",
  "A list of all special pages",
  "an unnamed menu control",
  "Search Wikipedia",
  "Search",
  "Donate",
  "Create account",
  "Log in",
  "Hide Contents",
  "(Top)",
  "History",
  "Types",
  "Toggle Types subsection",
  "Command-line (text)",
  "Graphical",
  "Off-screen models",
  "Accessibility APIs",
  "Customization",
  "Toggle Customization subsection",
  "Verbosity",
  "Language",
  "See also",
  "References",
  "27 languages",
  "Article",
  "Talk",
  "Read",
  "Edit",
  "View history",
  "Save",
  "Tools",
  "Move Tools to sidebar",
  "Pages that link here",
  "Recent changes in linked pages",
  "Permanent link to this revision",
  "More information about this page",
  "How to cite this page",
  "an unnamed menu control",
  "an unnamed menu control",
  "Expand everything",
  "Edit interlanguage links",
  "Download this page as a PDF file",
  "Printable version of this page",
  "an unnamed menu control",
  "Structured data on this page",
  "Hide Appearance",
  "a display setting",
  "a display setting",
  "a display setting",
  "a display setting",
  "a display setting",
  "a display setting",
  "a display setting",
  "a display setting",
  "Wikipedia:Using a screen reader",
];
const ALL = 345;
const OURS = 18;

export function Tabs() {
  const [n, setN] = useState(0);
  const go = (by: number) => setN(Math.min(ALL, n + by));
  const here =
    n === 0
      ? "Nothing yet. Press Tab."
      : n <= STOPS.length
        ? STOPS[n - 1]
        : n < ALL
          ? "a link somewhere in the article or below it"
          : "the end of the page";
  return (
    <figure className={`${s.tabs} wide`}>
      <div className={s.row}>
        <span>Wikipedia</span>
        <svg
          viewBox={`0 0 ${ALL * 2} 26`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Array.from({ length: ALL }, (_, i) => (
            <rect
              // biome-ignore lint/suspicious/noArrayIndexKey: the stops don't move
              key={i}
              x={i * 2}
              y={i === 67 ? 0 : 7}
              width="1.1"
              height={i === 67 ? 26 : 19}
              fill={i < n ? "#1f4fff" : i === 67 ? "#141414" : "#cfcfcf"}
            />
          ))}
        </svg>
        <b>
          {n} of {ALL}
        </b>
      </div>
      <div className={s.row}>
        <span>Lumen</span>
        <svg
          viewBox={`0 0 ${ALL * 2} 26`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Array.from({ length: OURS }, (_, i) => (
            <rect
              // biome-ignore lint/suspicious/noArrayIndexKey: the stops don't move
              key={i}
              x={i * 2}
              y="7"
              width="1.1"
              height="19"
              fill={i < n ? "#1f4fff" : "#cfcfcf"}
            />
          ))}
        </svg>
        <b>
          {Math.min(n, OURS)} of {OURS}
        </b>
      </div>
      <p className={s.here} aria-live="polite">
        {here}
      </p>
      <p className={s.keys}>
        <button type="button" className="toy-do" onClick={() => go(1)}>
          Tab
        </button>
        <button type="button" className="toy-do" onClick={() => go(10)}>
          Tab ten times
        </button>
        <button type="button" className="toy-do" onClick={() => setN(0)}>
          start again
        </button>
      </p>
      <figcaption>
        The tall line is stop 68, the first link in the article itself.
        {n >= OURS ? " Lumen’s page is already finished." : ""}
      </figcaption>
    </figure>
  );
}

const SCORES = [
  ["Hacker News", 53],
  ["Craigslist", 74],
  ["Wikipedia", 91],
  ["W3C", 97],
  ["MDN", 100],
] as const;
const y = (score: number) => 24 + (100 - score) * 4.3;

export function Slope() {
  return (
    <figure>
      <p className="plot-label">
        Lighthouse accessibility score, out of 100, before and after
      </p>
      <svg
        viewBox="0 0 420 264"
        className={s.slope}
        role="img"
        aria-label="Hacker News goes from 53 to 100, Craigslist from 74, Wikipedia from 91 and W3C from 97. MDN was already 100."
      >
        {SCORES.map(([name, score]) => {
          const main = name === "Wikipedia";
          const ink = main ? "#1f4fff" : "#b9b9b9";
          return (
            <g key={name}>
              <line
                x1="150"
                x2="340"
                y1={y(score)}
                y2={y(100)}
                stroke={ink}
                strokeWidth={main ? 2.5 : 1.5}
              />
              <circle cx="150" cy={y(score)} r="3.5" fill={ink} />
              <text
                x="138"
                y={y(score) + (score === 100 ? 0 : score === 97 ? 7 : 5)}
                textAnchor="end"
                fill={main ? "#1f4fff" : "#141414"}
              >
                {name} {score}
              </text>
            </g>
          );
        })}
        <circle cx="340" cy={y(100)} r="4" fill="#1f4fff" />
        <text x="352" y={y(100) + 5} fill="#1f4fff">
          100
        </text>
        <text x="150" y="258" textAnchor="middle" fill="#767676">
          As it is
        </text>
        <text x="340" y="258" textAnchor="middle" fill="#767676">
          in Lumen
        </text>
      </svg>
      <figcaption>
        One run each on 28 December 2026. Pages change, so yours might differ.
      </figcaption>
    </figure>
  );
}
