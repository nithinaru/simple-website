import { Bars, Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Clip, Out, Pic, Pranav, Thanks } from "@/components/story-bits";
import s from "./bara.module.css";
import { Chip, Grid } from "./bara-parts";

export default function Story() {
  return (
    <>
      <p>
        &ldquo;A wireless split keyboard with a little screen.&rdquo; Type that
        and Bara designs one: real parts, a circuit board, a case and the code
        that runs on it. Then you tell it what to change, out loud if you want.
      </p>
      <p>
        A nice 3D picture of a gadget is easy now. The gadget is the hard bit.
        Every part has to exist, every wire has to reach, and nothing can touch
        anything it shouldn&rsquo;t.
      </p>
      <Clip
        file="bara-build.mp4"
        w={760}
        h={470}
        alt="Bara putting a split keyboard together piece by piece on screen"
      >
        A build, start to finish, sped up.
      </Clip>
      <Facts
        rows={[
          ["you give it", "one sentence, typed or spoken"],
          ["you get", "parts, KiCad board, case, firmware"],
          ["draws the wires", "Freerouting 2.5"],
          ["picks the parts", "Claude Sonnet, from a shortlist"],
        ]}
      />
      <p>
        <Pranav /> built the engine that does the designing. I built the part
        you look at and talk to, and how the boards look and load.
      </p>
      <Commits slug="bara" />

      <Entry when="Fri 23 Oct, 19:48" title="How a sentence becomes a board">
        <p>
          It goes through eight stages. Each one gets a time limit, and you can
          guess which one is the diva.
        </p>
        <Bars
          label="Time each stage is allowed, seconds"
          unit=" s"
          rows={[
            {
              name: "understand",
              value: 90,
              more: "Turns your sentence into blocks: buttons, radio, battery, screen. If it's too vague, it asks.",
            },
            {
              name: "look around",
              value: 15,
              more: "Has someone already designed this and shared it?",
            },
            {
              name: "pick parts",
              value: 120,
              more: "Finds real parts that fit together.",
            },
            {
              name: "place",
              value: 10,
              more: "Packs them inside the outline, 1.2 mm apart.",
            },
            {
              name: "case",
              value: 60,
              more: "Wraps a two-piece shell with 1.2 mm walls around everything.",
            },
            {
              name: "board",
              value: 240,
              tone: "main",
              more: "Draws every copper wire, then has KiCad check it. Up to 100 passes.",
            },
            {
              name: "firmware",
              value: 30,
              more: "Writes the code: ZMK or QMK for keyboards, ESPHome or Arduino for the rest.",
            },
            {
              name: "final look",
              value: 45,
              more: "Renders it and asks a vision model: does this look like the thing?",
            },
          ]}
        >
          Set from how long live builds really took on Saturday: nine out of ten
          finished each stage inside its limit.
        </Bars>
        <p>
          The clever part is what the AI isn&rsquo;t allowed to do. It never
          gets to make up a part. Code throws out everything with the wrong
          voltage, too few pins or a plug that doesn&rsquo;t mate, and hands
          over up to eight survivors, labelled C1 to C8. The model picks one of
          those, or says NONE. That&rsquo;s all it can say.
        </p>
      </Entry>

      <Entry when="Fri 20:09" title="Nobody likes a spinner">
        <p>
          Routing a board can take a minute, which is a long time to look at
          nothing. So I made the board show up at 0.7 seconds and let you watch
          the wires go in. A 34-key split keyboard took about 60 seconds, with
          no errors and nothing left unconnected.
        </p>
        <p>
          The 3D export was slow for a silly reason. We&rsquo;d told the Mac to
          treat it as background work, and it took that seriously: 96 seconds.
          Without that, 19. One keyboard board also went from 29 MB down to 2.5.
        </p>
        <Versions
          ratio="920 / 565"
          alt="A keyboard built by Bara"
          shots={[
            {
              file: "bara-keys-before.webp",
              when: "before",
              text: "Keycaps, allegedly.",
            },
            {
              file: "bara-keys-after.webp",
              when: "Friday 20:30",
              text: "Real keycap shapes, a real green board, and a mat marked in millimetres.",
            },
          ]}
        />
      </Entry>

      <Entry when="Fri 21:23" title="Bara gets a face">
        <p>
          Bara is an ink blob with two eyes. No mouth, no body. I was very sure
          about the no body. You read its mood from how it moves, and it wanders
          over to whatever it&rsquo;s working on.
        </p>
        <Clip
          file="bara-face.mp4"
          w={560}
          h={330}
          alt="Bara, a black rounded blob with two white eyes, blinking"
        />
        <p>
          The first version was all over the place, which I called an eyesore.
          Now it makes nine stops in about 25 seconds. On Saturday it learnt to
          talk. Hold space, say what you want, and it starts answering in 0.8 to
          2.4 seconds. It used to hear &ldquo;Corne&rdquo;, a keyboard, as
          &ldquo;corn&rdquo;.
        </p>
      </Entry>

      <Entry when="Sat 24 Oct, 06:17" title="Where the wires go wrong">
        <p>
          Routing is a maze where every path you draw becomes a wall for the
          next one. When a few wires won&rsquo;t fit, Bara changes what the
          router cares about and tries again, up to four ways. If that fails, it
          gives the board four layers of copper instead of two.
        </p>
        <p>
          But most of the bad boards weren&rsquo;t bad routing. They were small,
          stupid things further up:
        </p>
        <ul className={s.list}>
          <li>
            Parts on the back were turned half way round. KiCad stores flipped
            parts mirrored, and we&rsquo;d dropped a 180. That was 8 errors on
            the mouse.
          </li>
          <li>
            The no-copper strip round the edge got drawn across the middle: 109
            errors, 0% of wires done.
          </li>
          <li>
            Four tiny holes under a motor chip belonged to no wire, so each one
            counted as a short. Fixing that took a board from 8 errors to none,
            and from 55 seconds to 4.
          </li>
        </ul>
      </Entry>

      <Entry when="Sat morning" title="The loop that fixed the engine">
        <p>
          Those bugs were found by a loop Pranav set up and ran. A coding agent
          builds a set of devices, finds the worst failure, makes one fix, and
          goes again. The rule is that a fix can&rsquo;t mention a device by
          name, so it has to help everything.
        </p>
        <p>
          It doesn&rsquo;t train a model. Nothing in there gets smarter. The
          code gets better, one commit at a time, and sometimes it gets worse
          first.
        </p>
        <Grid />
        <p>
          The controller ends on three passes in a row. The mouse never passed
          once.
        </p>
      </Entry>

      <Entry when="Sat 22:08" title="I took my own panels out">
        <p>
          We started with a dashboard: three columns, everything on show, all
          the time. I gave it a proper design on Friday night, and it was a
          nicer dashboard with the same problem. There was far too much text. So
          on Saturday night the panels went, the canvas took over the screen,
          and one box did all the asking. It got undo too.
        </p>
        <Versions
          ratio="1400 / 875"
          alt="Bara's workspace"
          shots={[
            {
              file: "bara-ui-first.webp",
              when: "Fri 17:53",
              text: "First commit. The camera starts inside the keyboard. Made-up data.",
            },
            {
              file: "bara-ui-viewport.webp",
              when: "Fri 18:40",
              text: "You can see the whole thing now. Made-up data.",
            },
            {
              file: "bara-ui-figma.webp",
              when: "Fri 21:33",
              text: "My first redesign, out of Figma. Made-up data.",
            },
            {
              file: "bara-ui-canvas.webp",
              when: "Sat 22:08",
              text: "Panels gone. Made-up data.",
            },
            {
              file: "bara-ui-real.webp",
              when: "Sun 01:28",
              text: "A real build. Tap a keycap and Bara tells you why it picked it.",
            },
          ]}
        >
          The first four run on canned test data, so look at the layout and
          ignore the parts and timings.
        </Versions>
      </Entry>

      <Entry when="Sun 25 Oct" title="So, does it work?">
        <p>Sometimes. Here&rsquo;s a good one:</p>
        <Pic
          file="bara-board-panel.webp"
          w={1400}
          h={875}
          alt="A split keyboard in Bara with its board panel open: 0 errors, 0 unconnected, 100 percent routed"
        >
          One half of this keyboard: 38 connections, 377 bits of track, about
          two metres of copper, routed in 12 seconds. No errors, two warnings.
        </Pic>
        <p>
          And here&rsquo;s the honest one. These are 20 older builds we&rsquo;d
          taken out of the library, so they lean towards the ones that went
          wrong.
        </p>
        <Bars
          label="20 archived builds, Saturday afternoon"
          max={20}
          rows={[
            { name: "picked parts", value: 20 },
            { name: "board checked", value: 19 },
            { name: "no rule errors", value: 19 },
            { name: "fully connected", value: 13 },
            { name: "finished", value: 1, tone: "main" },
          ]}
        >
          Counted from the saved build logs. A sample of removed builds, not a
          success rate.
        </Bars>
        <p>
          So clean copper isn&rsquo;t a finished gadget. Most of them fell over
          later: parts floating in the case, a shape too small for what was
          inside, or a missing 3D model. The one that made it was a calculator.
        </p>
        <p>
          Then three finished boards went through KiCad&rsquo;s full set of
          checks, spacing and wiring diagram both. One passed, a handheld. A
          macropad had two mistakes in its diagram. The third had nine, and
          eight of those are this:
        </p>
        <Chip />
        <p>
          The gaps are short by 0.025 mm, about a third of a hair. The bigger
          joke is that the chip isn&rsquo;t wired to anything.
        </p>
        <p>
          What we haven&rsquo;t shown is one of these coming back from a factory
          and turning on. In the simulator, 135 of the library&rsquo;s 181
          builds start up and run their code. The other 46 have no controller
          chip, which is a fair excuse.
        </p>
        <p>
          <Out to="https://www.youtube.com/watch?v=Tw2DHo8dgQ8">
            Watch the demo
          </Out>
          , or open it yourself. The engine lives on a Mac, so if it&rsquo;s
          asleep you get recorded builds.
        </p>
      </Entry>
      <Thanks>
        Pranav made 126 of the 173 commits and I made 47. Boards are drawn with
        KiCad and routed with Freerouting. The keypad at the top is a drawing,
        not one of its boards.
      </Thanks>
    </>
  );
}
