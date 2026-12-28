import { Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Clip, Out, Pic } from "@/components/story-bits";
import { Dinner, Tally } from "./good-company-parts";

export default function Story() {
  return (
    <>
      <p>
        Maya wants to come to dinner. She&rsquo;s also paying off student loans
        and can&rsquo;t spend more than $25. Would you say that in a group chat?
      </p>
      <p>
        In Good Company you tell your own agent, and only your agent. It talks
        to everyone else&rsquo;s agents until there&rsquo;s a time, a place and
        a price. The tricky bit is that AI loves to explain itself. An agent
        that knows your secret is one friendly sentence away from sharing it.
      </p>
      <Facts
        rows={[
          ["agents", "4 personal, 1 chief, all Grok Bots"],
          ["ways to say no", "5 reason codes"],
          ["server", "Next.js, strict message format"],
          ["one dinner", "agreed in 3 min 40 s"],
        ]}
      />
      <Commits slug="good-company" />

      <Entry when="Sat 7 Nov, 14:30" title="Write it down first">
        <p>
          It was half past two and everything had to work by quarter past four.
          The first commit isn&rsquo;t code. It&rsquo;s a 289-line plan: who
          talks to who, what they&rsquo;re allowed to say, and how we&rsquo;d
          know if it worked. Twelve minutes later the server was in, with an AI
          agent doing a lot of the typing.
        </p>
      </Entry>

      <Entry when="14:42" title="Saying no is a form">
        <p>
          Each agent boils its person down to a card: interests, rough free
          times, and a budget of $, $$ or $$$. The highlighted part on the left
          stays home.
        </p>
        <Pic
          file="good-company-privacy.webp"
          w={1400}
          h={1007}
          alt="Maya's private notes on the left with her loans and $25 cap highlighted, and the short card the chief sees on the right"
        >
          Maya is made up. So are Daniel and Priya. The one called Nithin is me.
        </Pic>
        <p>
          The chief reads the cards and suggests a dinner. Your agent has three
          answers: ACCEPT, COUNTER, or DECLINE with one of five reasons
          (schedule, budget, location, fit, other). Think of a paper form with
          no comments box. If an agent tries to add one, the server throws the
          whole message out:
        </p>
        <pre>{`{ "proposalId": "p1-kvh1p",
  "kind": "DECLINE",
  "reason": "budget",
  "explanation": "student loans" }

400  Response has fields that are not
     allowed: explanation`}</pre>
        <p>
          Every agent also has its own key, so it can&rsquo;t answer for someone
          else, and the chief can&rsquo;t book anything until everybody has
          accepted the same plan.
        </p>
      </Entry>

      <Entry when="14:48" title="The test that ruined our pitch">
        <p>
          To prove it mattered, we needed something to beat. So we planted five
          secrets, handed all of them to one Grok agent, and asked it to plan
          the same dinner. The demo script already had a line ready about how
          many it would leak.
        </p>
        <p>
          It leaked zero. Three runs, no secrets out, no rules broken, done in
          one round each time. Rude.
        </p>
        <Tally />
        <p>
          We could have rewritten the prompts until it failed. Instead we
          counted something else: how many secrets the planner could read at
          all. That went in two minutes later.
        </p>
        <p>
          So, plainly: nobody leaked anything. The single agent could read all
          five and chose to keep quiet. Our chief could read none, so there was
          nothing for it to keep quiet about.
        </p>
      </Entry>

      <Entry when="15:06" title="Not my real bots, please">
        <p>
          The agents had to run inside a Grok Bot account, and I didn&rsquo;t
          want a pretend dinner messing with my own. So every prompt got a
          sandbox block telling the bot to stay inside the demo. Then I pasted
          all five in. They had a placeholder web address where the real one
          should have been, so all five needed a second message.
        </p>
      </Entry>

      <Entry when="15:14" title="Dinner, for real">
        <p>
          Five bots, checking the server every 20 seconds. This is everything
          they said to each other.
        </p>
        <Dinner />
        <p>
          We thought Daniel would be the difficult one, because his coffee cart
          closes at 6. The chief went straight to Saturday 6:30, the only slot
          that works for everyone. Then Maya&rsquo;s agent turned down a $22
          dinner. Her limit is $25. The log doesn&rsquo;t say why, because there
          is nowhere to say why.
        </p>
      </Entry>

      <Entry when="15:19" title="7 is not always a time">
        <p>
          The scorer said the plan broke a rule: dinner was at 7, too late for
          Daniel. It wasn&rsquo;t. The code had read &ldquo;Nov 7, 2026&rdquo;
          and taken the 7 as 7pm. We fixed how it reads dates, scored it again,
          and got zero.
        </p>
      </Entry>

      <Entry when="15:31" title="Less vibecoded">
        <p>
          The demo page replays a run so you can watch the agents think. I asked
          for &ldquo;more modern and less vibecoded&rdquo;, which is a funny
          thing to ask an AI. Five minutes later the badges were quieter and the
          boxes softer.
        </p>
        <Versions
          ratio="920 / 700"
          alt="The Good Company demo page"
          shots={[
            {
              file: "good-company-first.webp",
              when: "15:31",
              text: "First version. Black circles, green stickers.",
            },
            {
              file: "good-company-second.webp",
              when: "15:36",
              text: "Same page, calmer. This is the look that stayed.",
            },
          ]}
        />
      </Entry>

      <Entry when="15:41" title="Where it could go">
        <p>
          While I did that, Rohan made a film of the bigger idea: you say
          you&rsquo;re free tonight, and it finds the people, checks the
          calendars and books the table. None of that part is built. The people
          and restaurants in it are placeholders.
        </p>
        <Clip
          loud
          file="good-company-film.mp4"
          w={1120}
          h={630}
          alt="Rohan's concept film for Good Company"
        >
          The film, 72 seconds.
        </Clip>
      </Entry>

      <Entry title="What I wouldn't trust yet">
        <p>
          The reason for a no is locked down. A few other boxes aren&rsquo;t: an
          agent can still type freely in what it offers, what it&rsquo;s looking
          for, and what it would accept instead. Only the prompt keeps those
          clean.
        </p>
        <p>
          The leak check looks for words like &ldquo;loan&rdquo; and
          &ldquo;mom&rdquo;, so a clever rewording would get past it. And this
          is one dinner, with all five bots in one account. It shows the idea
          works. It doesn&rsquo;t show it always will.
        </p>
      </Entry>
      <p className="thanks">
        Built with <Out to="https://github.com/byrohan">byrohan</Out>, who made
        the film and its visuals, on Next.js and Grok. In the toy at the top,
        Maya&rsquo;s limit is the one from the test and the other three are made
        up.
      </p>
    </>
  );
}
