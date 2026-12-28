import { Entry, Facts, Lines, Versions } from "@/components/notebook";
import { Clip, Out, Pic } from "@/components/story-bits";

const T = 1 / 24;
// one pump out, one pump in, then a stop, run through the app's own maths
const AIR = [
  0, 0, 0, 4, 14, 23, 31, 38, 44, 50, 53, 57, 60, 62, 65, 66, 68, 70, 70, 71,
  72, 73, 73, 73, 71, 48, 57, 62, 66, 68, 70, 72, 72, 73, 73, 74, 74, 74, 75,
  76, 75, 76, 76, 76, 76, 76, 72, 62, 52, 44, 37, 31, 26, 22, 19, 16, 13, 11,
  10, 8, 7, 6, 5, 4, 4, 3, 3, 2, 2, 1, 1, 1,
].map((v, i) => [Number((i * T).toFixed(2)), v] as const);

const LOUD = [
  [0, 0],
  [5, 0],
  [10, 6.6],
  [20, 22.8],
  [30, 37.9],
  [40, 51.5],
  [50, 63.2],
  [60, 73],
  [70, 80.9],
  [80, 87.2],
  [90, 92.1],
  [100, 95.8],
  [116, 100],
] as const;

export default function Story() {
  return (
    <>
      <p>
        There&rsquo;s a sensor in your MacBook&rsquo;s hinge that knows how far
        open the lid is. Nobody tells you. It gives you one number, in whole
        degrees, and that&rsquo;s it.
      </p>
      <p>
        An accordion is a box you push air through while you hold down notes. A
        laptop is a box that opens and closes, with a lot of buttons on it. So.
      </p>
      <Facts
        rows={[
          ["written in", "Swift, SwiftUI, IOKit"],
          ["reads the lid", "120 times a second"],
          ["sound", "17 real Hohner notes"],
          ["voices at once", "48"],
        ]}
      />

      <Entry when="Tue 15 Dec" title="First, can you even read it?">
        <p>
          Before any app there was a tiny script that printed the angle and
          nothing else. The lid went from about 33 to 135 degrees, each read
          took under a millisecond, and none of them failed. Good enough to
          play.
        </p>
        <p>
          The problem is that whole degrees are really coarse. If you turn each
          step straight into sound it stutters. So the app smooths the speed
          over 30 milliseconds and ignores anything slower than 6 degrees a
          second, which is just your hand shaking.
        </p>
      </Entry>

      <Entry when="same day" title="Then teach it to breathe">
        <p>
          Loudness can&rsquo;t just be speed. A real accordion holds a bit of
          air, so it swells up and it dies away. This one works like a leaky
          bag: moving the lid fills it, and it&rsquo;s always emptying, over
          about a quarter of a second.
        </p>
        <Lines
          x="s"
          y="air going to the reeds, %"
          from={0}
          marks={[
            { at: 1, text: "lid turns round", left: true },
            { at: 1.9, text: "lid stops" },
          ]}
          series={[{ name: "air", points: AIR }]}
        >
          One pump out, one pump in, then stop. This is the app&rsquo;s own
          maths, run on a made-up pump.
        </Lines>
        <p>
          See the dip in the middle? When real bellows change direction there's
          a tiny gasp. So every time the lid turns round, the air drops to 45%
          and climbs back. Nobody asked for that. It&rsquo;s the bit that makes
          it feel like an instrument.
        </p>
        <Lines
          x="degrees a second"
          y="how loud, %"
          from={0}
          dots
          series={[{ name: "loudness", points: LOUD }]}
        >
          Pump harder and it gets louder, then it stops getting louder, like
          lungs do. It gets brighter too: the filter opens from 2,000 to 17,000
          Hz.
        </Lines>
      </Entry>

      <Entry when="same day" title="The synth had to go">
        <p>
          Version one made its notes with three slightly out of tune
          oscillators. It worked, and it sounded like a computer doing an
          impression. So it got swapped for recordings of a real Hohner button
          accordion, 17 notes plus the sound of each one letting go. The
          recordings were 8 to 23 cents sharp, so every note gets pulled back
          into tune first.
        </p>
        <p>
          Then the keys. A MacBook isn&rsquo;t laid out like an accordion, and
          the first controls didn&rsquo;t fit how your fingers sit. This is the
          finger map I ended up with: one hand pumps, four fingers play the
          tune, and your thumb picks the chord.
        </p>
        <Pic
          file="lidcordion-map.webp"
          w={1400}
          h={909}
          alt="A colour-coded finger map of a MacBook keyboard: right hand plays the tune, thumb picks the chord"
        />
      </Entry>

      <Entry when="same day" title="Three accordions, pick one">
        <p>
          The first screen was a grey placeholder. So we drew three completely
          different instruments.
        </p>
        <Versions
          ratio="756 / 491"
          alt="A design for lidcordion"
          shots={[
            {
              file: "lidcordion-red.webp",
              when: "Castelfidardo",
              text: "Pearl and red, like the ones from the Italian town that makes them.",
            },
            {
              file: "lidcordion-stage.webp",
              when: "Teatro",
              text: "A face on a dark stage. The keys are its teeth.",
            },
            {
              file: "lidcordion-card.webp",
              when: "Pocket",
              text: "A yellow gadget with cardboard bellows.",
            },
            {
              file: "lidcordion-final.webp",
              when: "shipped",
              text: "Pocket won. Red bellows, no start screen, everything on one page.",
            },
          ]}
        />
        <p>
          The advice I got was to go with the red one. I picked yellow.
          It&rsquo;s a tech thing, so I wanted it to look like a small gadget:
          lined up, minimal, one screen, but still obviously an accordion. The
          bellows stretch as you open the lid, and when you push hard the little
          face puffs its cheeks.
        </p>
        <Clip
          file="lidcordion-app.mp4"
          w={960}
          h={624}
          alt="The app's yellow accordion stretching and squashing while keys light up"
        >
          The app&rsquo;s own drawing code, playing Ode to Joy by itself. The
          lid movement is estimated from my demo video.
        </Clip>
      </Entry>

      <Entry when="Wed 16 Dec" title="Then came Flappy Lid">
        <p>
          Same sensor, much dumber idea. It started as a blue dot and some
          boxes, and the lid just set how high the dot was. That wasn&rsquo;t
          fun. So I made it flaps: flick the lid and the bird jumps. No keys, no
          clicks.
        </p>
        <Versions
          ratio="1400 / 879"
          alt="Flappy Lid"
          shots={[
            {
              file: "flappy-boxes.webp",
              when: "dot and boxes",
              text: "The prototype. The boxes are the pipes.",
            },
            {
              file: "flappy-final.webp",
              when: "a real game",
              text: "A pixel bird. Its wing is a tiny laptop that opens as far as yours.",
            },
          ]}
        />
        <p>
          Then I played it and got bored. One flap kept the bird up for ages. So
          now it falls faster and jumps lower, and you have to keep flapping
          your laptop like something&rsquo;s wrong with it.
        </p>
        <Clip
          file="flappy-lid.mp4"
          w={400}
          h={500}
          alt="A hand flicking a MacBook's lid to keep a small pixel bird in the air"
        >
          <Out to="https://x.com/nithinaru/status/2137359219322130841">
            The post
          </Out>
        </Clip>
      </Entry>

      <Entry when="Sun 27 Dec" title="Someone else showed up">
        <p>
          I put it on GitHub and posted it. The same day, Mingfei Guo opened a
          pull request with a whole new layout, in C minor. It&rsquo;s the
          project&rsquo;s first outside contribution, and it&rsquo;s in the app
          now.
        </p>
        <p>Run it yourself:</p>
        <pre>{`git clone https://github.com/nithinaru/lidcordion
cd lidcordion
./run.sh`}</pre>
        <p>
          You need macOS 14 and a MacBook that has the sensor. Tap V for a C
          chord, then play this while you pump:
        </p>
        <p className="keys-line">H H J K K J H G F F G H H G G</p>
      </Entry>
      <p className="thanks">
        The lid sensor was first opened up by Sam Henri Gold&rsquo;s
        LidAngleSensor. Accordion recorded by Jeff Stauffer, sound bank by
        michael02022 with Piotr Barz for FreePats, public domain. The sound at
        the top of this page is a rough stand-in made in your browser.
      </p>
    </>
  );
}
