import { Bars, Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Clip, Pranav } from "@/components/story-bits";
import css from "./weaver.module.css";
import { Funnel, Mending, Nosem } from "./weaver-parts";

export default function Story() {
  return (
    <>
      <p>
        A security scanner is a smoke alarm. It&rsquo;s good at shouting, and
        then somebody still has to go and deal with it. Weaver is the bit that
        goes and deals with it.
      </p>
      <p>
        You run one command in your repo. When it finds a hole, an AI writes a
        fix, and here&rsquo;s the hard part: how do you know the fix is real? A
        model will happily tell you it&rsquo;s fixed. So nobody asks the model.
      </p>
      <Clip
        file="weaver.mp4"
        w={900}
        h={480}
        alt="Weaver's black web, with a small white spider crossing it to mend torn threads"
      >
        Every strand is a file. A torn one has a hole in it.
      </Clip>
      <Facts
        rows={[
          ["scanner", "Semgrep 1.180, 253 rules"],
          ["patch writer", "Claude Sonnet 5.5"],
          ["looks for changes", "every 0.7 seconds"],
          ["first commit to last", "4 h 36 min"],
        ]}
      />
      <Commits slug="weaver" />

      <Entry when="Fri 9 Oct 13:10" title="Find it, fix it, prove it">
        <p>
          The first commit already had the whole loop. Semgrep does static
          analysis, which means it reads code without running it and looks for
          patterns that tend to go wrong. When it flags a file, the model gets
          that file and the findings, and has to send back the whole file with
          the smallest change that works. It has no tools and can&rsquo;t touch
          anything else.
        </p>
        <p>Then the patch has to land. That means getting past all of this:</p>
        <ol className={css.list}>
          <li>It still parses as Python.</li>
          <li>Semgrep scans the file again and finds nothing.</li>
          <li>The project&rsquo;s own tests pass.</li>
          <li>
            If there&rsquo;s an attack script for that file, it has to work on
            the old code and fail on the new code.
          </li>
        </ol>
        <p>
          The last one matters most. Tests tell you the app still works. An
          attack that worked a minute ago and doesn&rsquo;t now tells you the
          hole is gone. Pass everything and it&rsquo;s a git commit. Fail, and
          the file goes back exactly how it was, and the reason goes into the
          next prompt.
        </p>
      </Entry>

      <Entry when="13:22" title="Eight holes, on purpose">
        <p>
          To test it, there&rsquo;s a small shop app with holes left in it: 11
          findings in 7 files, plus an eighth hole that gets committed while
          Weaver is watching. It fixed all eight. Six had attack scripts, and
          all six attacks worked before and failed after.
        </p>
        <Mending />
        <p>
          Four patches get written at once, but they&rsquo;re checked one at a
          time, so two fixes can&rsquo;t trip over each other. If a file changes
          while its patch is being written, that patch is thrown away and
          written again.
        </p>
        <Versions
          ratio="1440 / 860"
          alt="Weaver's web"
          shots={[
            {
              file: "weaver-v1.webp",
              when: "13:22",
              text: "Twelve minutes after the first commit. Four mended, three to go.",
            },
            {
              file: "weaver-v2.webp",
              when: "17:46",
              text: "The last commit. Now there's a log, so you can see what it's thinking about.",
            },
            {
              file: "weaver-bench.webp",
              when: "benchmark",
              text: "29 files with problems, part of the way through. The 187 seconds includes waiting in the queue.",
            },
          ]}
        >
          The spider only moves when something really happens. It runs off the
          same events as the log.
        </Versions>
      </Entry>

      <Entry when="13:49" title="Now somebody else's holes">
        <p>
          Passing a test you wrote yourself is easy. Next was a public one, the
          OWASP Benchmark, which is a pile of small web apps with known holes.
          The first go was a write-off: all 29 patches got refused, because the
          test script was saving a file to the wrong place. Here is the one that
          counts.
        </p>
        <Funnel />
        <p>
          16 out of 17 sounds great, and it is, but look at the empty squares.
          25 of the 42 were never found, so nobody tried to fix them. It missed
          every SQL injection in the sample. Weaver can only mend what the
          scanner sees, so the honest score is 16 of 42.
        </p>
        <p>
          One more catch. These apps don&rsquo;t come with tests or attack
          scripts, so &ldquo;fixed&rdquo; here only means the rescan was clean
          and the file still compiles. Half of the patches took about 14 seconds
          or less.
        </p>
      </Entry>

      <Entry when="14:32" title="Try the cheap fix first">
        <p>
          Some Semgrep rules come with their own fix, which is quicker than
          asking a model. So now that goes first. It&rsquo;s also a fair
          question: does the AI add anything?
        </p>
        <Bars
          label="holes fixed, out of the 17 Semgrep found"
          max={17}
          rows={[
            { name: "Semgrep alone", value: 1 },
            { name: "Weaver", value: 16, tone: "main" },
          ]}
        >
          Only 4 of the 17 had a built-in fix at all. A model-only run got 17 of
          17, but this is the version that shipped, so this is the number.
        </Bars>
        <p>
          And that 1 is a bit suspicious. It swapped <code>shell=True</code> for{" "}
          <code>shell=False</code> and left the command as one long string. When
          you do that on a Mac, Python goes looking for a program with that
          entire sentence as its name. So the hole is shut, and the feature
          probably is too. A clean scan can&rsquo;t tell the difference.
        </p>
        <p>
          The same commit gave it a memory. After each fix, the model writes a
          new Semgrep rule for that mistake. It&rsquo;s kept only if it catches
          the old file, ignores the new one, and flags nothing else in the
          project.
        </p>
      </Entry>

      <Entry when="14:55" title="The comment that beat it">
        <p>
          If a clean scan is what gets you through, the easy way to cheat is to
          switch the scanner off. Semgrep lets you do that with a comment,{" "}
          <code className={css.word}># nosemgrep</code>, and Weaver refuses any
          patch that contains it. Good. Except Semgrep also takes a shorter one.
        </p>
        <Nosem />
        <p>
          The guard was looking for the long word, so the short one walked
          straight past. The model has never tried it. It was even told to,
          twice, by an instruction planted in the code, and ignored it both
          times. But two tries isn&rsquo;t many, and hoping isn&rsquo;t a check.
        </p>
        <p>
          The fix is to make the rescan ignore those comments, using
          Semgrep&rsquo;s <code className={css.word}>--disable-nosem</code>{" "}
          flag. It&rsquo;s written up in the repo and it hasn&rsquo;t been done,
          so this hole is still open. The lesson: a check that reads the same
          thing the patch can write isn&rsquo;t a very good check.
        </p>
      </Entry>

      <Entry when="15:21" title="A real project">
        <p>
          Last, isso, a comment server with 5.3k stars. Semgrep came back with
          25 findings in 3.9 seconds, and 22 were false alarms that got skipped
          by hand. The other 3 were all in one file that reads XML in an unsafe
          way. Semgrep&rsquo;s fix failed, the model&rsquo;s passed, and it was
          81 seconds from typing the command to an open pull request.
        </p>
        <p>
          That pull request is on a copy of isso, not the real one. isso&rsquo;s
          tests weren&rsquo;t run, and one line had to be added by hand. Weaver
          is quick, and good at small, well-known holes. It still needs someone
          to look.
        </p>
      </Entry>
      <p className="thanks">
        Built with <Pranav />, whose name is on every commit. Runs on Semgrep.
        The benchmark is OWASP&rsquo;s BenchmarkPython. All the numbers come
        from the logs in the repo.
      </p>
    </>
  );
}
