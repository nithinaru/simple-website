import { Bars, Entry, Facts, Versions } from "@/components/notebook";
import css from "./lost-house.module.css";
import { Flights, Funnel, RuledOut } from "./lost-house-parts";

export default function Story() {
  return (
    <>
      <p>
        See the small dark square between the lines? That&rsquo;s a cellar hole,
        the stone pit that sat under a farmhouse. The lines are the walls of its
        fields. A map from 1892 has two houses drawn there. By 1953
        they&rsquo;re gone from the map, and today it&rsquo;s trees.
      </p>
      <p>
        So how do you find a hole in the ground, under a forest, from a desk?
        You don&rsquo;t look for the house. You look for the two shapes nature
        is bad at: a straight line and a square.
      </p>
      <Facts
        rows={[
          ["searched", "about 100 square km"],
          ["stone walls in it", "149 km"],
          ["machine learning", "none, plain image maths"],
          ["time", "one evening"],
        ]}
      />

      <Entry when="Wed 16 Dec, 17:08" title="Picking a forest">
        <p>
          The hills of eastern Connecticut are full of farms people walked away
          from in the 1800s. The fields grew back into woods and the walls
          stayed. Eight regions got a score out of 35, places like English
          woodland and Virginia&rsquo;s Civil War ground. This one came first
          with 30.
        </p>
        <p>
          It also helps that the state flew a laser over all of it and gives the
          result away for free.
        </p>
      </Entry>

      <Entry when="17:40" title="Deleting the trees">
        <p>
          A plane fires laser pulses at a forest. Most hit leaves. Some slip
          through and hit dirt. Keep only the ones that hit dirt and you get the
          ground with no trees on it. The state had already done that part, so I
          started from its finished height map, with one height for every half
          metre.
        </p>
        <p>
          The problem is a height map looks like grey fog. A wall is knee high
          and the hill it&rsquo;s on is not, so the hill wins. You have to light
          it.
        </p>
        <div className={css.square}>
          <Versions
            ratio="1"
            alt="A made-up field with walls and two pits"
            shots={[
              {
                file: "lost-house-light-1.webp",
                when: "height",
                text: "Just height. The walls are in here, good luck.",
              },
              {
                file: "lost-house-light-2.webp",
                when: "one sun",
                text: "A low sun from one side. Walls that point at the sun go faint.",
              },
              {
                file: "lost-house-light-3.webp",
                when: "16 suns",
                text: "So average sixteen suns, one from every direction.",
              },
              {
                file: "lost-house-light-4.webp",
                when: "sky",
                text: "How much sky each spot can see. Holes go black.",
              },
              {
                file: "lost-house-light-5.webp",
                when: "mixed",
                text: "All of it blended, in old map ink.",
              },
            ]}
          >
            This is made-up terrain, run through the project&rsquo;s real code.
          </Versions>
        </div>
      </Entry>

      <Entry when="17:41" title="Old map or blueprint">
        <p>
          Same ground, three looks. I picked the old surveyor&rsquo;s map and
          dropped the rest.
        </p>
        <div className={css.square}>
          <Versions
            ratio="1"
            alt="A test spot in the laser scan"
            shots={[
              {
                file: "lost-house-look-survey.webp",
                when: "survey map",
                text: "The one that stayed.",
              },
              {
                file: "lost-house-look-cyanotype.webp",
                when: "blueprint",
                text: "Dropped.",
              },
              {
                file: "lost-house-look-charcoal.webp",
                when: "charcoal",
                text: "Dropped too. Orange is what the script thinks it found.",
              },
            ]}
          >
            A different farm from the test area, not the house.
          </Versions>
        </div>
      </Entry>

      <Entry when="17:53" title="The first try found farms everywhere">
        <p>
          The first test covered nine square km and came back with 74 little
          villages. There were not 74 little villages. Streams leave long thin
          ridges, boulders leave pits, and the script believed all of it.
        </p>
        <Bars
          label="little villages found in the same nine square km"
          rows={[
            { name: "first try", value: 74, tone: "bad" },
            { name: "stricter", value: 3, tone: "main" },
          ]}
        >
          Pits went from 466 to 68, and walls from 36.6 km to 13.2.
        </Bars>
        <p>So it got a lot pickier:</p>
        <p>
          A wall has to stand at least 5 to 8 cm above the ground around it, run
          for 25 metres, and be under 3.5 metres wide. Then it&rsquo;s thinned
          to a single line and only the straight parts count. That&rsquo;s a
          Hough transform, an old trick for finding straight lines in pictures,
          and it&rsquo;s what got rid of the streams.
        </p>
        <p>
          A pit has to be at least 70 cm deep, roughly square, and the size of a
          room, between 12 and 150 square metres. If there&rsquo;s a lump in the
          middle it gets a bonus, because that could be a fallen chimney.
        </p>
      </Entry>

      <Entry when="18:06" title="Marking its homework">
        <p>
          I went through the 12 test hits by eye. Five looked right. The mills
          were the funny ones: the script called anything lumpy near water a
          mill. So I asked for a real dam test. Now a dam has to be straight,
          cross the stream, step up at least 30 cm, and have flat ground behind
          it where a pond would&rsquo;ve been.
        </p>
        <p>
          The fake mills disappeared, and it still found an old pond dam that
          really is one.
        </p>
      </Entry>

      <Entry when="18:25" title="Then the whole forest">
        <p>
          The full scan took about 15 minutes. Every spot got a score: walls,
          pits, how square, how deep, an old road, other farms close by. Then it
          kept losing them.
        </p>
        <Funnel />
        <p>
          The score only decides what I look at first. It never decides
          what&rsquo;s real.
        </p>
        <RuledOut />
      </Entry>

      <Entry when="19:06" title="The one that fooled me">
        <p>
          My favourite was a different one. Two walled lanes cross, and the
          cellar sits right on the corner. Then came the boring check, does
          anyone already know about it, and somebody did. It was already on a
          map.
        </p>
        <p>
          So it&rsquo;s real, it just isn&rsquo;t lost. At least the method
          works.
        </p>
      </Entry>

      <Entry when="19:16" title="Spot number four">
        <p>
          So I went to number four. The state flew its laser in 2016 and again
          in 2023, which makes an easy lie detector: a real hole should be there
          both times.
        </p>
        <Flights />
        <p>
          The old records line up too. Two houses on the 1892 map, though the
          marks don&rsquo;t sit exactly on the pit. Already overgrown in a 1934
          air photo. Gone from the 1953 map.
        </p>
      </Entry>

      <Entry title="What I can&rsquo;t tell you">
        <p>
          Nobody has visited. Not me, not anyone for this project. So this is a
          very good candidate, and it stays one until somebody stands next to
          it. I also can&rsquo;t say who lived there, or when it was built.
          Houses on an 1892 map is all I&rsquo;ve got.
        </p>
        <p>
          And I&rsquo;m not saying where. Old sites get dug up. It&rsquo;s in a
          state forest in eastern Connecticut, and that&rsquo;s the whole clue.
        </p>
      </Entry>
      <p className="thanks">
        Laser scans and air photos from CT ECO, UConn and CT DEEP. Old maps from
        USGS. Roads and trails from OpenStreetMap contributors (ODbL) and the US
        Census. Shading uses rvt-py.
      </p>
    </>
  );
}
