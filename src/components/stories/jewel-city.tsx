import { Towers } from "@/components/drawings";
import { Bars, Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Out } from "@/components/story-bits";
import { MapFit, PressE, SameCamera } from "./jewel-city-parts";

export default function Story() {
  return (
    <>
      <p>
        In 1915 San Francisco put on a world&rsquo;s fair where the Marina is
        now. Palaces, courts, a 435-foot tower hung with 102,000 cut-glass
        jewels, and 48 searchlights pointed at the fog. Then it came down. One
        building is still there.
      </p>
      <p>
        Jewel City puts the rest back, in your browser, on the same ground. You
        can walk it, fly over it, and press one key to swap it for today&rsquo;s
        streets. The hard part is that nobody left a 3D model. They left maps,
        guidebooks and tinted pictures.
      </p>
      <Facts
        rows={[
          ["made with", "three.js, React Three Fiber, Next"],
          ["built from", "24 books, maps and guides"],
          ["first commit to last", "28 and a half hours"],
          ["jewels on the tower", "102,000"],
        ]}
      />
      <Commits slug="jewel-city" />

      <Entry when="Sun 13 Dec, 10:25" title="Books before buildings">
        <p>
          Nothing 3D happened for the first hour. First came a file of facts,
          and every number in it carries the quote it came from. Which is how
          you find out that the books don&rsquo;t agree. How tall was the tower?
          Depends who you read.
        </p>
        <Towers />
        <p>
          The file keeps every version and says which one it used. Same with the
          jewels, where the counts run from 50,000 to 130,000. This one hangs
          102,000, the number in the official history.
        </p>
      </Entry>

      <Entry when="Sun 10:57" title="Pinning down a 1915 map">
        <p>
          There&rsquo;s a government map from 1915 with the whole fair printed
          on it as solid black shapes. To use it, you have to know where each
          pixel is in real life. Luckily a lot of those streets are still there.
        </p>
        <p>
          So today&rsquo;s street lines get slid over the old map until they
          drop into its white gaps. That gives 12 street corners. I added four
          more points by hand, three piers and the building that survived. Then
          a homography, the same maths that flattens a photo of a page, finds
          the one stretch and tilt that fits all 16 best.
        </p>
        <MapFit />
        <p>
          It&rsquo;s 19.4 metres out on average, about the length of a cricket
          pitch. A bendier fit did better on paper, but it bent the palace walls
          too, so it lost. And ink spreads: a lot of the palaces came out about
          30% too big. So the map says where, and a book from 1915 says how big.
        </p>
      </Entry>

      <Entry when="Sun 11:38" title="A tower, badly">
        <p>
          The first tower had round tiers stacked up like a cake. The real one
          went up in square, open ones with columns. That got fixed in 26
          minutes. The Palace of Fine Arts was a pink wall for ten hours.
        </p>
        <SameCamera />
        <p>
          The jewels were the fun bit. Each one is four little triangles on a
          wire, and all of them are drawn in one go. Each swings on its own time
          and flashes when it catches the sun. Far away ones would shrink to
          nothing and flicker, so they&rsquo;re kept just over a pixel wide and
          dimmed to match. The books list the colours. The mix is a guess.
        </p>
      </Entry>

      <Entry when="Sun 13:03" title="Can I not walk around?">
        <p>
          That&rsquo;s what I asked, more or less word for word. Up to then it
          was a very nice picture.
        </p>
        <p>
          Walking was in by lunch. Bumping into things took until the evening,
          and before that I could walk straight through the Tower of Jewels. The
          fix was to stop guessing with boxes and use the building itself:
          everything between your shins and the top of your head gets stamped
          onto a grid of half-metre squares. Columns stop you, arches
          don&rsquo;t.
        </p>
        <p>
          Then it broke again, because the grid was being saved before the city
          had loaded. A perfect map of nothing.
        </p>
      </Entry>

      <Entry when="Sun 13:32" title="Press E">
        <p>
          This is the whole idea. Both cities are loaded at once, standing in
          the same place. When you press E, one number goes from 0 to 1, and
          every corner of every building checks how far it is from your feet.
          Close ones move first. So the fair sinks in a wave, and the Marina
          comes up behind it.
        </p>
        <PressE />
        <p>
          The 2026 side is real building footprints and real street lines, from
          an open map. Each footprint grows into a Marina house.
        </p>
      </Entry>

      <Entry when="Sun evening" title="Still a tech demo">
        <p>
          I played it properly. The light was great. Everything else had to go
          &ldquo;from &lsquo;tech demo&rsquo; to &lsquo;I can&rsquo;t believe
          this runs in a browser.&rsquo;&rdquo;
        </p>
        <p>
          So by the end of the night it had a bay, fog, a skyline, real stone, a
          proper character in 1915 clothes, 3,000 people to walk past, and that
          Palace of Fine Arts. It had also got slow. The soft shadows in the
          corners turned out to be drawing the whole city two extra times, every
          frame.
        </p>
      </Entry>

      <Entry when="Mon 14 Dec, 09:55" title="Superman, not backstroke">
        <p>
          By morning you could go inside: Ford&rsquo;s assembly line, the art
          galleries, the glass dome of the Palace of Horticulture. You could fly
          too, except it looked like backstroke. I asked for something closer to
          Superman, and there&rsquo;s a commit that says so.
        </p>
      </Entry>

      <Entry when="Mon 11:55" title="The pictures that didn&rsquo;t match">
        <p>
          For the video I wanted 1915 pictures next to the rebuild, same view. I
          called it the most important part. Six pairs got scored blind, by an
          AI judge, and anything under 8.5 was out.
        </p>
        <Bars
          label="how close the rebuild is to the 1915 picture, out of 10"
          max={10}
          rows={[
            { name: "tower, day", value: 5.5, tone: "bad" },
            { name: "tower, night", value: 3.5, tone: "bad" },
            { name: "Fine Arts", value: 3.5, tone: "bad" },
            { name: "Horticulture", value: 2.5, tone: "bad" },
            { name: "big court", value: 2, tone: "bad" },
            { name: "fountain", value: 1.5, tone: "bad" },
          ]}
        >
          All six were out.
        </Bars>
        <Versions
          ratio="1932 / 540"
          alt="A 1915 picture beside the rebuild"
          shots={[
            {
              file: "jewel-city-pair-horticulture.webp",
              when: "2.5",
              text: "That's a different side of the building.",
            },
            {
              file: "jewel-city-pair-pofa.webp",
              when: "3.5",
              text: "My dome is a tall melon. Theirs is low and smooth.",
            },
            {
              file: "jewel-city-pair-tower_night.webp",
              when: "3.5 too",
              text: "Wrong spot. The 1915 view looks down over red roofs.",
            },
            {
              file: "jewel-city-pair-tower_day.webp",
              when: "5.5",
              text: "Close. But the tower's too small, and it's missing the statues on its corners.",
            },
          ]}
        >
          1915 on the left, mine on the right.
        </Versions>
        <p>
          So the layout comes from a real map and the big sizes from a real
          book. The carving, the statues and the exact views aren&rsquo;t there
          yet.
        </p>
      </Entry>

      <Entry when="Mon 14:58" title="What&rsquo;s still missing">
        <p>
          The Zone, the fair&rsquo;s amusement strip, isn&rsquo;t built. 42 of
          the 56 shapes on the map don&rsquo;t have a name yet. And most of the
          insides are my best reading of a paragraph in a guidebook.
        </p>
        <p>
          The Palace of Fine Arts is the one that stayed. Except it was pulled
          down in 1964 and poured again in concrete, so even the real one is a
          rebuild.{" "}
          <Out to="https://jewelcity.nithinaruswamy.com">Go for a walk</Out>,
          find it, and press E. It&rsquo;s the only thing that doesn&rsquo;t
          sink.
        </p>
      </Entry>
      <p className="thanks">
        1915 pictures from Colortypes of the Panama-Pacific International
        Exposition (Robert A. Reid, 1915), scanned by the Internet Archive. Old
        maps from the US Geological Survey and the Museum of the City of San
        Francisco. 2026 buildings and streets from the Overture Maps Foundation,
        with OpenStreetMap data (ODbL). Palace of Fine Arts history from
        Wikipedia contributors (CC BY-SA 4.0).
      </p>
    </>
  );
}
