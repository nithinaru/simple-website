import { useEffect, useRef } from "react";
import { Layers } from "@/components/toys/layers";
import { still } from "@/components/toys/use-frame";

/*
 * what each project's page says under its toy. short on purpose: the toy does
 * the explaining, and the numbers all come from the project's own repo.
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

export const STORIES: Record<string, React.ReactNode> = {
  lidcordion: (
    <>
      <p>
        Your MacBook has a hidden sensor that knows how far open the lid is.
        lidcordion turns that into an accordion. The lid is the bellows and the
        keyboard is the keys.
      </p>
      <Clip
        file="lidcordion.mp4"
        w={400}
        h={500}
        alt="A MacBook held sideways and played like an accordion"
      >
        The real one, held sideways. One hand pumps, the other plays.
      </Clip>
      <h2>How it works</h2>
      <p>
        It reads the lid angle straight from the Mac&rsquo;s motion chip and
        turns how fast the lid is moving into air. Pump harder and it plays
        louder. Stop, and it stops. The notes are recordings of a real Hohner
        button accordion.
      </p>
      <h2>Try a song</h2>
      <p>
        On the real app, tap V for a C chord, then play this while you pump:
      </p>
      <p className="keys-line">H H J K K J H G F F G H H G G</p>
      <p>That&rsquo;s Ode to Joy.</p>
      <h2>Run it</h2>
      <pre>{`git clone https://github.com/nithinaru/lidcordion
cd lidcordion
./run.sh`}</pre>
      <p>
        You need macOS 14 or newer and a MacBook with the sensor, which most
        recent ones have. The part that reads the lid is about 40 lines, so take
        it and make something else.
      </p>
      <p className="thanks">
        Accordion recorded by Jeff Stauffer, sound bank by michael02022 with
        Piotr Barz for FreePats, public domain. The sound on this page is a
        rough stand-in made in your browser.
      </p>
    </>
  ),

  "db-cooper": (
    <>
      <p>
        In 1971 a man known as D.B. Cooper jumped out of a plane over Washington
        with the ransom money, at night, and was never found. I had Claude Opus
        5.6 simulate that jump 2,000,000 times, with that night&rsquo;s winds
        and the real terrain.
      </p>
      <h2>What came out</h2>
      <p>
        Half of all the jumps land in one shape, 18 miles long and 4.5 miles
        wide, near Battle Ground, Washington. The blue box on the map is the
        likeliest square mile.
      </p>
      <p>
        Some of the money turned up at Tena Bar in 1980. In 93% of the jumps, no
        river could have carried it there.
      </p>
      <h2>How sure is it</h2>
      <p>
        Not very, about the exact spot. That best square mile still only holds
        about 1.3% of the jumps, and one minute of error in the jump time moves
        it about 3.5 miles. Nobody knows if or when he pulled the chute, so that
        part is a guess and it&rsquo;s marked as one.
      </p>
      <p>
        I locked the pass marks before the first real run. The test was a 3 mile
        circle that had to hold 30% of the landings. It got 25%. The 18 mile
        shape came after, from the same landings.
      </p>
      <p>
        It&rsquo;s also private land with homes on it. Please don&rsquo;t go
        digging.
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
        hole, the stone-lined pit under an old farmhouse. The thin lines are the
        stone walls of its fields. A map from 1892 has two houses drawn there.
        Today it&rsquo;s trees.
      </p>
      <h2>Why lasers</h2>
      <p>
        A plane flies over with a laser scanner. Some of the light slips between
        the leaves and hits the ground, so you can delete the forest and look at
        what&rsquo;s under it. Connecticut scanned the whole state in 2023 and
        gives it away for free.
      </p>
      <h2>Most of them were nothing</h2>
      <p>
        I scanned about 100 square km. Under it were 149 km of stone walls and
        61 spots that looked right. Then came the stream banks, the boulder
        fields, an old railbed, and somebody&rsquo;s garden.
      </p>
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
      <h2>The one that&rsquo;s real</h2>
      <p>
        Two houses on the 1892 map, gone by 1953. The pit shows in two separate
        laser flights, 2016 and 2023. No road or trail within 400 metres, and
        not on any register I could find.
      </p>
      <p>
        I haven&rsquo;t been, so I can&rsquo;t tell you what it looks like on
        the ground. And I&rsquo;m keeping the place private, because old sites
        get dug up. All I&rsquo;ll say is it&rsquo;s in a state forest in
        eastern Connecticut.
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
        In 1915 San Francisco built a city of palaces on the mud flats by the
        Golden Gate. It had a 435 foot tower hung with 102,000 cut-glass jewels
        and 48 searchlights that lit the fog. Almost 19 million people walked
        through it. Ten months later it came down.
      </p>
      <p>Jewel City puts it back. You can walk around in it.</p>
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
        used 24 sources. Every palace was traced off the 1915 map and pinned to
        street corners that still exist, and every number on screen goes back to
        a quote with a page.
      </p>
      <Pic
        file="jewel-process.webp"
        alt="A 1915 map, pinned to today's streets, then raised into 3D"
        w={1400}
        h={282}
      />
      <p>
        The books don&rsquo;t always agree. The tower is 432, 433 or 435 feet
        depending on who you read, so the file keeps every version and says
        which one it uses.
      </p>
      <h2>The one that stayed</h2>
      <p>
        The Palace of Fine Arts was meant to come down with the rest. San
        Francisco wouldn&rsquo;t let it. In the 1960s it was stripped to its
        steel and recast in concrete, and it&rsquo;s still there.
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

  understudy: (
    <>
      <p>
        An understudy learns the role by watching the lead. Here the lead is a
        person Runway made up, and the understudy is a robot arm. You type one
        sentence, like &ldquo;put the red block in the bowl&rdquo;, and out
        comes an arm that can do it.
      </p>
      <h2>Not every clip counts</h2>
      <p>
        AI video gets physics wrong. So before the robot sees a clip, 21 checks
        decide if it&rsquo;s worth learning from. The two you just played by are
        real ones: lift at least 3 cm, carry at least 5.
      </p>
      <div className="pair">
        <Pic
          file="understudy-no.webp"
          alt="A hand holding a red block beside a bowl"
          w={450}
          h={254}
        >
          Thrown out. &ldquo;A second red block appears on 63 frames.&rdquo;
        </Pic>
        <Pic
          file="understudy-yes.webp"
          alt="A hand letting go of a red block inside a bowl"
          w={450}
          h={254}
        >
          Kept.
        </Pic>
      </div>
      <Clip
        file="understudy-tracking.mp4"
        w={480}
        h={270}
        alt="A hand carrying a block, with its joints and path drawn on"
      >
        The hand is tracked in every frame. The 3 cm block is the ruler.
      </Clip>
      <h2>Then the arm goes on</h2>
      <Clip
        file="understudy.mp4"
        w={480}
        h={270}
        alt="A simulated robot arm putting a red block in a bowl"
      >
        The trained arm, from a start it had never seen.
      </Clip>
      <p>
        It got the block in the bowl 43 times out of 50. A perfect scripted
        operator got 44. The same model with no training got 0. All of this is
        in simulation; it hasn&rsquo;t run on a real arm.
      </p>
      <p>It won 1st place at the Runway API Hackathon in San Francisco.</p>
      <p className="thanks">
        Built with{" "}
        <Out to="https://github.com/PranavAchar01">PranavAchar01</Out>. Uses
        Runway, MediaPipe, MuJoCo, LeRobot and SmolVLA.
      </p>
    </>
  ),

  "good-company": (
    <>
      <p>
        Tell your agent you&rsquo;re free. It finds people worth meeting, and
        their agents agree on a time, a place and a price. You never join a
        group chat, and your private details never leave your own agent.
      </p>
      <h2>Maya&rsquo;s secret</h2>
      <p>
        In our demo, Maya is paying off student loans and has to keep dinner
        under $25. Her agent knows that. The chief, the agent that plans the
        night, only ever hears &ldquo;DECLINE: budget&rdquo;. It isn&rsquo;t
        allowed to hear more, because the API rejects reasons written in plain
        words.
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
        We gave the same task to one agent holding everyone&rsquo;s details. It
        could read all 5 private facts. Our chief could read none, and it only
        took one extra round to agree.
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
      <h2>What the sound does</h2>
      <p>
        A kick sends a fresh pass of light out of the red spark. Bass fills the
        orange body. Synths roll silky waves around the rings, and hats lift the
        blue loops. The whole thing sways with the song instead of bouncing on
        every hit.
      </p>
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
        station going by, all on one engraved globe.
      </p>
      <Pic
        file="celestial-globe.webp"
        alt="The Celestial globe, engraved in blue with orange fireballs and a green aurora"
        w={800}
        h={993}
      >
        The full globe, on 25 November 2026.
      </Pic>
      <h2>Read the small print</h2>
      <p>
        The streaks are made of characters, and the characters are real data:
        where a fireball fell and how fast, the exact green of an aurora (557.7
        nm), the space station&rsquo;s catalogue number.
      </p>
      <Pic
        file="celestial-sprites.webp"
        alt="A fireball, an aurora and the space station drawn in characters"
        w={1372}
        h={1408}
      />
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
        A 42 second film in the style of Anthropic&rsquo;s launch videos. No
        video editor and no AI footage. Opus 5.6 wrote Python, and the Python
        draws every frame.
      </p>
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
