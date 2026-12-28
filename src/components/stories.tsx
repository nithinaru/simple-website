import { useEffect, useRef } from "react";
import {
  Air,
  Arrows,
  Curtain,
  Formula,
  Funnel,
  Ledger,
  Mends,
  Minute,
  Plans,
  Redact,
  Sift,
  Sounds,
  Towers,
} from "@/components/drawings";
import { Layers } from "@/components/toys/layers";
import { still } from "@/components/toys/use-frame";

/*
 * what each project's page says under its toy. short on purpose: the toy and
 * the drawings do the explaining, and the numbers all come from the project's
 * own repo.
 */

const at = (file: string) => `/images/projects/${file}`;

function Pic({
  file,
  alt,
  w,
  h,
  children,
}: {
  file: string;
  alt: string;
  w: number;
  h: number;
  children?: React.ReactNode;
}) {
  return (
    <figure>
      {/* biome-ignore lint/performance/noImgElement: already sized for the page */}
      <img src={at(file)} alt={alt} width={w} height={h} loading="lazy" />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}

/** a silent clip that plays while you can see it, or one with sound to press */
function Clip({
  file,
  alt,
  w,
  h,
  loud,
  children,
}: {
  file: string;
  alt: string;
  w: number;
  h: number;
  loud?: boolean;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || loud) return;
    if (still()) {
      video.controls = true;
      return;
    }
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, [loud]);
  return (
    <figure>
      <video
        ref={ref}
        src={at(file)}
        width={w}
        height={h}
        aria-label={alt}
        muted={!loud}
        loop={!loud}
        controls={loud}
        playsInline
        preload="metadata"
        poster={loud ? at(file.replace(".mp4", ".webp")) : undefined}
      />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}

const Out = ({ to, children }: { to: string; children: string }) => (
  <a className="lnk" href={to} target="_blank" rel="noreferrer">
    <span className="lnk-t">{children}</span>
  </a>
);

const Pranav = () => (
  <Out to="https://github.com/PranavAchar01">Pranav Achar</Out>
);

/** the ones pranav and i built, with whatever else needs saying */
const Thanks = ({ children }: { children: React.ReactNode }) => (
  <p className="thanks">
    Built with <Pranav />. {children}
  </p>
);

export const STORIES: Record<string, React.ReactNode> = {
  lidcordion: (
    <>
      <p>
        Your MacBook has a sensor in it that knows how far open the lid is.
        Nobody tells you. I turned mine into an accordion: the lid is the
        bellows, the keyboard is the buttons.
      </p>
      <h2>How it works</h2>
      <p>
        It reads the lid angle off the Mac&rsquo;s motion chip and turns how
        fast the lid is moving into air. Pump harder and it gets louder. Stop
        and it stops. The notes are recordings of a real Hohner button
        accordion.
      </p>
      <Air />
      <h2>Try a song</h2>
      <p>
        On the real app, tap V for a C chord, then play this while you pump:
      </p>
      <p className="keys-line">H H J K K J H G F F G H H G G</p>
      <p>That&rsquo;s Ode to Joy.</p>
      <h2>Then came Flappy Lid</h2>
      <Clip
        file="flappy-lid.mp4"
        w={400}
        h={500}
        alt="A hand flicking a MacBook's lid to keep a small pixel bird in the air"
      >
        Score of 2.{" "}
        <Out to="https://x.com/nithinaru/status/2137359219322130841">
          The post
        </Out>
      </Clip>
      <p>
        Same sensor, different idea: Flappy Bird, but you flap your MacBook. No
        keys, no clicks. Flick the lid a little toward closed and the bird
        jumps. Flick it faster and it jumps higher.
      </p>
      <p>
        It checks the lid about 120 times a second. There&rsquo;s a short pause
        after each flap, so one flick only counts once.
      </p>
      <h2>Run the accordion</h2>
      <pre>{`git clone https://github.com/nithinaru/lidcordion
cd lidcordion
./run.sh`}</pre>
      <p>
        You need macOS 14 or newer and a MacBook with the sensor. I built and
        tested it on an M3 Pro. The part that reads the lid is about 40 lines,
        so take it and make something else.
      </p>
      <p className="thanks">
        The lid sensor was first opened up by Sam Henri Gold&rsquo;s
        LidAngleSensor. Accordion recorded by Jeff Stauffer, sound bank by
        michael02022 with Piotr Barz for FreePats, public domain. The sound on
        this page is a rough stand-in made in your browser.
      </p>
    </>
  ),

  "db-cooper": (
    <>
      <p>
        In 1971 a man in a suit jumped out of a plane over Washington, at night,
        with the ransom money. Nobody ever found him. I had Claude Opus 5.6 make
        him jump 2,000,000 more times, with that night&rsquo;s winds and the
        real hills underneath.
      </p>
      <h2>Where he lands</h2>
      <p>
        Half of the jumps land in one shape near Battle Ground, Washington. It
        is 18 miles long and 4.5 miles wide. The blue box on the map is the best
        single square mile.
      </p>
      <p>
        Some of the money turned up on a river bank called Tena Bar in 1980. In
        93% of the jumps, no river could have carried it there.
      </p>
      <h2>One minute</h2>
      <p>
        That best square mile holds about 1.3% of the jumps. It&rsquo;s also
        only as good as the clock. Get the jump time wrong by a minute and it
        moves about 3.5 miles.
      </p>
      <Minute />
      <h2>I failed my own test</h2>
      <p>
        Before the first real run I locked the pass mark: a 3 mile circle had to
        hold 30% of the landings. It got 25%. The 18 mile shape came after, from
        the same landings. And nobody knows if or when he pulled the chute, so
        that part is a guess and it&rsquo;s marked as one.
      </p>
      <p>
        It&rsquo;s private land with homes on it. Please don&rsquo;t go digging.
      </p>
      <p className="thanks">
        Winds from ERA5 (Copernicus / ECMWF), rivers from USGS. The map above
        shows up to 2,400 landings drawn from the full two million.
      </p>
    </>
  ),

  "lost-house": (
    <>
      <p>
        See the small dark square in the third picture? That&rsquo;s a cellar
        hole, the stone pit under an old farmhouse. The thin lines are the walls
        of its fields. A map from 1892 has two houses drawn there. Today
        it&rsquo;s trees.
      </p>
      <h2>Deleting the forest</h2>
      <p>
        A plane flies over with a laser. Some of the light slips between the
        leaves and hits the ground, so you can take the trees off and look.
        Connecticut scanned the whole state in 2023 and gives it away for free.
      </p>
      <h2>Most of them were nothing</h2>
      <p>
        I scanned about 100 square km. That&rsquo;s 149 km of stone walls and 61
        spots that looked right. The script only knows two shapes, straight
        walls and square pits, so it also sent me stream banks, boulder fields,
        an old railbed, and somebody&rsquo;s garden.
      </p>
      <Sift />
      <Pic
        file="lidar-candidates.webp"
        alt="A grid of the twenty highest scoring spots in the laser scan"
        w={1100}
        h={1374}
      >
        The top 20.
      </Pic>
      <h2>The one that fooled me</h2>
      <p>
        This was my favourite. Two walled lanes cross and the cellar sits right
        on the corner. Then I opened the state&rsquo;s own trail map. It&rsquo;s
        on there, with a sign next to it. People hike past it.
      </p>
      <Pic
        file="lidar-known.webp"
        alt="Two laser scan views of a cellar hole where two walled lanes cross"
        w={1200}
        h={724}
      />
      <h2>The one that held up</h2>
      <p>
        Two houses on the 1892 map, gone by 1953. The pit shows up in two
        separate flights, 2016 and 2023. There&rsquo;s no road or trail within
        400 metres, and it&rsquo;s not on any register I could find.
      </p>
      <p>
        I haven&rsquo;t been, so I can&rsquo;t tell you what it looks like on
        the ground. I&rsquo;m keeping the spot private too, because old sites
        get dug up. It&rsquo;s in a state forest in eastern Connecticut.
      </p>
      <p className="thanks">
        Laser scans and air photos from CT ECO, UConn and CT DEEP. Old maps from
        USGS.
      </p>
    </>
  ),

  "jewel-city": (
    <>
      <p>
        In 1915 San Francisco built a city of palaces on the mud by the Golden
        Gate. It had a tower hung with 102,000 cut-glass jewels and 48
        searchlights to light up the fog. Almost 19 million people walked
        through. Ten months later it came down.
      </p>
      <p>Jewel City puts it back, and you can walk around in it.</p>
      <figure>
        <Layers
          ratio="990 / 640"
          layers={[
            {
              src: at("jewel-1915.webp"),
              alt: "The Tower of Jewels in a hand-tinted 1915 plate",
              label: "1915 plate",
            },
            {
              src: at("jewel-rebuilt.webp"),
              alt: "The rebuilt Tower of Jewels from the same spot",
              label: "the rebuild",
            },
          ]}
        />
        <figcaption>Same spot, same angle, 111 years apart.</figcaption>
      </figure>
      <h2>Built from paper</h2>
      <p>
        What&rsquo;s left of the fair is maps, guidebooks and tinted plates. I
        used 24 of them. Every palace was traced off the 1915 map and pinned to
        street corners that still exist, and every number on screen goes back to
        a quote with a page.
      </p>
      <Pic
        file="jewel-process.webp"
        alt="A 1915 map, pinned to today's streets, then raised into 3D"
        w={1400}
        h={282}
      />
      <h2>The books don&rsquo;t agree</h2>
      <p>
        How tall was the tower? Depends who you read. There are ten facts like
        this, so the file keeps every version and says which one it used.
      </p>
      <Towers />
      <h2>The one that stayed</h2>
      <p>
        The Palace of Fine Arts was meant to come down with the rest. San
        Francisco wouldn&rsquo;t let it. In the 1960s it was stripped to its
        steel and recast in concrete. It&rsquo;s still there.
      </p>
      <Pic
        file="jewel-then-now.webp"
        alt="The fair in 1915 beside the Marina District on the same ground today"
        w={1994}
        h={698}
      >
        The fair, and the Marina on the same ground.
      </Pic>
      <p>
        <Out to="https://jewelcity.nithinaruswamy.com">Go for a walk</Out> and
        press E to watch it sink into today&rsquo;s streets.
      </p>
    </>
  ),

  bara: (
    <>
      <p>
        &ldquo;A split keyboard with a little screen.&rdquo; Type something like
        that and Bara builds it: real parts, a case, a circuit board and the
        code that runs on it. Then you tell it what to change, out loud if you
        want.
      </p>
      <Clip
        file="bara-build.mp4"
        w={760}
        h={470}
        alt="Bara putting a device together piece by piece on screen"
      >
        A build, start to finish.
      </Clip>
      <h2>The board has to be real</h2>
      <p>
        A nice 3D picture is easy. A board you can order is not. So Bara routes
        it in KiCad, the program engineers use, and the board has to pass the
        same design check they&rsquo;d run before sending it to a factory. It
        has 135 open-source boards to look at while it works.
      </p>
      <Pic
        file="bara-builds.webp"
        alt="Several devices made with Bara, shown as 3D models"
        w={1320}
        h={640}
      >
        Some of the things it&rsquo;s made.
      </Pic>
      <h2>Who&rsquo;s Bara</h2>
      <p>
        Bara is the ink blob with two eyes. It has no mouth, so you read its
        mood from how it moves.
      </p>
      <p>
        We entered the same project twice. It won 1st at the Crusoe x NVIDIA
        Recursive Agent Hackathon and 2nd for Best Use of Apify at Cal Hacks
        13.0.{" "}
        <Out to="https://www.youtube.com/watch?v=Tw2DHo8dgQ8">
          Here&rsquo;s the demo video
        </Out>
        .
      </p>
      <Thanks>The keypad above is a drawing, not one of its boards.</Thanks>
    </>
  ),

  weaver: (
    <>
      <p>
        A spider doesn&rsquo;t file a ticket when its web tears. It walks over
        and fixes it. Weaver does that for code. Every file is a thread, and a
        security hole is a tear.
      </p>
      <Clip
        file="weaver.mp4"
        w={900}
        h={480}
        alt="Weaver's black web, with a small white spider crossing it to mend torn threads"
      >
        The real one, mending.
      </Clip>
      <h2>Then it plucks the thread</h2>
      <p>
        Semgrep, a scanner, finds the problem. Semgrep&rsquo;s own fix goes
        first, and a language model only writes one if that fails. Then the file
        gets scanned again and the tests run. Pass, and it&rsquo;s saved. Fail
        three times, and it&rsquo;s undone and left for a person.
      </p>
      <h2>16 of 17</h2>
      <p>
        We tried it on 42 cases from a public security benchmark. Semgrep could
        see the hole in 17 of them.
      </p>
      <Mends />
      <p>
        The other 25 stayed open. Weaver can&rsquo;t mend what the scanner
        doesn&rsquo;t find. And those cases don&rsquo;t come with tests, so
        &ldquo;fixed&rdquo; there means the scan came back clean.
      </p>
      <p>
        We also ran it on isso, a real comment server with 5.3k stars. It fixed
        3 real holes, the first in 36 seconds.
      </p>
      <Thanks>Built on Semgrep.</Thanks>
    </>
  ),

  "player-two": (
    <>
      <p>
        Someone on YouTube is doing shoulder presses. Player Two watches, and a
        robot learns the move. You type one sentence, and it finds the videos,
        tracks the people in them and turns that into data a robot can train on.
      </p>
      <div className="pair">
        <Clip
          file="player-two-g1.mp4"
          w={720}
          h={405}
          alt="A person's movement copied onto a simulated humanoid robot"
        >
          Onto a Unitree G1, a humanoid.
        </Clip>
        <Clip
          file="player-two-so101.mp4"
          w={720}
          h={405}
          alt="A person's movement copied onto a simulated robot arm"
        >
          Onto an SO-101, a small desk arm.
        </Clip>
      </div>
      <h2>It says no a lot</h2>
      <p>
        Most videos are useless to a robot. The camera cuts, or the legs are out
        of frame. So a judge watches first and throws most of them out.
      </p>
      <Funnel />
      <p>
        It also knows what a robot can&rsquo;t do. Ask the desk arm for jumping
        jacks and it refuses, because it has no legs.
      </p>
      <h2>What&rsquo;s missing</h2>
      <p>
        We built it in one day, 19 September, in San Francisco. We never got to
        training a robot on the data, and the gripper never closes. It won 1st
        place at the Executable World hackathon.
      </p>
      <Thanks>
        Uses MediaPipe, MuJoCo and LeRobot, and only Creative Commons videos.
        The moves at the top are tracked from{" "}
        <Out to="https://www.youtube.com/watch?v=2HdeGWc0UF4">one</Out> by
        Physique Development (CC BY).
      </Thanks>
    </>
  ),

  prompt2pump: (
    <>
      <p>
        You run for 20 minutes and thousands of genes in your blood turn up or
        down. Is there a molecule that already does the same thing? That was our
        question at the Stanford Multi-Omics Hackathon.
      </p>
      <h2>Matching arrows</h2>
      <p>
        One dataset, MoTrPAC, measured what exercise does to people&rsquo;s
        genes. Another, LINCS, measured what thousands of chemicals do to cells.
        Put them side by side and look for the ones that agree.
      </p>
      <Arrows />
      <h2>The first try didn&rsquo;t work</h2>
      <p>
        We started with models that predict how a molecule will act. When we
        asked them about exercise, the ranking was weak. So we dropped the
        predictions and went with what labs had really measured.
      </p>
      <h2>When you look matters</h2>
      <p>
        Go back to the dots at the top. 20 minutes into the exercise, 66
        molecules match. Fifteen minutes after you stop, it&rsquo;s 539. Four
        hours later it&rsquo;s 29. And for muscle a full day later, we found no
        good match at all.
      </p>
      <p>
        None of this says a pill can replace a run. These are guesses worth
        testing in a lab, and it&rsquo;s not medical advice. It won 1st place.
      </p>
      <p className="thanks">
        Built with Lily Taub, SeonMin Kim, Daniel Zhu and Jimmy Zhen, on Track
        5. Counts are for blood after endurance exercise, before any lab check.
      </p>
    </>
  ),

  scrutineer: (
    <>
      <p>
        When a Formula 1 car is slow, nobody rebuilds the whole car. They work
        out if it was the wings, the tyres or the floor, and change that. We
        built an AI that does this to itself.
      </p>
      <Clip
        file="scrutineer.mp4"
        w={470}
        h={286}
        alt="A low-poly racing car on a track, then in a garage having a part swapped"
      >
        Each part of the car is a part of the AI.
      </Clip>
      <h2>Finding the part</h2>
      <p>
        It makes web pages, 20 at a time, and opens each one in a real browser.
        When one is broken, it makes it again with a single part corrected, then
        again with another. Whichever fix makes the problem go away gets the
        blame.
      </p>
      <p>
        Then it rewrites that part and faces ten checks, one of them on pages it
        has never seen. Fail one and the change is thrown out. The name comes
        from racing too: a scrutineer is the person who checks the car is legal.
      </p>
      <h2>It got worse</h2>
      <p>
        We tried it on an outside test it wasn&rsquo;t built for, 76 coding
        tasks. It went from 32.9% to 26.3%. With that few tasks it could be bad
        luck, but it was pointing the wrong way.
      </p>
      <p>
        We went looking and found two reasons. Some fixes had only passed
        because the page was run again, and the hidden test was slowly giving
        itself away. Both are fixed now.
      </p>
      <Thanks>
        For CoreWeave Hacks: Agent Loops. The season in the online demo is
        scripted, to show how the loop works. The car up top has five of its ten
        parts.
      </Thanks>
    </>
  ),

  foundry: (
    <>
      <p>
        A beekeeper, a night nurse and a drummer shouldn&rsquo;t get the same
        website. Foundry reads what someone says in public about their work and
        builds a small shop just for them, for $5 a month or less.
      </p>
      <h2>Dealt like cards</h2>
      <p>
        Ask an AI for ten shops and you get one shop ten times. So the AI
        doesn&rsquo;t pick the look. The colours, the type, the shapes and the
        layout are dealt from the shop&rsquo;s name by code, before the AI is
        asked anything. The three above work the same way.
      </p>
      <h2>It can&rsquo;t cook the books</h2>
      <p>
        Everything it does goes in a ledger, and the database refuses to change
        or delete a line. Every time we set it up, it tries to delete one, just
        to prove it can&rsquo;t.
      </p>
      <Ledger />
      <h2>What it won&rsquo;t do</h2>
      <p>
        It never emails anyone by itself. When it needs a person it lists the
        job, it doesn&rsquo;t hire. And every shop says an AI runs it.
      </p>
      <p>
        It won 1st on the Superserve track at the Stripe x Lovable x Terac
        hackathon, where the theme was a company of one person.
      </p>
      <Thanks>
        The shops and the ledger on this page are drawings of the idea.
      </Thanks>
    </>
  ),

  lumen: (
    <>
      <p>
        Open a news site and count what isn&rsquo;t the news. Now try it with a
        screen reader. A study of the top million home pages found problems like
        missing labels and faint text on 95.9% of them.
      </p>
      <p>
        Lumen doesn&rsquo;t wait for a million sites to fix themselves. You
        paste a link and it rebuilds the page as plain words.
      </p>
      <Pic
        file="lumen-read.webp"
        alt="A web page rebuilt by Lumen: a short summary, plain sections and a page map"
        w={1010}
        h={760}
      >
        A real page, after.
      </Pic>
      <h2>Then you can ask it things</h2>
      <p>
        If the answer isn&rsquo;t on the page, it can open a link and look, up
        to three deep. It tells you every link it opened.
      </p>
      <h2>Where it struggles</h2>
      <p>
        Pages that are mostly code give it little to read, and some sites block
        it. When that happens it shows you the error. It won&rsquo;t make
        something up.
      </p>
      <p>
        It came 5th at the Tencent x Agent Forge Hackathon in San Francisco.
      </p>
      <Thanks>Runs on Tencent EdgeOne. The number is from WebAIM, 2024.</Thanks>
    </>
  ),

  healthflow: (
    <>
      <p>
        &ldquo;68-year-old male, suspected stroke, left-side paralysis, on
        Warfarin.&rdquo; A paramedic says that into a radio. The usual stroke
        drug is tPA, which breaks up clots. Give it to someone on Warfarin and
        they can bleed to death.
      </p>
      <p>
        HealthFlow listens to the call and writes the hospital record. On the
        way, it has to catch that one word.
      </p>
      <h2>Nine agents, one no</h2>
      <p>
        Each agent has one job: turn the voice into text, pull the history,
        guess the diagnosis, write the plan. In our demo the plan comes back
        with tPA. Then the drug check finds the Warfarin, and the safety agent
        blocks it and asks for a thrombectomy, where a surgeon takes the clot
        out by hand.
      </p>
      <p>
        A doctor still has to press approve. After that every step is locked
        into a log, so if anyone edits it later, you can tell.
      </p>
      <h2>It&rsquo;s a demo</h2>
      <p>
        The patient is made up and the drug check ran on a stand-in. It has
        never been near a real ambulance.
      </p>
      <p>
        It won 1st, Best Use of Apify, at the Scalekit x Apify x Entire.io
        hackathon.
      </p>
      <p className="thanks">
        Built with <Out to="https://github.com/sahielbose">Sahiel Bose</Out>,{" "}
        <Pranav /> and{" "}
        <Out to="https://github.com/shanayg15">Shanay Gaitonde</Out>.
      </p>
    </>
  ),

  "good-company": (
    <>
      <p>
        Maya wants to come to dinner. She&rsquo;s also paying off student loans
        and can&rsquo;t spend more than $25. Would you say that in a group chat?
      </p>
      <p>
        In Good Company you tell your own agent, and only your agent. It finds
        people worth meeting, and their agents agree on a time, a place and a
        price.
      </p>
      <h2>What the chief hears</h2>
      <p>
        One agent, the chief, plans the night. When the plan costs too much,
        this is what gets through.
      </p>
      <Redact />
      <p>
        We didn&rsquo;t just ask the agents to be careful. The system rejects
        any reason written in plain words, so there&rsquo;s no way to slip.
      </p>
      <Clip
        file="good-company.mp4"
        w={800}
        h={442}
        alt="Replay of a run: agents share cards, Maya declines, a second plan gets everyone's yes"
      >
        A real run. Maya says no to the first plan, and the second is Udupi
        Palace, Saturday 6:30pm, about $18 each.
      </Clip>
      <h2>Did it leak</h2>
      <p>
        We gave the same job to one agent that knew everything. It could read
        all 5 private facts. Our chief could read none, and it only took one
        extra round to agree.
      </p>
      <Clip
        loud
        file="good-company-film.mp4"
        w={1120}
        h={630}
        alt="The demo video for Good Company"
      >
        The demo video, 72 seconds.
      </Clip>
      <p>It won 1st place at the SpaceXSI Grok Bot Hackathon.</p>
      <p className="thanks">
        Built with <Out to="https://github.com/byrohan">byrohan</Out>, on
        Next.js and Grok. In the toy, Maya&rsquo;s limit is the real one and the
        other three are made up.
      </p>
    </>
  ),

  terran: (
    <>
      <p>
        My grandparents were small farmers in India. On a road trip through Iowa
        I saw the other end of it: farms full of machines that a small farmer
        could never buy. In September 2024, four of us started Terran to make
        one they could.
      </p>
      <h2>It started with a robot</h2>
      <p>
        Before Terran there was SHIELD, a farm robot about the size of a person
        or two, for crops like broccoli and cauliflower. It plants, waters,
        weeds and harvests by swapping parts. I worked on it with a team at
        Dublin Robotics from 2023. We filed a provisional patent and wrote a
        research paper about the design.
      </p>
      <h2>Then we went smaller</h2>
      <p>
        Terran has no soil and no tractor. Plants sit in trays, three tiers
        high, so the same patch of floor holds three times as many. Sensors
        check things like the pH and the water temperature, then a pump feeds
        the plants biofertiliser, which is made from living microbes, only where
        it&rsquo;s needed.
      </p>
      <p>
        We showed an early version to Professor Kenichi Soga at UC Berkeley and
        redesigned it from what he told us. The five stages at the top are the
        model that came out of that, taken from our pitch video.
      </p>
      <h2>Made to be bought slowly</h2>
      <p>
        We planned the frame at $500 and the sensors at $1,500. A farmer could
        start with one, and add another when it paid off.
      </p>
      <h2>How far it got</h2>
      <p>
        2nd out of 3,951 in the NFTE World Series of Innovation. Top 100 in the
        Blue Ocean Competition. Finalist at the Conrad Challenge, the Paradigm
        Challenge and the GENIUS Olympiad. Two newspapers wrote about us.
      </p>
      <p>
        It never ran on a working farm. We had a model, a prototype and a lot of
        pitches, and that&rsquo;s where it stopped, in January 2026.
      </p>
      <p>
        <Out to="https://www.youtube.com/watch?v=HTlI9NxZe-g">
          The pitch video
        </Out>
        , <Out to="https://www.instagram.com/reels/DQyrudzE-D7/">the reel</Out>,
        and the stories in{" "}
        <Out to="https://www.pleasantonweekly.com/technology/2025/12/22/dublin-teen-leads-agriculture-tech-startup/">
          Pleasanton Weekly
        </Out>{" "}
        and{" "}
        <Out to="https://www.independentnews.com/news/dublin_news/startup-company-led-by-students-develops-hydroponics-system-for-small-scale-farms/article_ef16be81-3b20-4c67-8d80-ae59f3b0e4d3.html">
          The Independent
        </Out>
        .
      </p>
      <p className="thanks">
        Terran was Ethan Chen, Rohan Philip, Agastya Sidher and me. The patent
        and the paper belong to the whole SHIELD team, not to Terran.
      </p>
    </>
  ),

  "twenty-squares": (
    <>
      <p>
        I had an 11 by 14 canvas, a roll of tape and a picture of a grid I
        wanted to make one like. Twenty small paintings on one canvas, with
        clean white lines between them. Most of the work was tape.
      </p>
      <h2>Which grid</h2>
      <p>
        I went back and forth on this. Big squares or small ones, thick lines or
        thin. I wanted the same margin on every side and thinner lines in the
        middle, and those two kept fighting each other.
      </p>
      <Plans />
      <h2>Then the canvas had other ideas</h2>
      <p>
        It wasn&rsquo;t exactly 11 by 14. The tape I thought was an inch wide
        was 3.6 cm. So I stopped trusting the labels, measured the space inside
        the margins, 22.6 by 30 cm, and worked it out again from there.
      </p>
      <p>
        Cutting tape in half on the table with a knife didn&rsquo;t work either.
        And my first lines going across came out crooked, because I&rsquo;d
        measured each side from a different starting point.
      </p>
      <h2>Sealing it</h2>
      <p>
        I brushed Mod Podge along the edges so the paint couldn&rsquo;t creep
        under. The tape went a bit bubbly. Then paint, right over everything,
        and then the part you just did.
      </p>
      <Pic
        file="squares.webp"
        alt="Twenty small abstract paintings in a grid, four across and five down, with clean white lines between them"
        w={952}
        h={1254}
      />
    </>
  ),

  "in-gods-country": (
    <>
      <p>
        There&rsquo;s a film about Ye that never came out, shot around the time
        he was making music in Wyoming. I re-edited it. Mine runs 2 hours, 39
        minutes and 3 seconds.
      </p>
      <h2>Staying out of the way</h2>
      <p>
        My rule was to cut very little. It should feel like a film in a cinema,
        about how he works and what he sees, without me standing in front of it.
        So most of what I did is easy to miss: 197 new clips, 1,863 lines of
        subtitles, and a title each time it lands somewhere new.
      </p>
      <p>
        Those are the signs on the road above. Each one stands at the minute its
        title comes up, in the same colour. It starts in Wyoming, goes through
        Chicago, Uganda, Basel and Japan, and keeps coming back.
      </p>
      <h2>45 covers</h2>
      <p>
        The cover took 45 versions. This is the lettering I ended on, cracked
        like an old print.
      </p>
      <Pic
        file="gods-country-lettering.webp"
        alt="In God's Country, in cracked yellow lettering"
        w={1036}
        h={690}
      />
      <p className="thanks">
        A fan edit, not affiliated with Ye. The footage and the music
        aren&rsquo;t mine, so there are no clips from it here.
      </p>
    </>
  ),

  etch: (
    <>
      <p>
        Play a song and a laser draws it, through smoke, onto film. The shutter
        stays open the whole time, so wherever the light lingers it burns in.
      </p>
      <Clip
        file="etch.mp4"
        w={560}
        h={344}
        alt="Rings of orange and blue laser light swaying to music"
      >
        The real one, moving to Out of My Mind.
      </Clip>
      <h2>Who moves what</h2>
      <p>
        Every sound has its own job. A kick sends a fresh pass of light out of
        the red spark. Bass fills the orange. Synths roll waves around the
        rings, and hats lift the blue loops.
      </p>
      <Sounds />
      <p>It sways with the song. It doesn&rsquo;t bounce on every hit.</p>
      <Clip
        file="etch-lights.mp4"
        w={560}
        h={344}
        alt="Six different ways of drawing the light, one after another"
      >
        Six ways to draw it.
      </Clip>
      <p>
        <Out to="https://etch.chat">Play your own song</Out>, then hit develop
        to keep a print.
      </p>
      <Pic
        file="etch-sleeve.webp"
        alt="The etch interface, laid out like a record sleeve"
        w={1200}
        h={675}
      />
      <p className="thanks">
        Made after a photograph of LASERIUM, the laser light show started in
        1973 by Elsa Garmire, Ivan Dryer and Dale Pelton. The light is theirs. A
        fan tribute, not affiliated with Ye or Laserium.
      </p>
    </>
  ),

  celestial: (
    <>
      <p>
        Somewhere on Earth right now there&rsquo;s an aurora. Celestial shows
        you where, along with the last 200 fireballs NASA logged and the space
        station going by. All on one engraved globe.
      </p>
      <Pic
        file="celestial-globe.webp"
        alt="The Celestial globe, engraved in blue with orange fireballs and a green aurora"
        w={800}
        h={993}
      >
        The full globe, on 25 November 2026.
      </Pic>
      <h2>Zoom in</h2>
      <p>
        The streaks are made of letters and numbers, and they&rsquo;re all real.
        A fireball is written in where it fell and how fast. The space station
        is its own catalogue number. The aurora is 557.7 nm, the exact green
        that it is.
      </p>
      <Curtain />
      <Pic
        file="celestial-sprites.webp"
        alt="A fireball, an aurora and the space station drawn in characters"
        w={1372}
        h={1408}
      >
        The real ones, up close.
      </Pic>
      <h2>It&rsquo;s live</h2>
      <p>
        The aurora is NOAA&rsquo;s forecast, the fireballs are from NASA JPL and
        the orbit is from CelesTrak. If one goes down, a saved copy fills in.{" "}
        <Out to="https://celestial-wine.vercel.app">
          See what&rsquo;s up now
        </Out>
        .
      </p>
      <p className="thanks">
        Made with <Out to="https://github.com/KabirKoratkar">Kabir</Out>.
      </p>
    </>
  ),

  "ordinary-days": (
    <>
      <p>
        42 seconds, in the style of Anthropic&rsquo;s launch videos. There was
        no video editor and no AI footage. Opus 5.6 wrote Python, and the Python
        draws every frame.
      </p>
      <h2>A frame is just a number</h2>
      <p>
        Nothing gets dragged around a timeline. You ask the code for frame 24
        and it draws frame 24.
      </p>
      <Formula />
      <h2>Three parts</h2>
      <div className="pair three">
        <Pic
          file="film-questions.webp"
          alt="A frame from the first part"
          w={640}
          h={360}
        >
          Could we stop the storm?
        </Pic>
        <Pic
          file="film-rewind.webp"
          alt="A frame from the rewind"
          w={640}
          h={360}
        >
          Everything runs backwards.
        </Pic>
        <Pic
          file="film-circles.webp"
          alt="A frame from the last part"
          w={640}
          h={360}
        >
          The future gets made on ordinary days.
        </Pic>
      </div>
      <h2>Make your own</h2>
      <p>
        I made this from my phone with way too many prompts. The five that
        matter are in the repo. Run it and you get the film with grey where the
        clips go. Drop your own in and it&rsquo;s yours.
      </p>
      <p className="thanks">
        A fan project. Anthropic didn&rsquo;t make it or endorse it. The clips
        and songs belong to other people and every one is credited in the repo.
        The text started from revids by Hridya Agrawal.
      </p>
    </>
  ),
};
