import { useState } from "react";
import css from "./truffle.module.css";

/*
 * one of the twelve test sentences in the repo, and the form it should turn
 * into. each bit of the sentence knows which box it fills.
 */
const BITS = [
  { say: "Use mean-variance", box: "goal" },
  { say: " with " },
  { say: "risk aversion 2", box: "risk_aversion" },
  { say: " for " },
  { say: "AAA, BBB, CCC, and DDD", box: "universe" },
  { say: "; stay " },
  { say: "long only", box: "long_only" },
  { say: ", " },
  { say: "fully invested", box: "budget" },
  { say: ", and " },
  { say: "cap every name at 35%", box: "box" },
  { say: "." },
];
const FORM = [
  { box: "universe", is: "AAA, BBB, CCC, DDD", means: "what it can pick from" },
  { box: "goal", is: "mean_variance", means: "weigh return against risk" },
  { box: "risk_aversion", is: "2.0", means: "how much it minds risk" },
  { box: "budget", is: "total 1.0", means: "spend all of it" },
  { box: "long_only", is: "yes", means: "no betting against anything" },
  { box: "box", is: "lower 0, upper 0.35", means: "no name over 35%" },
];

export function FillIn() {
  const [on, setOn] = useState("box");
  return (
    <figure>
      <p className={css.said}>
        &ldquo;
        {BITS.map(({ say, box }) =>
          box ? (
            <button
              key={say}
              type="button"
              aria-pressed={on === box}
              onClick={() => setOn(box)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOn(box)}
            >
              {say}
            </button>
          ) : (
            say
          ),
        )}
        &rdquo;
      </p>
      <dl className={css.form}>
        {FORM.map((f) => (
          <div key={f.box} data-on={on === f.box ? "" : undefined}>
            <dt>{f.box}</dt>
            <dd>{f.is}</dd>
          </div>
        ))}
      </dl>
      <figcaption>
        <span aria-live="polite">{FORM.find((f) => f.box === on)?.means}.</span>{" "}
        Tap an underlined bit to see the box it fills. The sentence and the
        right answer are from the repo&rsquo;s own test set.
      </figcaption>
    </figure>
  );
}

/** what it really prints when five names are capped at 15% each */
export function Refusal() {
  return (
    <figure>
      <div className={css.printed}>
        <b>Constraints conflict</b>
        {`
The verified irreducible conflict contains: the budget constraint, the universe-wide position bounds. The confirmed constraints have no common feasible allocation. At most 5 names can carry 15% each, so their maximum total is 75% versus a 100% budget.

`}
        <i>Verified repairs</i>
        {`
1  per-name position bounds: Raise upper from 15% to 20%.`}
      </div>
      <figcaption>
        Real output, cut down a little. The rules were five names, everything
        invested, and nothing over 15%.
      </figcaption>
    </figure>
  );
}
