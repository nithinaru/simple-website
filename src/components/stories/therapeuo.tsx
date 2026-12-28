import { Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Out, Pic } from "@/components/story-bits";
import { Film, GuessFifty } from "./therapeuo-parts";

export default function Story() {
  return (
    <>
      <p>
        After leg surgery you can be told something like: don&rsquo;t put more
        than 50 pounds on it. Then you go home and walk to the kitchen. How do
        you know what 50 pounds feels like?
      </p>
      <p>
        Therapeuo is our design for a smart insole. It goes in your normal shoe,
        measures how much weight you&rsquo;re putting down, and tells your phone
        the moment you go over. The team is Kabir, Om and me.
      </p>
      <Film />
      <Facts
        rows={[
          ["layers", "6"],
          ["thickness, by design", "under 3 mm"],
          ["sensors", "3, down from 256"],
          ["first commit to film", "11 days"],
          ["tested in a published trial", "no"],
        ]}
      />
      <Commits slug="therapeuo">
        Every commit to the site, mine and Om&rsquo;s. Merges and lockfiles are
        left out.
      </Commits>

      <Entry title="It started at Om's work">
        <p>
          Om is a medical aide at a rehab clinic. Patients there kept getting
          their weight limit wrong, and that was slowing them down. Insoles that
          measure this already exist, but the ones we found are made for
          clinics. You can&rsquo;t take one to your kitchen.
        </p>
        <p>
          Here&rsquo;s the problem in one button. Try it blind a few times
          before you switch the insole on.
        </p>
        <GuessFifty />
      </Entry>

      <Entry when="Mon 18 May, 17:21" title="Six blobs and a headline">
        <p>
          The first commit already had the line that stayed: &ldquo;Every step,
          measured.&rdquo; It also had the idea of pulling the insole apart as
          you scroll. The insole was six coloured blobs.
        </p>
        <p>
          The next day I made the scroll version. The commit is called
          &ldquo;Added Sole Expansion Functionality but it&rsquo;s
          broken&rdquo;, which saves you reading it. Four and a half hours later
          it worked. The blobs took another week to turn into something
          you&rsquo;d put in a shoe.
        </p>
        <Versions
          ratio="1200 / 750"
          alt="The insole pulled apart on the Therapeuo site"
          shots={[
            {
              file: "therapeuo-v-first.webp",
              when: "18 May",
              text: "First commit. Six blobs, 256 sensors.",
            },
            {
              file: "therapeuo-v-broken.webp",
              when: "19 May",
              text: "The one called broken. It goes dark, and one layer lights up at a time.",
            },
            {
              file: "therapeuo-v-last.webp",
              when: "Now",
              text: "Rendered layers, in the same dark room.",
            },
          ]}
        >
          All three rebuilt from the repo.
        </Versions>
      </Entry>

      <Entry when="Fri 29 May, 10:27" title="256 sensors become 3">
        <p>
          The first plan was a grid of 256 capacitive points, which is close to
          how a touchscreen works. You&rsquo;d get a full picture of your foot,
          like a heat map.
        </p>
        <p>
          Eleven days in, it changed to three force-sensitive resistors. Those
          are much simpler: squash one and electricity gets through more easily,
          so you measure that. Three points can&rsquo;t draw your foot. But the
          limit you get told is one number, and three points can add up to one
          number.
        </p>
        <p>
          The separate layers for the circuit and the Bluetooth became one
          board, and that made room for a cushion. If you pull the insole apart
          at the top of this page, you can still see the old grid on the sensor
          layer, with the three new domes sitting on it.
        </p>
      </Entry>

      <Entry when="Same morning" title="Take the $50 away">
        <p>
          The site used to ask for a $50 deposit. That came out in the same
          commit, along with the word &ldquo;preorder&rdquo;. Now you leave a
          name, an email and a shoe size, and it says reserve.
        </p>
        <Pic
          file="therapeuo-site.webp"
          w={1200}
          h={750}
          alt="The Therapeuo homepage: Every step, measured, over a blue and pink gradient with small floating cards"
        >
          The front page. The cards show what the app would tell you, and the
          patient on them is made up.
        </Pic>
        <p>
          I designed and built the site.{" "}
          <Out to="https://github.com/omjoshi0925">Om</Out> wired up the
          reservation emails the next day, and in September moved it all to
          Cloudflare.
        </p>
      </Entry>

      <Entry title="What isn't proven">
        <p>
          The insole pictures here are renders, not photos. The numbers next to
          them are what it&rsquo;s designed to do, not something a lab measured.
          I can&rsquo;t point you to a published trial that says it helps you
          heal faster, so I&rsquo;m not going to say it does. If you&rsquo;re
          recovering from something, listen to your therapist and not this page.
        </p>
      </Entry>
    </>
  );
}
