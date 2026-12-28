import css from "./popper.module.css";

/*
 * the four practice pull requests in popper's repo, each run on the old and
 * new code with an input picked for this page. not popper's own output
 */
const CHECKS = [
  ["cart total", "an empty cart", true, true],
  ["cart total", "no cart at all", false, false],
  ["pages", "a full page of 4", false, true],
  ["merge settings", "two nested settings", false, true],
  ["merge settings", "two flat settings", true, true],
  ["retry upload", "fails once, then works", false, false],
  ["retry upload", "works first time", true, true],
] as const;

const word = (ok: boolean) => (ok ? "passes" : "fails");

export const Checks = () => (
  <figure className="plot">
    <table className={css.checks}>
      <thead>
        <tr>
          <th>The fix</th>
          <th>Tested with</th>
          <th>Old</th>
          <th>New</th>
          <th>So</th>
        </tr>
      </thead>
      <tbody>
        {CHECKS.map(([fix, input, was, now]) => (
          <tr
            key={fix + input}
            data-tone={now ? (was ? "none" : "proof") : "false"}
          >
            <td>{fix}</td>
            <td>{input}</td>
            <td data-fail={was ? undefined : ""}>{word(was)}</td>
            <td data-fail={now ? undefined : ""}>{word(now)}</td>
            <td>{now ? (was ? "nothing" : "proof") : "false claim"}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <figcaption>
      The four practice pull requests, run again for this page with inputs
      picked by hand. Three of the seven results are two passes, and they tell
      you nothing.
    </figcaption>
  </figure>
);
