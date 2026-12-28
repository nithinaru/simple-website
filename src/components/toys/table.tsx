import { useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";
import { LOG } from "@/components/stories/good-company-parts";
import css from "./openers.module.css";
import { still, useFrame } from "./use-frame";

/*
 * good company: the real negotiation, off the server's log. you can read what
 * everybody told their own agent. then switch, and see what the chief got.
 */

const ink = (seed: number) => ({
  seed,
  roughness: 1,
  stroke: "#141414",
  strokeWidth: 1.8,
});

// what each made-up person told their own agent, from the project's test data
const PEOPLE = [
  { name: "Nithin", secret: "Nothing to hide", hides: false, seed: 11 },
  {
    name: "Maya",
    secret: "Paying off loans. $25 is the limit",
    hides: true,
    seed: 21,
  },
  {
    name: "Daniel",
    secret: "Cart closes at 6. Has to leave by 8",
    hides: true,
    seed: 31,
  },
  {
    name: "Priya",
    secret: "Looks after her mom on Fridays",
    hides: true,
    seed: 41,
  },
].map((p) => ({ ...p, face: [gen.circle(30, 30, 50, ink(p.seed))] }));

const PLANS: Record<number, readonly [string, string]> = {
  49.5: ["Golden Lotus Vegan", "$22"],
  99.8: ["Udupi Palace", "$18"],
  220.2: ["Udupi Palace", "$18"],
};
const START = LOG.findIndex((m) => m.kind === "plan");
const LAST = LOG.length - 1;
const clock = (t: number) =>
  `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

export function Table({ mini }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(START);
  const [run, setRun] = useState(true);
  const [chief, setChief] = useState(false);
  const wait = useRef(0);
  useFrame(ref, (dt) => {
    if (!dt) {
      if (still()) setAt(LAST);
      return;
    }
    if (!run) return;
    wait.current += dt;
    if (wait.current < (at === LAST ? 3.6 : 1.1)) return;
    wait.current = 0;
    setAt(at === LAST ? START : at + 1);
  });

  const now = LOG[at];
  let from = at;
  while (LOG[from].kind !== "plan") from--;
  const [place, price] = PLANS[LOG[from].t];
  const done = now.kind === "done";
  const answer = (name: string) =>
    LOG.slice(from, at + 1).find((m) => m.who === name && m.kind !== "plan");

  return (
    <div
      ref={ref}
      className={css.dinner}
      data-mini={mini ? "" : undefined}
      data-shrink={mini ? "" : undefined}
    >
      <div className={css.seats}>
        {PEOPLE.map((p) => {
          const said = answer(p.name);
          const no = said?.kind === "no";
          return (
            <div key={p.name} className={css.seat}>
              <svg viewBox="0 0 60 60" aria-hidden="true">
                <Paths shapes={p.face} />
                <circle cx="22" cy="25" r="2.2" fill="#141414" />
                <circle cx="38" cy="25" r="2.2" fill="#141414" />
                <path
                  d={
                    no
                      ? "M21 42Q30 34 39 42"
                      : said
                        ? "M20 36Q30 47 40 36"
                        : "M22 39H38"
                  }
                  fill="none"
                  stroke="#141414"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <p>
                <b>{p.name}</b>
                <span
                  className={css.secret}
                  data-hidden={chief && p.hides ? "" : undefined}
                >
                  {chief && p.hides ? (
                    <span className={css.unseen}>Hidden from the chief</span>
                  ) : null}
                  <span aria-hidden={chief && p.hides}>{p.secret}</span>
                </span>
                <em data-no={no ? "" : undefined}>
                  {no ? "DECLINE: budget" : said ? "ACCEPT" : "\u00a0"}
                </em>
              </p>
            </div>
          );
        })}
        <div className={css.plan} data-done={done ? "" : undefined}>
          <small>{done ? "Booked" : "The chief agent asks"}</small>
          <b>{place}</b>
          <span>Saturday 6:30, {price} each</span>
        </div>
      </div>
      {mini ? null : (
        <div className="toy-steps">
          <button
            type="button"
            aria-pressed={chief}
            onClick={() => setChief(!chief)}
          >
            See it like the chief
          </button>
          <button
            type="button"
            onClick={() => {
              setRun(false);
              setAt(at === LAST ? START : at + 1);
            }}
          >
            Next message
          </button>
          <button type="button" onClick={() => setRun(!run)}>
            {run ? "Stop" : "Play"}
          </button>
          <span className={css.when}>{clock(now.t)} in</span>
        </div>
      )}
    </div>
  );
}
