import { Entry, Facts, Versions } from "@/components/notebook";
import { Out, Pic, Pranav } from "@/components/story-bits";
import { Filling, Log, Word } from "./healthflow-parts";

export default function Story() {
  return (
    <>
      <p>
        &ldquo;68 year old male, suspected stroke, left-side paralysis&hellip;
        Patient is on Warfarin for atrial fibrillation.&rdquo; A paramedic says
        that out loud, and HealthFlow turns it into a hospital record.
      </p>
      <p>
        Writing it down is the easy bit. The hard bit is one word near the end.
        The plan that comes back has a drug called tPA in it, and our rules say
        tPA and Warfarin can&rsquo;t go together. Something has to notice.
      </p>
      <p>The patients are all made up. This has never been near a real one.</p>
      <Facts
        rows={[
          ["you give it", "a paramedic talking"],
          ["you get", "vitals, a likely cause, draft orders"],
          ["who sees it", "911, paramedic, nurse, doctor"],
          ["who decides", "the doctor"],
        ]}
      />
      <Pic
        file="healthflow-911.webp"
        w={654}
        h={578}
        alt="The 911 screen, with a call written out as a chat between the dispatcher and the caller"
      >
        A call on the 911 screen. The people in it are invented.
      </Pic>

      <Entry when="Thu 21 May, 00:40" title="Nine agents in 45 minutes">
        <p>
          The empty app went in at 23:55. By 00:40 <Pranav /> had the whole line
          working. It was called GuestFlow then.
        </p>
        <p>
          An agent here is one step with one job. One takes the words and pulls
          out the vitals. One finds the patient&rsquo;s history. One guesses the
          cause and one writes the plan. They pass a single record down the
          line, and each fills in its part.
        </p>
        <p>
          Some of those steps ask a language model. Each of them also has a
          backup made of plain rules, so if the model is down the line keeps
          moving.
        </p>
      </Entry>

      <Entry when="Thu 21 May, 00:40" title="One word">
        <p>
          The check doesn&rsquo;t ask a model anything. It&rsquo;s ordinary code
          that sits between the plan and the doctor. It takes each drug in the
          plan, pairs it with each medicine the patient is on, and looks the
          pair up.
        </p>
        <Word />
        <p>
          It&rsquo;s built to ask an outside drug checker first and give it 15
          seconds. If that fails, it uses our own list, which is three pairs
          long. That&rsquo;s enough for a demo and nowhere near enough for a
          hospital.
        </p>
      </Entry>

      <Entry when="Fri 22 May, 10:04" title="Same patient, three times">
        <p>
          That morning it got split into separate apps, because a dispatcher and
          a doctor need different things. Then came about 25 minutes of fighting
          the host to get them online. At 10:04 Pranav redrew the lot.
        </p>
        <Versions
          ratio="1440 / 900"
          alt="The doctor's screen for the made-up patient John Martinez"
          shots={[
            {
              file: "healthflow-doctor-1.webp",
              when: "Thu 00:40",
              text: "GuestFlow. One long page, but the red warning already works.",
            },
            {
              file: "healthflow-doctor-2.webp",
              when: "Fri 10:04",
              text: "The orders get their own column, with tPA blocked at the top.",
            },
            {
              file: "healthflow-doctor-3.webp",
              when: "Finished",
              text: "After the doctor approves. Four go green and tPA stays red.",
            },
          ]}
        >
          John Martinez isn&rsquo;t real. These are the old versions, run again
          with the backup rules.
        </Versions>
      </Entry>

      <Entry when="Fri 22 May, 14:14" title="Patients kept vanishing">
        <p>
          You&rsquo;d send a case from the ambulance and the nurse would never
          see it. Online, an app runs as several copies, and they don&rsquo;t
          share memory. The paramedic was talking to one copy and the nurse was
          looking at another.
        </p>
        <p>
          So the record moved into a database they all read. Twelve minutes
          later it was saving after every step and telling the other screens
          each time.
        </p>
        <Filling />
      </Entry>

      <Entry when="Fri 22 May, 14:38" title="Everyone was John Martinez">
        <p>
          Then we found out it didn&rsquo;t matter who you picked. A test
          patient was still written into the code, and every call fell back to
          him. Any caller at all, and the hospital got ready for John.
        </p>
        <p>
          That got fixed, and half an hour later Shanay added ten made-up
          patients, each with a full call to go with them.
        </p>
      </Entry>

      <Entry when="Sat 23 May, 12:23" title="The word that was missing">
        <p>
          Asking an outside checker takes time, so the code has to wait for it.
          In JavaScript you write <code>await</code>. One place didn&rsquo;t
          have it. So the line carried on without an answer, in the one step
          that&rsquo;s there to say no.
        </p>
        <p>Shanay fixed it in a ten-line commit.</p>
      </Entry>

      <Entry when="Sat 23 May, 14:06" title="The doctor presses approve">
        <p>
          Nothing gets approved until a doctor signs in, and the login has to
          say they&rsquo;re allowed to approve orders. Until then the button is
          locked.
        </p>
        <p>
          We signed in as the demo doctor and approved John&rsquo;s case. There
          were five orders on it. Four went through. tPA stayed blocked.
        </p>
        <p>
          Here&rsquo;s what that means. Approving says yes to everything the
          check allowed. It doesn&rsquo;t undo the no. A tired person can press
          the big button and the blocked drug still doesn&rsquo;t go into the
          approved list.
        </p>
        <p>
          An hour later the AI&rsquo;s diagnosis came off the paramedic&rsquo;s
          screen, and the nurse got to correct the vitals.
        </p>
      </Entry>

      <Entry when="28 Dec 2026" title="What we found going back">
        <p>
          We ran it all again, with no AI keys, so every step used the backup
          rules. The stroke case still works. The one with an allergic reaction
          came back as &ldquo;Undetermined&rdquo; with no orders, so without a
          model it&rsquo;s only as good as the rules we wrote.
        </p>
        <p>
          The log is worse. Every entry gets a fingerprint, a SHA-256 hash, so
          if someone changes it later you can tell. Our own code changes it
          later. It adds how long the step took after the fingerprint is made.
        </p>
        <Log />
        <p>
          The nurse&rsquo;s list also still says to keep a tPA kit ready, after
          tPA has been blocked. And approved orders go into our own database. No
          hospital system is connected.
        </p>
        <p>
          <Out to="https://healthflow-911.vercel.app">Open the 911 screen</Out>{" "}
          and pick a patient, or{" "}
          <Out to="https://github.com/PranavAchar01/HealthFlow-ApifyxScalekit">
            read the code
          </Out>
          .
        </p>
      </Entry>
      <p className="thanks">
        Built with <Pranav />, who wrote most of it,{" "}
        <Out to="https://github.com/shanayg15">Shanay Gaitonde</Out>, who
        finished the agent line, made the patients and fixed the drug check, and{" "}
        <Out to="https://github.com/sahielbose">Sahiel Bose</Out>, who worked on
        the write-up. Drug lookups can go through Apify and the login is
        Scalekit.
      </p>
    </>
  );
}
