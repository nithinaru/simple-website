import { Commits, Entry, Facts, Lines, Versions } from "@/components/notebook";
import { Clip, Out, Pic } from "@/components/story-bits";
import { Reply } from "./prelude-parts";

// how much the orb grows at each mic level, from the app's own formula
const knee = (x: number) => {
  const u = Math.min(1, Math.max(0, (x - 0.09) / 0.21));
  return u * u * (3 - 2 * u);
};
const LEVELS = [
  0.05, 0.09, 0.12, 0.15, 0.18, 0.21, 0.24, 0.27, 0.3, 0.35, 0.385, 0.45, 0.5,
  0.6, 0.7, 0.8, 0.9, 1,
];
const round = (n: number) => Number(n.toFixed(2));
const BEFORE = LEVELS.map((v) => [v * 100, round(v * 7)] as const);
const AFTER = LEVELS.map(
  (v) => [v * 100, round(Math.min(1, v * (1 + 1.6 * knee(v))) * 15.4)] as const,
);

export default function Story() {
  return (
    <>
      <p>
        Before a doctor walks in, somebody has to ask you why you&rsquo;re here,
        what you take and what you&rsquo;re allergic to. Then somebody has to
        type it up.
      </p>
      <p>
        Prelude is a voice that asks first. You talk to it for about three
        minutes, and what you said becomes proper chart records and a draft
        note, waiting for the doctor to check. It doesn&rsquo;t diagnose
        anything, and every patient on this page is made up.
      </p>
      <Facts
        rows={[
          ["listens with", "Deepgram, medical model"],
          ["remembers with", "Moss, search by meaning"],
          ["chart", "FHIR records in Medplum"],
          ["asks about cost", "Stedi's test mode"],
          ["who signs it", "a person"],
        ]}
      />
      <Commits slug="prelude">
        Merges and admin commits are left out. Both of us, all in one strip.
      </Commits>

      <Entry when="Sat 1 Aug 10:14" title="Two people, four lanes">
        <p>
          Tarun put up a starting version that already ran from one end to the
          other, on demo data, with most of the live services never tried. So we
          split it into four lanes. Tarun took the voice and the records. I took
          the memory, the insurance check and every screen.
        </p>
      </Entry>

      <Entry when="10:50" title="It had a memory and couldn't read it">
        <p>
          When you say &ldquo;I&rsquo;ve got this rash again&rdquo;, the agent
          should know about the last one. So your history goes into Moss, which
          searches by meaning. Ask it about a rash and it can find a visit that
          only says dermatitis.
        </p>
        <p>
          It wasn&rsquo;t working, and you couldn&rsquo;t tell. Our code
          expected a plain list of results. Moss sends back a box with the list
          inside it. So every search crashed, quietly fell back to matching
          keywords, and carried on like nothing happened.
        </p>
        <p>
          I fixed the shape, and one more thing. Building the index used to hold
          up the start of the call. Now it builds in the background, and a
          search waits for it for 2.5 seconds at most. On a phone call, a long
          silence is a bug too.
        </p>
      </Entry>

      <Entry when="same time" title="Where your words end up">
        <p>
          This was Tarun&rsquo;s side. Hospitals already have a shared format
          for records, called FHIR, so Prelude writes that and not its own
          thing. A visit opens when the call starts and closes when it ends. The
          transcript is saved whole. The draft note is its own record, marked{" "}
          <code>preliminary</code>, and it only turns <code>final</code> when a
          person approves it.
        </p>
        <p>
          Then there are the vague bits. The note writer is told not to make up
          facts, and it has two extra boxes to fill in: what&rsquo;s missing,
          and what the doctor should ask. &ldquo;Not sure exactly when&rdquo;
          doesn&rsquo;t turn into a date. It turns into a question.
        </p>
      </Entry>

      <Entry when="11:04" title="Which number is yours?">
        <p>
          Halfway through you can ask what the visit will cost. The insurer
          answers in codes, and the same code can show up twice with two
          different prices. Our first version took whichever came first.
        </p>
        <Reply />
        <p>
          With this one, it would&rsquo;ve told you $1,000 left on your
          deductible when it&rsquo;s $400. So I rewrote the reader from the
          docs. It prefers your own network, then you over your family, then
          what&rsquo;s left over the yearly total.
        </p>
        <p>
          I also swapped out our test members, because three of them were
          guesses. What I can&rsquo;t show you is the live check. The notes from
          that day say we never got the key for it, so the prices in the demo
          come from simulated replies, read by the same code.
        </p>
      </Entry>

      <Entry when="13:16" title="Every screen in eleven minutes">
        <p>
          The morning screens were teal and rounded, like every health app. I
          wrote down every page, button and state, took all the colours and
          fonts out of that list and designed the new look in Claude Design.
        </p>
        <p>
          Meanwhile I&rsquo;d already moved the old screens onto shared colours
          and parts without changing how they looked. So when the design was
          ready, I had a group of coding agents build the pages side by side.
          Eight commits, 13:16 to 13:27, and every screen was new.
        </p>
        <Versions
          ratio="1100 / 700"
          alt="Prelude's check-in form"
          shots={[
            {
              file: "prelude-form-before.webp",
              when: "12:58",
              text: "The form we started with.",
            },
            {
              file: "prelude-form-after.webp",
              when: "13:49",
              text: "Square, inky and quieter. The slider picks how long you want to talk for.",
            },
          ]}
        />
      </Entry>

      <Entry when="13:47" title="The orb was wrong">
        <p>
          Not everything survived the eleven minutes. The orb I&rsquo;d
          designed, a soft blob that moves like it&rsquo;s breathing, had come
          out as a grey circle with bars in it. So that got rebuilt.
        </p>
        <Versions
          ratio="1400 / 720"
          alt="Prelude's front page"
          shots={[
            {
              file: "prelude-bars.webp",
              when: "13:27",
              text: "What the agents built. It's a circle, technically.",
            },
            {
              file: "prelude-orb.webp",
              when: "13:47",
              text: "The one I'd drawn, with colour moving around inside it.",
            },
            {
              file: "prelude-october.webp",
              when: "October",
              text: "Tarun's calmer version. The orb moved to the call, and the page shows you a check-in instead.",
            },
          ]}
        />
        <p>
          On the call it has to follow your voice, and it did, a bit. My note
          after trying it: &ldquo;I can&rsquo;t really tell right now.&rdquo; So
          loud got louder. Below a certain level nothing changes, so it still
          rests the same way. Above it, your voice gets pushed towards full
          size.
        </p>
        <Lines
          x="mic level, %"
          y="how much the orb grows, %"
          from={0}
          marks={[{ at: 30, text: "boost fully on" }]}
          series={[
            { name: "14:11", points: AFTER },
            { name: "14:06", points: BEFORE, tone: "quiet" },
          ]}
        >
          Drawn from the formula in the code. By the dashed line the boost is
          fully on, and the orb grows more than five times as much as it did.
        </Lines>
      </Entry>

      <Entry when="14:47" title="Knowing when to shut up">
        <p>
          Talking to a computer has one very annoying problem: it hears a chair
          creak and stops mid-sentence. Tarun added a gate, so quiet sounds are
          sent as silence. While Prelude is talking, you have to be about three
          times louder to cut in.
        </p>
        <p>
          Tarun also let it hang up. It sums up what it heard, says bye, and
          ends the call itself. There&rsquo;s even a 15 second version, with
          exactly one question.
        </p>
      </Entry>

      <Entry when="Sun 11 Oct" title="The other side of the desk">
        <p>
          The doctor gets a queue. Anything that sounded urgent is flagged, and
          each row opens the draft next to the transcript it came from.
        </p>
        <Pic
          file="prelude-queue.webp"
          w={1240}
          h={670}
          alt="The clinician's queue with three made-up patients, one flagged as urgent"
        >
          Three made-up patients, in Tarun&rsquo;s October colours.
        </Pic>
        <p>
          That update also added a card you can take away, with what to do next
          and roughly what each option costs. The whole card lives inside its
          own link, so nothing gets stored on our side.
        </p>
        <Clip
          file="prelude-run.mp4"
          w={960}
          h={600}
          alt="A demo check-in: the form, consent, a scripted transcript, the finished card and the clinician's queue"
        >
          One check-in, start to finish. The voice is off here, so it&rsquo;s
          using a script.
        </Clip>
      </Entry>

      <Entry title="What it isn't">
        <p>
          It&rsquo;s a demo, and it&rsquo;s only for made-up people. The health
          record import is simulated. Anything you save stays in your browser as
          plain text. If you describe an emergency, the agent&rsquo;s
          instructions are to stop and send you to 911, but that&rsquo;s an
          instruction to a model and not a hard rule. There&rsquo;s a list of
          emergency words in the code that nothing uses yet.
        </p>
        <p>
          There&rsquo;s also no measurement in the repo of how often the notes
          are right. So I can show you that it writes one. I can&rsquo;t tell
          you how good it is.
        </p>
      </Entry>
      <p className="thanks">
        Built with{" "}
        <Out to="https://github.com/TarunYadgirkar">Tarun Yadgirkar</Out>, who
        did the voice, the records and everything since August. I did the
        history search, the insurance reader and the August interface. Parts of
        it grew out of two earlier projects, CarePath and Klarity. Priya, at the
        top, is one of the demo patients. Her words and her note were both
        written for the demo.
      </p>
    </>
  );
}
