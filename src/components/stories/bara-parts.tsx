import { useState } from "react";
import { at } from "@/components/story-bits";
import s from "./bara.module.css";

/*
 * every logged result for the three devices the night loop ran most, from
 * docs/NIGHT-LOOP.md in the bara repo. the time is when it was written down.
 */

type Cell = [ok: boolean, why: string] | null;
const TIMES = [
  "05:17",
  "05:50",
  "06:17",
  "06:42",
  "07:05",
  "07:29",
  "08:15",
  "09:05",
  "09:35",
  "10:40",
  "11:05",
  "11:33",
  "11:55",
] as const;

const ROWS: readonly { name: string; cells: readonly Cell[] }[] = [
  {
    name: "Controller",
    cells: [
      [false, "a knob's corners cut through the case"],
      [true, "every check, in 281 seconds"],
      [true, "again, in 297 seconds"],
      [false, "it had four thumbsticks. two hung underneath"],
      [false, "one stick jumped to the back of the board"],
      [true, "every check, in 439 seconds"],
      [false, "it picked AA batteries that didn't fit the body"],
      [false, "60 board errors, from parts drawn with tiny holes"],
      [false, "three wires the router couldn't finish"],
      [false, "8 board errors, all from one motor chip"],
      [true, "every check, in 183 seconds"],
      [true, "again, in 303 seconds"],
      [true, "again, in 224 seconds"],
    ],
  },
  {
    name: "Monitor",
    cells: [
      [true, "every check"],
      [false, "it couldn't find speakers"],
      [true, "every check, in 718 seconds"],
      null,
      [true, "every check, in 707 seconds"],
      [true, "every check, in 718 seconds"],
      [true, "every check, with real HDMI sockets"],
      null,
      [false, "it lost its standby light, plus one board error"],
      null,
      null,
      null,
      null,
    ],
  },
  {
    name: "Mouse",
    cells: [
      [false, "two sensors, both hanging into a solid floor"],
      [false, "no sensor and no lens"],
      [false, "8 board errors, and shaped like a peanut"],
      null,
      null,
      [false, "board errors gone. the top was still cut open"],
      [false, "only one thing left: it doesn't look like a mouse"],
      null,
      [false, "still a peanut"],
      null,
      [false, "doesn't look like a mouse"],
      [false, "the board didn't build this time"],
      [false, "doesn't look like a mouse"],
    ],
  },
];

/** one morning of the loop. pick a square to see what happened */
export function Grid() {
  const [on, setOn] = useState<readonly [number, number]>([0, 3]);
  const [r, c] = on;
  const cell = ROWS[r].cells[c];
  return (
    <figure className={`plot ${s.grid}`}>
      <p className="plot-label">Did it pass every check? Sat 24 Oct</p>
      {ROWS.map((row, i) => (
        <div className={s.row} key={row.name}>
          <span>{row.name}</span>
          {row.cells.map((x, j) =>
            x ? (
              <button
                key={TIMES[j]}
                type="button"
                aria-pressed={i === r && j === c}
                aria-label={`${row.name}, ${TIMES[j]}: ${x[0] ? "passed" : "failed"}, ${x[1]}`}
                data-ok={x[0]}
                onClick={() => setOn([i, j])}
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setOn([i, j])
                }
              >
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  {x[0] ? (
                    <circle cx="10" cy="10" r="6" fill="#1f4fff" />
                  ) : (
                    <path
                      d="M5 5l10 10m0-10L5 15"
                      stroke="#c8432b"
                      strokeWidth="2.4"
                    />
                  )}
                </svg>
              </button>
            ) : (
              <i key={TIMES[j]} />
            ),
          )}
        </div>
      ))}
      <p className={`plot-more ${s.why}`}>
        {TIMES[c]} {ROWS[r].name}: {cell?.[1]}
      </p>
      <figcaption>
        Left to right is one morning, each column a newer version of the engine.
        Blue passed, red didn&rsquo;t, a gap means nothing was logged. These are
        the three devices it tried most, not all of them.
      </figcaption>
    </figure>
  );
}

// the pads of chip U7, in mm, straight out of the board file
const PADS = [-0.75, -0.25, 0.25, 0.75].flatMap((y) => [
  [-0.9, y],
  [0.9, y],
]);
const mm = (v: number) => v * 74;

/** the board that failed, and the one chip that did it */
export function Chip() {
  return (
    <figure className="plot">
      <p className="plot-label">Eight errors, one chip</p>
      <svg
        viewBox="0 0 600 330"
        role="img"
        aria-label="A circuit board with one tiny chip circled, and that chip enlarged: its centre pad sits 0.125 millimetres from all eight of its own pins"
        className={s.chip}
      >
        <image
          href={at("bara-carrier.webp")}
          x="0"
          y="36"
          width="316"
          height="264"
        />
        <g fill="none" stroke="#c8432b" strokeWidth="1.5">
          <circle cx="201" cy="102" r="11" />
          <path d="M212 99L372 60M210 109L372 272" strokeDasharray="3 3" />
        </g>
        <g transform="translate(478 166)">
          <rect
            x={mm(-0.525)}
            y={mm(-0.875)}
            width={mm(1.05)}
            height={mm(1.75)}
            fill="#d5d5d5"
          />
          {PADS.map(([x, y]) => (
            <g key={`${x} ${y}`}>
              <rect
                x={mm(x - 0.25)}
                y={mm(y - 0.15)}
                width={mm(0.5)}
                height={mm(0.3)}
                fill="#141414"
              />
              <rect
                x={mm(x < 0 ? -0.65 : 0.525)}
                y={mm(y - 0.15)}
                width={mm(0.125)}
                height={mm(0.3)}
                fill="#c8432b"
              />
            </g>
          ))}
          <text y="4" textAnchor="middle" className="tick-label strong">
            U7
          </text>
          <text y="104" textAnchor="middle" className="tick-label strong">
            0.125 mm gaps
          </text>
          <text y="122" textAnchor="middle" className="tick-label">
            the rule is 0.15
          </text>
        </g>
      </svg>
      <figcaption>
        A real board Bara generated, checked again with KiCad 10. All eight
        errors are the pad in the middle of this 2 mm chip sitting too close to
        the chip&rsquo;s own pins.
      </figcaption>
    </figure>
  );
}
