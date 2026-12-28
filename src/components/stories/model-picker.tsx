import { Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Out, Pic } from "@/components/story-bits";
import { Chase, Embers, Hand } from "./model-picker-parts";

export default function Story() {
  return (
    <>
      <p>
        Every time you send Claude Code a prompt, there are two choices behind
        it. Which model answers, and how hard it thinks. In the app those are
        two menus. But two choices is just an x and a y, so I made it a grid
        with one dot on it.
      </p>
      <p>
        Drag the dot and your next prompt goes out with that model at that
        effort. The fire around it is all text. Full stops, colons, slashes and
        hashes.
      </p>
      <Facts
        rows={[
          ["Made for", "Claude Code, as a plugin"],
          ["Designed in", "Paper, nine boards"],
          ["Written in", "TypeScript, 914 lines"],
          ["Checked by", "19 tests"],
        ]}
      />
      <Commits slug="model-picker" />

      <Entry when="Thu 21:15" title="Four ways to hold a dot">
        <p>
          I started on Paper. The grid was never the question. What does it feel
          like to pick something on it? So these are four answers to that, all
          with the same models and the same six levels.
        </p>
        <Versions
          ratio="4 / 3"
          alt="A Paper mockup of the picker"
          shots={[
            {
              file: "picker-paper-ember.webp",
              when: "Ember",
              text: "A glass lens on a dark field. Let go and it snaps to the nearest pair.",
            },
            {
              file: "picker-paper-ivory.webp",
              when: "Ivory",
              text: "The light one. A dashed ghost of the lens shows where you’d land.",
            },
            {
              file: "picker-paper-loupe.webp",
              when: "Loupe",
              text: "A big magnifier with the answer written inside it.",
            },
            {
              file: "picker-paper-rails.webp",
              when: "Rails",
              text: "Two glass rails that cross. Slide one and only that choice changes.",
            },
          ]}
        />
        <p>
          I really liked Rails. It&rsquo;s sort of like chess, so I tried an
          actual chessboard too. But Ember was the practical one. It just
          didn&rsquo;t look like it belonged in the app, so the glass and the
          big glow had to go.
        </p>
        <Versions
          ratio="4 / 3"
          alt="A second round Paper mockup of the picker"
          shots={[
            {
              file: "picker-paper-chess.webp",
              when: "Chess",
              text: "The dot moves like a rook. Squares a model can’t reach aren’t there.",
            },
            {
              file: "picker-paper-native.webp",
              when: "Native",
              text: "Ember with no glass and no glow. The bar behind the row looked wrong.",
            },
            {
              file: "picker-paper-colour.webp",
              when: "Colour",
              text: "One ramp that only jumps to violet at the top, or six different colours to memorise.",
            },
            {
              file: "picker-paper-final.webp",
              when: "Final",
              text: "No bar, Default set apart, and Ultracode in its own purple column.",
            },
          ]}
        />
      </Entry>

      <Entry when="Thu 21:50" title="The grid died for three minutes">
        <p>
          The first one that ran inside Claude Code went in at 21:50. It worked,
          sort of. The levels were squashed down to D, L, M, H, X and Mx, and it
          looked nothing like the mockup.
        </p>
        <p>
          I wanted it to pop up the way the app&rsquo;s own model menu does. At
          22:02 it did, by becoming a menu. A dropdown for the model, a row of
          buttons for the effort, no grid anywhere. The whole point was the
          grid. By 22:05 it was back.
        </p>
        <Versions
          ratio="1120 / 760"
          alt="The picker as it was built"
          shots={[
            {
              file: "picker-built-first.webp",
              when: "21:50",
              text: "The first grid. Rings for Default, and letters where the names should be.",
            },
            {
              file: "picker-built-card.webp",
              when: "22:05",
              text: "Back from being a menu, as a dark card. Older models are folded away.",
            },
            {
              file: "picker-built-uniform.webp",
              when: "22:45",
              text: "Every dot the same, full names, and Ultracode is a column.",
            },
            {
              file: "picker-built-swapped.webp",
              when: "22:51",
              text: "Models across the top. The names run into each other.",
            },
            {
              file: "picker-built-final.webp",
              when: "Final",
              text: "Models back down the side, with an ember that fits.",
            },
          ]}
        />
      </Entry>

      <Entry when="Thu 22:51" title="Swap the axes. Swap them back">
        <p>
          &ldquo;Extra high&rdquo; and &ldquo;Ultracode&rdquo; are long words to
          fit on top of narrow columns. So I turned the whole thing on its side:
          effort down the left, models across the top. Now the effort names had
          all the room they wanted, and in a thin sidebar the model names were
          on top of each other.
        </p>
        <p>
          17 minutes later it was turned back. The fix was to stagger the names
          instead. It tries them all on one line. If they don&rsquo;t clear each
          other it steps them down over two, then three, and only then does it
          use the short ones. The grid at the top of this page does the same
          thing, so try it on your phone.
        </p>
      </Entry>

      <Entry when="Thu 22:51" title="You can&rsquo;t draw a glow, so type one">
        <p>
          A plugin in Claude Code doesn&rsquo;t get pixels. It gets a sheet of
          characters. No blur, no gradient, no glass. So the last board on Paper
          was drawn the way the plugin would have to draw it, one character per
          square.
        </p>
        <Pic
          file="picker-paper-ascii.webp"
          w={1100}
          h={825}
          alt="A Paper mockup of the grid with a glow made of characters streaming behind the dot"
        >
          The ninth board: halfway through a drag, with every mark in its own
          square.
        </Pic>
        <p>
          For each square it works out how hot it is, from 0 to 1, by how far it
          is from the dot. Cold squares get a full stop or a colon. Hot ones get
          a star or a hash. The ones in between lean away from the dot, so you
          get slashes and bars that look like rays.
        </p>
      </Entry>

      <Entry when="Thu 23:08" title="Five embers">
        <p>
          Getting it to sit still and glow was the easy half. The hard half is
          what it does when you move. Here&rsquo;s the same grid with each
          version in it. Drag it fast, then switch.
        </p>
        <Embers />
        <p>
          I&rsquo;d asked for more of it to come in as you move, and 23:10 took
          that literally. The whole circle got huge. I only wanted more in the
          direction you&rsquo;re going.
        </p>
      </Entry>

      <Entry when="Fri 10:50" title="The tail is just a slow dot">
        <p>
          The old versions measured your speed and your direction, and built a
          shape out of that. The one that shipped does something simpler. There
          are two points. Sixty times a second, the dot closes 35% of the gap to
          where it&rsquo;s going, and the tail closes 7.5% of the gap to the
          dot. The fire is whatever&rsquo;s between them.
        </p>
        <Chase />
        <p>
          So nobody has to tell it when to stretch, or to swing round a corner,
          or to gather back up when you stop. That all falls out of one point
          being late.
        </p>
        <Pic
          file="picker-gap.webp"
          w={438}
          h={364}
          alt="The purple dot with the left half of its ember missing"
        >
          Then I caught this. When the dot landed, half the ember went missing
          for a moment and popped back.
        </Pic>
        <p>
          The tail was arriving late and leaving a hole behind it. The fix is
          one rule: a round ember always stands around the dot, and the tail can
          only add to it.
        </p>
      </Entry>

      <Entry when="Fri 11:09" title="Teaching a cursor to be clumsy">
        <p>
          The launch video is 15 seconds, and it isn&rsquo;t a screen recording.
          The picker&rsquo;s own code draws all 540 frames of the grid. That
          also means the cursor is fake, and the first one moved like it was
          playing Snake.
        </p>
        <p>
          Real hands are bad at straight lines. So this one swings in an arc,
          goes about 3.5% too far, corrects itself, and never completely stops
          shaking.
        </p>
        <Hand />
      </Entry>

      <Entry title="What it can&rsquo;t do">
        <p>
          A plugin can&rsquo;t ask Claude Code which models exist, so the list
          is a table I keep by hand, and some of the older model ids are best
          guesses. It can&rsquo;t change the app&rsquo;s own menu either. That
          one will still say what it said before, which is why the picker tells
          you which model actually answered.
        </p>
      </Entry>
      <p className="thanks">
        Free and open source under MIT. Not affiliated with Anthropic. Designed
        in <Out to="https://paper.design">Paper</Out>.
      </p>
    </>
  );
}
