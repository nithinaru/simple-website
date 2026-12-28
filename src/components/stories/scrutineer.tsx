import { Commits, Entry, Facts, Lines, Versions } from "@/components/notebook";
import { Pic, Pranav } from "@/components/story-bits";
import { Luck, Seasons, Tasks } from "./scrutineer-parts";

export default function Story() {
  return (
    <>
      <p>
        When an AI agent gets something wrong, the usual move is to blame the
        model. But there&rsquo;s a lot around the model: what it reads first,
        how many tries it gets, how it checks its own work. Any of those could
        be the weak bit.
      </p>
      <p>
        Scrutineer is an agent that builds web pages, and then works out which
        part of itself to fix. It rewrites that one part, tests it, and goes
        round again as the new version. The model itself never changes.
      </p>
      <Facts
        rows={[
          ["parts it can blame", "5, out of 10"],
          ["page marked by", "axe-core, in real Chromium"],
          ["page writer", "Claude Haiku 4.5"],
          ["part rewriter", "Claude Code"],
        ]}
      />
      <Commits slug="scrutineer">
        The second repo, where most of it came together. There were 11 commits
        before this one starts.
      </Commits>

      <Entry when="Mon 7 Sep" title="A loop that goes nowhere">
        <p>
          The first version already had the whole idea. Build ten pages. Open
          each one in a real browser and run axe-core on it, which is a tool
          that finds accessibility problems. Then blame a part, rewrite it, keep
          it if it helped.
        </p>
        <p>
          We ran it ten times. It kept one change. One page out of ten was clean
          at the start, and one page out of ten was clean at the end. So it
          worked, technically.
        </p>
      </Entry>

      <Entry when="Thu 10 Sep" title="Nobody could tell what it was doing">
        <p>
          My side was everything you look at. The agent is drawn as a race car,
          because a scrutineer is the person who checks a car is legal, and
          every part of the AI became a part of the car. My rule was that you
          should get what&rsquo;s happening without a manual.
        </p>
        <Versions
          ratio="1440 / 860"
          alt="Scrutineer"
          shots={[
            {
              file: "scrutineer-v1.webp",
              when: "Mon",
              text: "The first screen. A small track and a lot of labels.",
            },
            {
              file: "scrutineer-v2.webp",
              when: "Thu 12:57",
              text: "Parts on the left, score on the right, the track gets the middle.",
            },
            {
              file: "scrutineer-dev1.webp",
              when: "17:45",
              text: "A second view for engineers, showing where the blame goes.",
            },
            {
              file: "scrutineer-dev.webp",
              when: "18:27",
              text: "The same view after I cut it down and gave it proper type.",
            },
            {
              file: "scrutineer-cockpit.webp",
              when: "cockpit",
              text: "One of the race cameras.",
            },
          ]}
        >
          All five are showing that first real run.
        </Versions>
      </Entry>

      <Entry when="Sat 12 Sep 11:39" title="Paying for luck">
        <p>
          This is the important bit. To find the weak part, you take the page
          that failed and build it again with one part swapped. If it passes
          now, that part was the problem. Right?
        </p>
        <p>
          Not really. Ask a language model the same thing twice and you get two
          different answers. Sometimes the second one passes for no reason. So
          every swap now runs next to a copy where nothing changed, with the
          same random seeds. A part only gets credit for beating the copy.
        </p>
        <Luck />
        <p>
          Then it adds up the credit for each part and redraws the sample 2,000
          times to get a range. If there are fewer than five failures, or the
          range touches zero, it leaves itself alone. Knowing when to do nothing
          turned out to be a feature.
        </p>
      </Entry>

      <Entry title="The check nothing could pass">
        <p>
          A new part has to pass ten checks. It can&rsquo;t break a page that
          used to work, it can&rsquo;t touch its own tests, and it has to do
          better on pages it has never seen. One check was a spending limit of
          $3 a run.
        </p>
        <p>
          That number was left over from a cheaper provider. Every real run cost
          between $3.28 and $4.08. So we had a self-improving agent that
          wasn&rsquo;t allowed to improve, including the three times when the
          change clearly helped.
        </p>
        <Seasons />
        <p>
          It gets worse. The loop took every no as proof that the part
          couldn&rsquo;t be fixed, so it gave up on its two best ones. Now a no
          about money doesn&rsquo;t count against a part. It&rsquo;s eight tries
          in total, so I&rsquo;d call that a good sign and not proof.
        </p>
      </Entry>

      <Entry title="Three runs that worked">
        <p>
          The score is a made-up lap time: half is whether the page passed, a
          quarter is cost, a quarter is speed. Lower is better.
        </p>
        <Lines
          x=" "
          y="score on pages it hadn't seen, seconds"
          dots
          xText={(n) =>
            n === 4 ? "saved" : Number.isInteger(n) ? `run ${n}` : ""
          }
          series={[
            {
              name: "score",
              points: [
                [1, 85.13],
                [2, 74.32],
                [3, 74.32],
                [4, 70.47],
              ],
            },
          ]}
        >
          85.13 to about 70.47. The last dot is the score saved with the final
          version, not a fourth run. The axis doesn&rsquo;t start at zero.
        </Lines>
        <p>
          In run 1 it blamed its reading. It had been picking two reference
          notes by keyword, so it rewrote itself to pick five by meaning. In run
          2 there wasn&rsquo;t enough evidence, so it did nothing. In run 3 it
          blamed its checking, and taught itself to open the page in a browser
          and test it before handing it in. Which is what you&rsquo;d tell an
          intern.
        </p>
      </Entry>

      <Entry
        when="Sat 12 Sep 14:05"
        title="Meanwhile, my track had a knot in it"
      >
        <p>
          Every run gets its own circuit, drawn as a smooth curve through random
          points. Some of them folded over themselves, and none of them quite
          closed. At the start line the car&rsquo;s heading could jump by 170
          degrees.
        </p>
        <Pic
          file="scrutineer-knot.webp"
          w={1400}
          h={836}
          alt="A pixel race car heading into a corner where the red and white kerbs cross over each other"
        >
          The kerbs aren&rsquo;t meant to do that. The run on this screen is the
          scripted demo, so ignore its scores.
        </Pic>
        <p>
          So now the road is cut into equal steps that have to meet, and any
          layout that still folds gets thrown out and drawn again, up to 14
          times. I made the sound from scratch too. There are no recordings: the
          engine note is worked out from the car&rsquo;s speed and gear. My
          first review of it was &ldquo;all i hear is a buzz&rdquo;.
        </p>
      </Entry>

      <Entry title="Then we tested it somewhere else">
        <p>
          We gave the improved agent 76 coding tasks from a public benchmark it
          wasn&rsquo;t built for. It did worse. 25 before, 20 after.
        </p>
        <Tasks />
        <p>
          With 76 tasks, you&rsquo;d need a gap of about 13.5 points to be sure,
          and this was 6.6. So it could be bad luck (p = 0.27). It could also be
          that the loop had been peeking: ask the hidden pages &ldquo;is this
          better?&rdquo; often enough and you slowly learn them. There&rsquo;s
          now a rule that a change has to beat the best score by a clear margin,
          and you only get 12 looks.
        </p>
        <p>
          We haven&rsquo;t re-run the outside test since. And two kept changes
          is not a machine that gets better forever. It&rsquo;s a machine that
          can find its own weakest part, fix it, and tell you when it
          didn&rsquo;t work.
        </p>
      </Entry>
      <p className="thanks">
        Built with <Pranav />, who did the loop, the blame maths and the checks.
        I did the interface, the race and the sound. The season in the online
        demo is scripted to show how the loop works: the pages in it are real
        and really tested, but no model wrote them. Nothing on this page comes
        from it, apart from the one picture that says so. The robot up top has
        the five parts that can be blamed.
      </p>
    </>
  );
}
