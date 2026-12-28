import { Ledger } from "@/components/drawings";
import { Bars, Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Pic, Pranav, Thanks } from "@/components/story-bits";
import { Eight } from "./foundry-parts";

export default function Story() {
  return (
    <>
      <p>
        Foundry is a company with nobody in it. An AI reads what someone says in
        public about their work, thinks of a small thing they might pay for, and
        builds a shop for it. Then another AI checks the numbers and decides
        which shops live.
      </p>
      <p>
        Getting an AI to make a web page is easy now. Getting it to make eight
        that don&rsquo;t look like the same page is hard. So is letting it near
        money.
      </p>
      <Facts
        rows={[
          ["a shop takes", "about 22 seconds"],
          ["ways a shop can look", "1,244,160"],
          ["most it can ever spend", "$150"],
          ["money made", "$0"],
        ]}
      />
      <p>
        <Pranav /> built the backend and the agents. I did how it looks.
      </p>
      <Commits slug="foundry" />

      <Entry when="Fri 14 Aug, 22:40" title="The first shop took 22 seconds">
        <p>
          Pranav&rsquo;s first commit was 12,820 lines. Thirty-five minutes
          later it built a real shop with a stopwatch running.
        </p>
        <Bars
          label="Where the first shop's time went, seconds"
          unit=" s"
          rows={[
            {
              name: "Think of it",
              value: 15.4,
              tone: "main",
              more: "The model comes up with the product, the price and the words.",
            },
            {
              name: "Check it",
              value: 1.3,
              more: "Opens the live page and looks for the name, the price and the note saying an AI runs it.",
            },
            {
              name: "Put it online",
              value: 1.2,
              more: "Sends the finished page to the host.",
            },
            { name: "Write it down", value: 0.3, more: "Saves the new shop." },
          ]}
        >
          These add up to 18.2. The log doesn&rsquo;t say where the other 3.8
          went.
        </Bars>
        <p>
          Thinking was the slow part. Then it couldn&rsquo;t go live, because
          the host thought we were a different account. It said no three times.
          The site went up at 02:36.
        </p>
      </Entry>

      <Entry when="Sat 15 Aug, 10:14" title="Every shop gets its own computer">
        <p>
          Each shop has its own virtual machine, which is a pretend computer
          running inside a real one. An agent can run commands on it, for eight
          turns at most, with no passwords and no money.
        </p>
        <p>
          The machines started fine, answered once, and died. They were tied to
          the connection that started them, so hanging up killed them. The fix
          was to let the process run on its own.
        </p>
        <Pic
          file="foundry-machine.webp"
          w={800}
          h={450}
          alt="The early dashboard with one shop on the left and the state of its machine on the right"
        >
          One shop and its machine, at 11:15 that morning.
        </Pic>
      </Entry>

      <Entry when="Sat 15 Aug, 11:19" title="48 minutes of plum">
        <p>
          While Pranav worked on the agents I took the design. At 11:23 Pranav
          made the dashboard black and white. At 11:38 I made it plum.
        </p>
        <p>
          The look is dusk: a dark purple ground, peach type, one pink for the
          thing you should press, and a painting behind the headline. Two
          typefaces for the whole site, Hedvig Letters Serif and Inter.
        </p>
        <Versions
          ratio="1280 / 800"
          alt="Foundry's front page"
          shots={[
            {
              file: "foundry-look-1.webp",
              when: "Fri 22:05",
              text: "Black with green buttons, from the first commit.",
            },
            {
              file: "foundry-look-2.webp",
              when: "Sat 11:54",
              text: "Dusk. The painting goes in, and the headline turns peach.",
            },
            {
              file: "foundry-look-3.webp",
              when: "Sat 12:07",
              text: "The ground goes almost black, so the colour stays in the painting.",
            },
            {
              file: "foundry-look-4.webp",
              when: "28 Dec",
              text: "What's up today. One button, and the painting made it.",
            },
          ]}
        >
          The first three are the old code, run again.
        </Versions>
        <p>
          The purple went from #241540 to #0b0614, which is most of the way to
          black. Five minutes later I was still asking for it darker.
        </p>
      </Entry>

      <Entry when="Sat 15 Aug, 12:29" title="Finding eight people">
        <p>
          Foundry starts from the accounts someone follows on X and reads their
          public bios. The first read stopped at 600 people, because the list
          comes in pages and it gave up early. There were 1,880.
        </p>
        <Bars
          label="From a follow list to a shop, people"
          rows={[
            {
              name: "Followed",
              value: 1880,
              more: "Every account on the list.",
            },
            { name: "Had a bio", value: 1770, more: "Something to read." },
            {
              name: "Fit a group",
              value: 503,
              more: "The bio matched a kind of customer it knows how to build for.",
            },
            {
              name: "Got a shop",
              value: 8,
              tone: "main",
              more: "One product each, from the bio and nothing else.",
            },
          ]}
        >
          1 in 235 made it to the end.
        </Bars>
        <p>
          Shops made for a person cost $5 a month at most. (One live shop costs
          $19, and it wasn&rsquo;t made for anyone in particular.) They
          can&rsquo;t sell medical, legal or money advice. It drafts a message
          to that person, but a human has to press send.
        </p>
      </Entry>

      <Entry when="Sat 15 Aug, 15:41" title="Same shop, five times">
        <p>
          This is what it was making that morning. Five businesses, one page.
        </p>
        <Pic
          file="foundry-early.webp"
          w={800}
          h={450}
          alt="Five shops on the early dashboard, all black with a green button and the same layout"
        >
          Before. Five shops at 11:14, and you can only tell by the names.
        </Pic>
        <p>
          The funny part is that Pranav had already written the fix. There was a
          whole poster designer sitting in the code, and nothing was using it.
          At 15:41 it got plugged in.
        </p>
        <Eight />
        <p>
          The trick is that the AI doesn&rsquo;t pick the look. The shop&rsquo;s
          name does. We run the name through a hash, which is a bit of maths
          that turns any word into a big number, the same number every time.
          Divide by how many layouts there are, and the remainder is your
          layout. Do it again for colours, type, pattern, scale, angle and
          motion.
        </p>
        <p>
          That&rsquo;s 9 × 12 × 8 × 8 × 6 × 5 × 6 looks. The AI gets told what
          it was dealt and has to build that. The toy at the top runs the same
          sum, so the live shops&rsquo; names deal what they really got.
        </p>
        <p>
          Then code checks the page. No scripts, no outside images, the right
          name, and a line saying an AI runs it. If it fails it gets one repair.
          After that you get a plain template.
        </p>
      </Entry>

      <Entry when="Sat 15 Aug, 16:19" title="It can’t cook the books">
        <p>
          Every dollar and every decision goes in a ledger, and the database
          itself refuses to change or delete a line. Each time we set it up, the
          setup tries to delete one, to prove it can&rsquo;t. Have a go.
        </p>
        <Ledger />
        <p>
          The limits are code too, so the AI can&rsquo;t talk its way past them:
          $5 of new money at a time, $25 for one shop, $40 for one job and $150
          for everything.
        </p>
      </Entry>

      <Entry when="28 Dec 2026" title="So, did it make money?">
        <p>
          No. Four months on, it had made $0 and spent $74.56. The eight shops
          had 8 visitors between them. Early on it looked busier than that, but
          the visitors were our own dashboard loading previews, so we set the
          count back to zero.
        </p>
        <Bars
          label="Visitors, all shops together"
          rows={[
            {
              name: "Came",
              value: 8,
              tone: "bad",
              more: "Across eight shops, by 28 December 2026.",
            },
            {
              name: "Needed",
              value: 40,
              more: "How many one shop needs before the AI is allowed to close it.",
            },
          ]}
        >
          The rule is 40 visitors for one shop. All eight together are at a
          fifth of that.
        </Bars>
        <p>
          The AI in charge still turns up every day. Between 20 and 27 December
          it made 40 decisions, and all 40 were to wait. It&rsquo;s right, there
          isn&rsquo;t enough to go on. So the building works and the selling is
          unproven.
        </p>
      </Entry>
      <Thanks>
        Pranav made 36 of the 46 commits and I made 10. The shops in the toy and
        the ledger are drawings. The hash and the list of looks are the real
        ones.
      </Thanks>
    </>
  );
}
