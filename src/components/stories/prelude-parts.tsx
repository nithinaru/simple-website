import css from "./prelude.module.css";

/* the sample insurance reply our parser is checked against, in its order */
const REPLY = [
  ["1", "active", "the plan's switched on", "yes"],
  ["B", "co-payment", "in network", "$20"],
  ["B", "co-payment", "out of network", "$75"],
  ["C", "deductible", "for the whole year", "$1,000"],
  ["C", "deductible", "still left to pay", "$400"],
  ["A", "co-insurance", "your share after that", "20%"],
] as const;
const USED = new Set([0, 1, 4, 5]);

export const Reply = () => (
  <figure className="plot">
    <p className="plot-label">one insurance reply, six lines</p>
    <ul className={css.reply}>
      {REPLY.map(([code, name, more, value], i) => (
        <li key={name + more} data-on={USED.has(i) ? "" : undefined}>
          <code>{code}</code>
          <span>
            {name}
            <small>{more}</small>
          </span>
          <b>{value}</b>
        </li>
      ))}
    </ul>
    <figcaption>
      The four in blue are the ones Prelude reads out. It&rsquo;s the sample
      reply we test with, not a real person&rsquo;s plan.
    </figcaption>
  </figure>
);
