import { Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Clip, Out, Pic } from "@/components/story-bits";
import s from "./animation-archive.module.css";
import { type Board, Boards, Sounds, Wipe } from "./animation-archive-parts";

const ROUND_ONE: readonly Board[] = [
  {
    file: "ark-paper-f01.webp",
    title: "Table",
    fate: "Cut",
    text: "Rows of films with their names under them, in a new order every day. I built this one first, then took out the names, the rows and the daily shuffle.",
  },
  {
    file: "ark-paper-f06.webp",
    title: "Lifted tile",
    fate: "Built",
    text: "Point at a film and it comes up off the wall and tells you what it is. It’s a rounded black card now, but it’s this idea.",
  },
  {
    file: "ark-paper-a03.webp",
    title: "Year",
    fate: "Built",
    text: "Every film stacked on its decade, so the wall turns into a bar chart made of pictures. It took until the 19th to get this in.",
  },
  {
    file: "ark-paper-g02.webp",
    title: "Title-led",
    fate: "Built",
    text: "The title sits in the light that comes off the film. This is half of the film page.",
  },
  {
    file: "ark-paper-g05.webp",
    title: "Gate and barcode",
    fate: "Built",
    text: "The other half. The whole film squashed into one strip of colour, and you drag along it to move through the film.",
  },
  {
    file: "ark-paper-f02.webp",
    title: "Field",
    fate: "Not built",
    text: "3,104 films at once, each one just a chip of its main colour. That count’s a placeholder. The site has 100.",
  },
  {
    file: "ark-paper-g07.webp",
    title: "Colour field",
    fate: "Not built",
    text: "The whole room painted the film’s colour.",
  },
  {
    file: "ark-paper-n03.webp",
    title: "Threads",
    fate: "Not built",
    text: "One film in the middle with strips of related ones growing out of it. Night, fog, cut-out, animals.",
  },
  {
    file: "ark-paper-w01.webp",
    title: "Zoetrope",
    fate: "Not built",
    text: "One film as a ring you spin, at 12 frames a second.",
  },
  {
    file: "ark-paper-w06.webp",
    title: "Radio dial",
    fate: "Not built",
    text: "Turn the knob to tune through the decades.",
  },
];

const ROUND_TWO: readonly Board[] = [
  {
    file: "ark-paper-r1.webp",
    title: "Gather",
    fate: "Built",
    text: "Pick a key and the wall hangs as blocks, each wired to its mark in the tray.",
  },
  {
    file: "ark-paper-ga1.webp",
    title: "Point at a block",
    fate: "Built",
    text: "The first version only lit up from the tray. This board makes it work from the block’s end too.",
  },
  {
    file: "ark-paper-r2.webp",
    title: "Open",
    fate: "Not built",
    text: "Click a decade and its films fan out of the dock, one spoke for each year.",
  },
  {
    file: "ark-paper-r3.webp",
    title: "Kin",
    fate: "Not built",
    text: "Hover a film and the ones that look like it step out of the wall, with the reason on the line: same ink, same light, same material.",
  },
  {
    file: "ark-paper-r5.webp",
    title: "Pull back",
    fate: "Not built",
    text: "Zoom all the way out and the whole Ark is one disc.",
  },
];

export default function Story() {
  return (
    <>
      <p>
        Ark is one wall of 100 hand-made animated films. No titles, no menu,
        just pictures in all different sizes. Point at one and it lifts up.
        Click it and you get the film.
      </p>
      <p>
        The idea started with{" "}
        <Out to="https://animation-archive.aaren.blog/">
          Aaren&rsquo;s animation archive
        </Out>
        , which is where I set the bar for what gets in. It&rsquo;s named after
        Noah&rsquo;s.
      </p>
      <Facts
        rows={[
          ["On the wall", "100 films, 1926 to 2025"],
          ["From", "22 countries, some of them gone now"],
          ["Designed in", "Paper, 83 ideas in round one"],
          ["Built with", "Next.js, React, TypeScript"],
          ["Pictures", "9 stills a film, no video on the wall"],
          ["Sound", "Made in code, no audio files"],
        ]}
      />

      <Entry when="16 Dec 2026" title="83 ideas before any code">
        <p>
          I designed it in Paper first. Round one was 83 boards, and every board
          is one idea with a code on it: G for one film on its own, F for the
          whole archive at once, A for ways to sort it, W for the wild ones. The
          rule on the first page was to judge the idea and not the polish, and
          leave with one of each.
        </p>
        <Boards boards={ROUND_ONE}>
          Ten of the 83, and what happened to them. The films in these are
          stand-ins, mostly stills from Aaren&rsquo;s archive.
        </Boards>
      </Entry>

      <Entry when="16 Dec" title="68 fonts, then 40, then 8, then 1">
        <p>
          The type got its own rounds. First six full looks on the same film.
          Then 68 single fonts, for titles, text and numbers. Then 40 more, all
          old italics, book faces and typewriters. Then eight full sets with
          only the type changing.
        </p>
        <Versions
          ratio="1272 / 560"
          alt="The same film card in a different set of fonts"
          shots={[
            {
              file: "ark-type-all-fell.webp",
              when: "All Fell",
              text: "One old printing family for everything. The small text gets rough.",
            },
            {
              file: "ark-type-garamond.webp",
              when: "Garamond",
              text: "The safe one. It covers every alphabet and has less character.",
            },
            {
              file: "ark-type-spline.webp",
              when: "Spline",
              text: "Old print for the films, a modern mono for the machine parts.",
            },
            {
              file: "ark-type-caslon.webp",
              when: "Caslon",
              text: "The one from old playbills.",
            },
            {
              file: "ark-type-cardo.webp",
              when: "Cardo",
              text: "Reads like a museum catalogue.",
            },
            {
              file: "ark-type-vollkorn.webp",
              when: "Vollkorn",
              text: "The only set where Russian titles don’t need a second font.",
            },
            {
              file: "ark-type-canon.webp",
              when: "Canon",
              text: "The biggest, most dramatic cut of Fell.",
            },
            {
              file: "ark-type-fell.webp",
              when: "Picked",
              text: "Fell Press. IM Fell English for titles, Crimson Pro to read, Courier Prime for facts, Doto for numbers.",
            },
          ]}
        >
          Hedgehog in the Fog, Yuri Norstein, 1975.
        </Versions>
        <p>
          That Russian line caught me out later. Fell has no Cyrillic, so it
          should fall back to EB Garamond. Next.js quietly adds its own copy of
          Times ahead of that, and Times kept winning until I turned it off.
        </p>
      </Entry>

      <Entry when="16 Dec, 19:28" title="Paper against the real thing">
        <p>
          First commit at 19:05. By 19:28 the Table board was a real page with
          33 films on it. Slide across to see how close it landed.
        </p>
        <Wipe
          paper="ark-paper-f01.webp"
          built="ark-built-old.webp"
          alt="The table of films"
        >
          It was still called Frame by Frame then.
        </Wipe>
        <p>Then I used it, and a lot of what was on the boards came out.</p>
        <Pic
          file="ark-hover-develop.webp"
          w={1240}
          h={249}
          alt="Four steps of a frame arriving: big dots, smaller dots, square pixels, then sharp"
        >
          Develop, my pick out of seven hovers. The frame turns up as lights,
          then pixels, then sharp, in a third of a second. It was in at 19:18
          and out at 19:36.
        </Pic>
        <Pic
          file="ark-hover-riffle.webp"
          w={1240}
          h={249}
          alt="Four stills from one film, flicked through in order"
        >
          Riffle, further down the same board. Hold still and it flicks through
          the film like a flipbook. This is the one the wall does now. Stills
          from The Metamorphosis of Mr. Samsa, Caroline Leaf, 1977.
        </Pic>
      </Entry>

      <Entry when="16 Dec, 19:36" title="Take the words out">
        <p>
          The new wall had no text at all. Some films got a huge piece of the
          screen and some got a corner. The filters turned into five little
          drawings. The name changed to Ark in the same commit.
        </p>
        <Versions
          ratio="1200 / 750"
          alt="The site"
          shots={[
            {
              file: "ark-built-old.webp",
              when: "19:28",
              text: "33 films in rows, with names.",
            },
            {
              file: "ark-built-wall.webp",
              when: "19:36",
              text: "No words, and the films come in all sizes.",
            },
            {
              file: "ark-built-card.webp",
              when: "19:45",
              text: "The wall blurs and the film comes up on a black card. This one’s Fantasmagorie, Émile Cohl, 1908.",
            },
            {
              file: "ark-built-films.webp",
              when: "20:28",
              text: "The stand-ins are gone and the first 100 real films are in.",
            },
            {
              file: "ark-built-gather.webp",
              when: "Sat 14:46",
              text: "Gather, with the 1970s lit up.",
            },
          ]}
        />
        <Commits slug="animation-archive">
          All 18 commits. The first 12 fit in 104 minutes, and then it sat for
          three days.
        </Commits>
        <p>Three things that broke that night:</p>
        <ul className={s.list}>
          <li>
            The bar at the bottom is{" "}
            <Out to="https://github.com/tomacco/amazing-glass">
              amazing-glass
            </Out>
            , and it really bends the page behind it. Put any fade or blur on
            the box around it and it goes blind. It only bends in Chrome.
            Everywhere else gets frosted glass.
          </li>
          <li>
            Films kept lifting when I was only passing over them. Now it checks
            how fast you&rsquo;re going, and crossing a film doesn&rsquo;t
            count.
          </li>
          <li>
            Filtering made the whole wall blink black. Old films fade out now
            while the new ones fly in.
          </li>
        </ul>
      </Entry>

      <Entry when="16 Dec, 19:52" title="The film page">
        <Pic
          file="ark-built-film.webp"
          w={1200}
          h={750}
          alt="A film page: the picture on the left with its colours glowing into the page, the title, the facts and a strip of colour under it"
        >
          Colour Flight, Len Lye, 1938. Painted and stencilled straight onto the
          film.
        </Pic>
        <p>
          The films stream from the Internet Archive, and only on this page. I
          didn&rsquo;t want their player on it, so every control is mine.
          There&rsquo;s a catch though. A browser will play a video from someone
          else&rsquo;s server, but it won&rsquo;t let you read the colours out
          of it. So the glow, the palette and the strip all come from the nine
          stills. Each still gets cut into slices, and each slice becomes a
          block of colour.
        </p>
      </Entry>

      <Entry when="19 Dec, 14:19" title="Gather">
        <p>
          Three days later I went back to Paper with a reel called Saved Index,
          by @theblondecadio. It sorts one pile of pictures lots of ways and
          never leaves the page. Round two was what Ark could take from it.
        </p>
        <Boards boards={ROUND_TWO}>
          Five of the boards from the second round.
        </Boards>
        <Wipe
          paper="ark-paper-r1.webp"
          built="ark-built-gather.webp"
          alt="Gather, by year"
        >
          The 1970s, on Paper with 87 stand-ins and on the site with the real
          films.
        </Wipe>
        <p>
          The lines got a whole board of rules. A line leaves the tray going
          straight up and lands square on its block. It never crosses a picture.
          Blocks hang in the same order as the marks, so two lines can&rsquo;t
          cross either. And nothing&rsquo;s drawn in place: every line is worked
          out from where its two ends are on the screen, so it holds on while
          the tiles are still flying.
        </p>
        <p>
          The tiles land in 540 ms. Then the lines draw outward from the middle,
          18 ms apart. Switch keys and the old ones reel back into the tray
          first, so it reads as one move and not a blink. That&rsquo;s the thing
          at the top of this page.
        </p>
      </Entry>

      <Entry when="19 Dec, 18:26" title="Then I wanted it to click">
        <p>
          There isn&rsquo;t a single sound file in Ark. Every sound is a few
          milliseconds of noise pushed through a narrow filter, made when you
          press. The tray climbs in pitch from left to right, and no two clicks
          come out quite the same.
        </p>
        <Sounds />
        <p>
          The first version had a low thump under the keys and 14 taps when the
          tiles landed. Thirteen minutes later the thumps were gone and it was
          four taps.
        </p>
        <Clip
          file="ark-sound.mp4"
          w={1280}
          h={720}
          loud
          alt="A cursor moving over the Ark wall, sorting it by year and then by colour, with clicks"
        >
          The site with its sound on. In my first go at this video the clicks
          were 5 dB louder than on the site and sounded harsh, so now it logs
          every sound with its time and plays them back at the site&rsquo;s own
          level.
        </Clip>
      </Entry>

      <Entry title="Where it is now">
        <p>
          It isn&rsquo;t public yet. These films belong to the people who made
          them, and most of them still need their rights checked first. The fan,
          the look-alikes and the disc are still on Paper.
        </p>
      </Entry>
    </>
  );
}
