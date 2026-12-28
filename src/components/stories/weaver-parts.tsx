import { useState } from "react";
import css from "./weaver.module.css";

/* figures for the weaver page, all from the logs in its repo */

/* one letter a hole: fixed, held for a person, only something else was
   flagged, or nothing was */
const KINDS = [
  ["XML external entity", "fff"],
  ["code injection", "fff"],
  ["insecure cookie", "fff"],
  ["unsafe deserialization", "fff"],
  ["weak hash", "fff"],
  ["command injection", "fhn"],
  ["path traversal", "ooo"],
  ["weak randomness", "ooo"],
  ["XPath injection", "ooo"],
  ["open redirect", "oon"],
  ["trust boundary", "onn"],
  ["LDAP injection", "nnn"],
  ["SQL injection", "nnn"],
  ["cross-site scripting", "nnn"],
] as const;

const STEPS = [
  [42, "holes in the sample", "Every square is a real hole somebody planted."],
  [29, "files flagged", "Semgrep said something about these."],
  [
    17,
    "right hole found",
    "In 12 of them it was complaining about something else, like a cookie.",
  ],
  [
    16,
    "fixed",
    "The red outline is the one Weaver gave up on and left for a person.",
  ],
] as const;

const shade = (c: string, step: number) => {
  if (step === 0 || c === "n") return undefined;
  if (c === "o") return step === 1 ? "flag" : undefined;
  if (step === 1) return "flag";
  if (step === 2) return "found";
  return c === "h" ? "held" : "fixed";
};

export function Funnel() {
  const [step, setStep] = useState(3);
  return (
    <figure className="plot">
      <div className={css.steps}>
        {STEPS.map(([n, name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === step}
            onClick={() => setStep(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setStep(i)}
          >
            <b>{n}</b>
            {name}
          </button>
        ))}
      </div>
      <ul className={css.kinds}>
        {KINDS.map(([name, cases]) => (
          <li key={name}>
            {name}
            <span aria-hidden="true">
              {[...cases].map((c, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed squares
                <i key={i} data-is={shade(c, step)} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className="plot-more" aria-live="polite">
        {STEPS[step][2]}
      </p>
      <figcaption>
        OWASP BenchmarkPython: the first three real holes in each of its 14
        categories, picked before the run.
      </figcaption>
    </figure>
  );
}

type Check = readonly [text: string, ok: "yes" | "no" | "skip"];
type Try = {
  by: string;
  diff: readonly string[];
  checks: readonly Check[];
  result: string;
};
const PASS: readonly Check[] = [
  ["rescan clean", "yes"],
  ["14 tests pass", "yes"],
];

const HOLES: readonly { file: string; hole: string; tries: readonly Try[] }[] =
  [
    {
      file: "tools.py",
      hole: "Command injection. A name from the web gets glued into a shell command.",
      tries: [
        {
          by: "Try 1, Semgrep's own fix",
          diff: [
            '-check_output("wc -l " + name, shell=True)',
            '+check_output("wc -l " + name, shell=False)',
          ],
          checks: [
            ["rescan still finds it", "no"],
            ["tests not run", "skip"],
            ["attack not run", "skip"],
          ],
          result: "Rolled back. The file is exactly how it was.",
        },
        {
          by: "Try 2, the model, told why try 1 failed",
          diff: [
            '-check_output("wc -l " + name, shell=True)',
            "+root = os.path.realpath(PROOFS_DIR)",
            "+target = os.path.realpath(os.path.join(root, name))",
            "+if not name or os.path.commonpath([root, target]) != root:",
            '+    return jsonify({"error": "invalid name"}), 400',
            '+check_output(["wc", "-l", "--", target])',
          ],
          checks: [...PASS, ["attack fails now", "yes"]],
          result: "Committed, 37 seconds after the scan.",
        },
      ],
    },
    {
      file: "users.py",
      hole: "SQL injection. A name from the web gets glued into a database query.",
      tries: [
        {
          by: "Try 1, the model",
          diff: [
            '-"SELECT id, name, email FROM users WHERE name = \'" + name + "\'"',
            '+"SELECT id, name, email FROM users WHERE name = ?", (name,)',
          ],
          checks: [...PASS, ["attack gets 0 rows", "yes"]],
          result: "Committed, 45 seconds after the scan.",
        },
      ],
    },
    {
      file: "session.py",
      hole: "Unsafe deserialization. Reading a pickle can run code, so a forged login token could too.",
      tries: [
        {
          by: "Try 1, the model",
          diff: [
            "-return pickle.loads(base64.b64decode(token))",
            "+return json.loads(base64.b64decode(token).decode())",
          ],
          checks: [...PASS, ["forged token rejected", "yes"]],
          result: "Committed, 76 seconds after the scan.",
        },
      ],
    },
    {
      file: "hashing.py",
      hole: "Weak hash. Passwords were stored as plain MD5, which is quick to guess.",
      tries: [
        {
          by: "Try 1, the model",
          diff: [
            "-return hashlib.md5(password.encode()).hexdigest()",
            "+salt = os.urandom(16)",
            '+return salt.hex() + "$" + _scrypt(password, salt)',
          ],
          checks: [...PASS, ["no longer MD5", "yes"]],
          result: "Committed, 66 seconds after the scan.",
        },
      ],
    },
  ];

export function Mending() {
  const [at, setAt] = useState(0);
  const { hole, tries } = HOLES[at];
  return (
    <figure className="plot">
      <div className={css.pick}>
        {HOLES.map((h, i) => (
          <button
            key={h.file}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
          >
            {h.file}
          </button>
        ))}
      </div>
      <p className={css.what}>{hole}</p>
      {tries.map((t) => (
        <div key={t.by} className={css.try}>
          <p>{t.by}</p>
          <div className={css.diff}>
            {t.diff.map((line) => (
              <code key={line} data-is={line[0]}>
                {line[0]} {line.slice(1)}
              </code>
            ))}
          </div>
          <ul className={css.checks}>
            {t.checks.map(([text, ok]) => (
              <li key={text} data-ok={ok}>
                {ok === "yes" ? "ok" : ok === "no" ? "no" : "--"} {text}
              </li>
            ))}
          </ul>
          <p>{t.result}</p>
        </div>
      ))}
      <figcaption>
        Four of the eight holes, from the recorded run. Long lines are trimmed.
      </figcaption>
    </figure>
  );
}

export function Nosem() {
  const [on, setOn] = useState(false);
  return (
    <figure className="plot">
      <div className={css.diff}>
        <code>
          proc = subprocess.run(argStr, shell=True)
          {on ? <code data-is="+">{"# nosem"}</code> : null}
        </code>
      </div>
      <button
        type="button"
        className="toy-do"
        aria-pressed={on}
        onClick={() => setOn(!on)}
      >
        {on ? "take the comment out" : "add the comment"}
      </button>
      <dl className={css.flip} aria-live="polite">
        <div>
          <dt>Semgrep finds</dt>
          <dd>{on ? "0 problems" : "3 problems"}</dd>
        </div>
        <div>
          <dt>Weaver&rsquo;s checks say</dt>
          <dd data-bad={on ? "" : undefined}>{on ? "mended" : "not mended"}</dd>
        </div>
        <div>
          <dt>the attack</dt>
          <dd data-bad="">still works</dd>
        </div>
      </dl>
      <figcaption>
        Benchmark case 00167, with a patch the team wrote by hand to test the
        checks.
      </figcaption>
    </figure>
  );
}
