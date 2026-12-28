import { Commits, Entry, Facts, Lines, Versions } from "@/components/notebook";
import { Clip, Out } from "@/components/story-bits";
import { Checks } from "./popper-parts";

// test( and it( in the repo at each commit on the friday
const UNIT = [
  [10.22, 0],
  [11.08, 4],
  [11.57, 12],
  [11.67, 14],
  [11.73, 18],
  [12.09, 30],
  [13.07, 37],
  [13.28, 41],
  [13.3, 43],
  [14.0, 43],
  [14.46, 40],
  [14.74, 42],
  [15.36, 43],
] as const;
const BROWSER = [
  [10.22, 0],
  [12.7, 0],
  [13.07, 6],
  [13.65, 7],
  [14.0, 20],
  [14.46, 17],
  [15.36, 17],
] as const;

const clock = (h: number) => {
  const m = Math.round(h * 60);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
};

export default function Story() {
  return (
    <>
      <p>
        A pull request is someone saying &ldquo;I changed this, and now it
        works&rdquo;. These days that someone is often an AI. Then a second AI
        reads the change and says yep, looks good.
      </p>
      <p>
        Popper doesn&rsquo;t read it. It finds the promise in the description,
        writes tests that try to break that promise, and runs each one twice: on
        the code before the change, and on the code after.
      </p>
      <Facts
        rows={[
          ["tests per run", "4, each run twice"],
          ["test writer", "Kimi, on Fireworks"],
          ["where they run", "a Daytona sandbox, no internet"],
          ["second opinion", "CodeRabbit"],
          ["who merges", "a person, always"],
        ]}
      />
      <Commits slug="popper">
        Merges and a few admin commits are left out. Both of us, all in one
        strip.
      </Commits>

      <Entry when="Fri 24 Jul 10:13" title="31 files on the floor">
        <p>
          Tarun put up the first version at 9:27, all 31 files in one folder. My
          first commit was sorting it so it would actually run.
        </p>
        <p>
          The other thing in that commit was a label. Popper compares its tests
          with a review from CodeRabbit, and we didn&rsquo;t have a real review
          yet, only placeholders we&rsquo;d written. They were marked as
          recordings. So I gave them their own type, <code>fixture</code>, and a
          review can&rsquo;t call itself real without a timestamp. That label
          matters later.
        </p>
      </Entry>

      <Entry when="10:51" title="The fix that fixes nothing">
        <p>
          We wrote four small pull requests to practise on. This is the best
          one. It says it stops a crash when your cart is empty:
        </p>
        <pre>{`function cartTotal(items) {
+ if (items.length === 0) return 0;
  return items.reduce(
    (sum, item) =>
      sum + item.price * item.qty, 0);
}`}</pre>
        <p>
          Looks fine, right? But an empty cart was already zero in the old code.
          The crash is when there&rsquo;s no cart at all, and the new line
          crashes on that too. It just crashes one line earlier.
        </p>
        <p>
          So if you only test the new code with an empty cart, you get a green
          tick and learn nothing. You have to run the old code as well.
        </p>
        <Checks />
        <p>
          Tarun got the first full live run through at 10:51, on this one.
          Popper said block.
        </p>
      </Entry>

      <Entry when="11:04" title="Four means four">
        <p>
          Popper asks the model for four tests. Sometimes a model gives you two,
          or the same one twice with a new name. The first version just ran
          whatever came back.
        </p>
        <p>
          I changed that. Every test needs a reason why it might break the
          claim, it has to load the real code, and copies are thrown out. If
          it&rsquo;s short, Popper asks for only the missing ones, up to three
          times. Still short? It stops, because two tests dressed up as four is
          a lie with extra steps.
        </p>
      </Entry>

      <Entry when="11:34" title="Nothing broke, so what">
        <p>
          Then there was a nastier hole. If every test came back with two ticks,
          nothing had broken, so Popper could call that all clear. That&rsquo;s
          the exact mistake it&rsquo;s meant to catch. Tarun started closing it
          at 11:25, and I finished the rest at 11:34.
        </p>
        <p>
          The rule is lopsided on purpose. One test that still fails is enough
          to say no. To say yes, every test has to run cleanly and at least one
          has to go from failing to passing. Anything less counts as no
          evidence, and no evidence means block.
        </p>
        <p>
          It would be a bit rich if a tool about testing had no tests. At 10:13
          it had no tests.
        </p>
        <Lines
          x=" "
          y="Tests in Popper's own code"
          from={0}
          xText={clock}
          series={[
            { name: "Unit", points: UNIT },
            { name: "In a real browser", points: BROWSER, tone: "quiet" },
          ]}
        >
          Counted from the repo at each commit that Friday, both of us together.
        </Lines>
      </Entry>

      <Entry when="11:39" title="Strangers can spend our money">
        <p>
          Every live run pays for a model and a sandbox, and the site is open to
          anyone. So clicking a pull request only shows it to you. Running it is
          a separate button, and you get five runs every ten minutes. I also
          added four recorded runs you can play back for free, each stamped as
          recorded.
        </p>
      </Entry>

      <Entry when="14:34" title="Then the reviewer caught it too">
        <p>
          The whole demo leaned on one moment. The tests break the cart fix, the
          reviewer approves it, and you see why running code beats reading it.
          Except the approval was our placeholder.
        </p>
        <p>
          In the afternoon we got CodeRabbit&rsquo;s real review. It said: guard
          null carts as well as empty arrays. It had read the change and found
          the same bug.
        </p>
        <p>
          So Tarun put the real review in and changed the expected answer from
          &ldquo;they disagree&rdquo; to &ldquo;both caught it&rdquo;. Less
          dramatic, and true. The recorded run that opens the site still shows
          the disagreement, with the word placeholder next to the approval.
        </p>
      </Entry>

      <Entry when="15:17" title="Making it look like a verdict">
        <p>
          Tarun built the first proper screen, back when it was called SafeShip.
          Then I redesigned it: big serif type, dark glass, and the evidence
          first. My first go was blue and purple. The one I kept has three loud
          colours, and each has a job: red blocks, yellow is the thing to press
          or be careful of, blue frames the evidence.
        </p>
        <Versions
          ratio="16 / 9"
          alt="Popper"
          shots={[
            {
              file: "popper-grey.webp",
              when: "Tarun's",
              text: "Everything on one page, in typewriter grey. Still called SafeShip.",
            },
            {
              file: "popper-blue.webp",
              when: "Blue",
              text: "My first redesign. New name, new type, a lot of purple.",
            },
            {
              file: "popper-yellow.webp",
              when: "Yellow",
              text: "The palette I kept.",
            },
            {
              file: "popper-october.webp",
              when: "October",
              text: "Tarun tightened the top so you land on a finished run.",
            },
          ]}
        />
        <Clip
          file="popper-run.mp4"
          w={960}
          h={600}
          alt="Popper going through its six steps on a pull request, ending with the claim broken and one critical finding"
        >
          The upload fix that says it retries and never does. This is a recorded
          run, so nothing is being called.
        </Clip>
      </Entry>

      <Entry title="What it can't do">
        <p>
          It only tests what you promised. One of the four merges settings
          correctly, exactly as claimed, and also lets a sneaky key called{" "}
          <code>__proto__</code> slip extra values into the result. The claim
          never mentions that, so tests aimed at the claim pass. You need a
          reader for that one, which is why the second opinion stays.
        </p>
        <p>
          Only the cart fix has a real review. The rest still have placeholders,
          and Popper won&rsquo;t count those, so a live run blocks even the good
          fix. It also only imports public pull requests, and only looks at one
          JavaScript file in each. A live run takes about 13 seconds, going by
          the readme.
        </p>
        <p>
          And it never merges anything. The code has a field for whether a human
          is needed, and the only value it accepts is <code>true</code>.
        </p>
      </Entry>
      <p className="thanks">
        Built with{" "}
        <Out to="https://github.com/TarunYadgirkar">Tarun Yadgirkar</Out>. Tarun
        wrote the first version of the pipeline and the sandbox runs, got it
        live, and made the October update. I did the test rules, the run limits,
        the recorded runs and the final interface. Kimi writes the tests, and
        Braintrust keeps the log.
      </p>
    </>
  );
}
