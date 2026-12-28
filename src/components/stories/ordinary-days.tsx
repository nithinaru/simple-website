import { Bars, Entry, Facts, Lines, Versions } from "@/components/notebook";
import { Out } from "@/components/story-bits";
import { LOUD } from "./ordinary-days-data";
import { Cuts, Rewind } from "./ordinary-days-parts";

export default function Story() {
  return (
    <>
      <p>
        This is a 42 second film about questions people ask, in the style of
        Anthropic&rsquo;s launch videos. It&rsquo;s a fan project. They
        didn&rsquo;t make it or endorse it, and none of their footage, letters
        or music is in it.
      </p>
      <p>
        The strange part is how it was edited, because it wasn&rsquo;t. There
        was no video editor. The clips are real footage and real photos, and a
        Python program decides everything that happens to them: when they cut,
        their colour, their grain, the words, the sound. I made it from my
        phone, with way too many prompts, and Opus 5.6 wrote the code.
      </p>
      <Facts
        rows={[
          ["put together by", "Python, OpenCV, NumPy"],
          ["finished film", "1,063 frames at 25 a second"],
          ["clips from", "Mixkit, Pexels, NASA, Prelinger"],
          ["versions", "6, by the file dates in one day"],
        ]}
      />

      <Entry title="A frame is a question you ask the code">
        <p>
          Normally you drag clips along a timeline. Here you ask for a number.
          Type <code>python film/main.py still 440</code> and you get frame 440
          and nothing else. The code doesn&rsquo;t need to know what frame 439
          looked like.
        </p>
        <p>
          The shots aren&rsquo;t timed in seconds either. They&rsquo;re timed in
          beats. One beat of the first song is 0.62 seconds, so a shot just says
          &ldquo;start on beat 5, leave on beat 7&rdquo; and it can&rsquo;t miss
          the music.
        </p>
      </Entry>

      <Entry when="Cut 1" title="It started with butterflies">
        <p>
          The first cut was all still pictures. Wings snipped out of free-to-use
          photos, a piano score the code made up, 48 seconds long. It asked big
          poetic things, like could we read the unreadable.
        </p>
        <p>
          Five more cuts followed, all with files dated the same day. This is
          the same moment in each one.
        </p>
        <Cuts />
      </Entry>

      <Entry when="Cut 2" title="Everything round sits on one curve">
        <p>
          Cut 2 is where real footage and real songs came in, and the pace went
          with them.
        </p>
        <Bars
          label="Hard cuts in each version, counted by a script, so give or take"
          rows={[
            { name: "Cut 1", value: 31 },
            { name: "Cut 2", value: 67, tone: "main" },
            { name: "Cut 3", value: 66 },
            { name: "Cut 4", value: 59 },
            { name: "Cut 5", value: 61 },
            { name: "Cut 6", value: 69 },
          ]}
        />
        <p>
          It also got its second half: plates, moons, a jellyfish, a dandelion.
          They have nothing in common except being round. So the code measures
          the edge of each one at every angle and unrolls it onto the same giant
          arc. Now a museum dish and a moon share a horizon, and the words can
          sit along it.
        </p>
        <Versions
          ratio="16 / 9"
          alt="Frame 620 being made"
          shots={[
            {
              file: "ordinary-days-frame-1.webp",
              when: "The photo",
              text: "A real plate, from a museum's open collection.",
            },
            {
              file: "ordinary-days-frame-2.webp",
              when: "Unrolled",
              text: "Its edge, laid along the curve, with a colour behind it.",
            },
            {
              file: "ordinary-days-frame-3.webp",
              when: "Filmed",
              text: "Film glow, soft corners, grain.",
            },
            {
              file: "ordinary-days-frame-4.webp",
              when: "With words",
              text: "Frame 620, finished. The letters follow the arc too.",
            },
          ]}
        />
      </Entry>

      <Entry when="Cut 3" title="Make the words look filmed">
        <p>
          Clean white text on old footage looks like a caption. So every letter
          gets roughed up. The code softens its edge, adds noise, then cuts it
          back to solid, which leaves a wobbly inked outline. It redraws that
          every four frames, so the letters very slightly crawl.
        </p>
        <Versions
          ratio="1280 / 530"
          alt="The word storm"
          shots={[
            {
              file: "ordinary-days-ink-1.webp",
              when: "Straight from the font",
              text: "Radley, exactly as it comes.",
            },
            {
              file: "ordinary-days-ink-2.webp",
              when: "Pressed",
              text: "Same letters, after the ink step.",
            },
          ]}
        />
        <p>
          The grain goes on last, over the words too. That&rsquo;s the bit that
          sells it. The film went through four typefaces on the way, and the
          last one was picked by a script that measured which free font sat
          closest to the look.
        </p>
      </Entry>

      <Entry when="Cut 4" title="Ask about somebody">
        <p>
          The title card lasted exactly one cut. In cut 4 the questions change.
          They stop being about big ideas and start being about a person. Could
          he walk again? Could he remember her? Could she be first?
        </p>
        <p>
          The second song also gets played 10.4% fast. At that speed it lands on
          the first song&rsquo;s beat and in its key, so one can take over from
          the other without a bump.
        </p>
      </Entry>

      <Entry when="Cut 5" title="33 kinds of film">
        <p>
          From here every shot gets its own colour. The code measures how bright
          the shot is at 11 points from its shadows to its highlights, then
          bends it towards a target look. There are 33 looks in the file. The
          finished film uses 17.
        </p>
        <p>
          There are four film stocks as well, from clean to a rough Super 16.
          The rough one has bigger grain, some dust, and a picture that shakes a
          little, like it&rsquo;s loose in the projector.
        </p>
      </Entry>

      <Entry when="Cut 6" title="Then the whole film runs backwards">
        <p>
          The two halves use two different songs, and I wanted them to feel like
          one. Cut 2 just stopped the record. Cut 4 zoomed into an eye, and cut
          5 turned that eye into an eclipse. Cut 6 rewinds the entire film.
        </p>
        <p>
          This is where asking for frames by number pays off. There&rsquo;s no
          reverse effect. You ask for 372, then 371, then faster, until
          you&rsquo;re back at the first shot.
        </p>
        <Rewind />
        <p>
          The sound does the same thing for real. The record gets grabbed at
          14.9 seconds and its samples play backwards, speeding up. Then it goes
          almost silent for one quiet line, and the second song lands at 20.5.
        </p>
        <Lines
          x="S"
          y="How loud it is, dB"
          marks={[
            { at: 14.9, text: "grabbed", left: true },
            { at: 20.5, text: "the drop" },
          ]}
          series={[{ name: "Loudness", points: LOUD }]}
        >
          Measured from the finished film. The hole in the middle is the whole
          trick.
        </Lines>
        <p>
          The last fix was for phones. The second half kept its loudness in the
          bass, which a phone speaker can&rsquo;t play. So the bass came down
          and everything you can actually hear came up.
        </p>
      </Entry>

      <Entry title="Make your own">
        <p>
          The code&rsquo;s public, and so are{" "}
          <Out to="https://github.com/nithinaru/claude-launch/blob/main/PROMPTS.md">
            the five prompts that mattered
          </Out>
          . I can&rsquo;t share the clips or the songs, so it runs with grey
          boxes where they go. Drop your own in and it&rsquo;s your film.
        </p>
      </Entry>

      <p className="thanks">
        A fan project, not made or endorsed by Anthropic. Songs:
        &ldquo;Accordion&rdquo; and &ldquo;All Caps&rdquo; by Madvillain, plus
        two spoken lines from the same album. They belong to the artists and the
        label. Footage: Mixkit, Pexels, NASA and the Prelinger Archives. The
        page for the 1940s home movie doesn&rsquo;t state a licence. Plates and
        bowls: The Met and the Cleveland Museum of Art, CC0. Plants and animals:
        iNaturalist, CC0. The moving text started from revids by Hridya Agrawal.{" "}
        <Out to="https://github.com/nithinaru/claude-launch/blob/main/CREDITS.md">
          Every credit
        </Out>
        .
      </p>
    </>
  );
}
