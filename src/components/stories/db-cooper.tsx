import { Entry, Facts, Versions } from "@/components/notebook";
import { Clip } from "@/components/story-bits";
import { Bend, JumpTime, PassMark, Wind } from "./db-cooper-parts";

export default function Story() {
  return (
    <>
      <p>
        In 1971 a man in a suit hijacked a plane, collected $200,000, and jumped
        out of the back of it at night over Washington. Nobody ever found him.
        People have been arguing about where he landed for over 50 years.
      </p>
      <p>
        You can&rsquo;t work out where one man landed. You can work out where a
        million of him would have. So I got a crowd of AI agents to help me
        build a simulator that makes him jump again and again, with that
        night&rsquo;s winds and the real hills underneath.
      </p>
      <Facts
        rows={[
          ["written in", "Python, Numba, three.js"],
          ["jumps", "1,000,000 on each flight path"],
          ["random inputs", "15 for every jump"],
          ["who worked on it", "me and 31 AI agent sessions"],
        ]}
      />

      <Entry when="Mon 21 Dec, 12:33" title="Decide what counts, then look">
        <p>
          The danger with a project like this is that you&rsquo;ll always get a
          map. It&rsquo;ll glow, it&rsquo;ll look convincing, and you&rsquo;ll
          want to believe it. So the pass mark got written down first. The best
          circle with a three mile radius had to hold at least 30% of the
          landings, or I couldn&rsquo;t call it a find.
        </p>
        <p>
          I also didn&rsquo;t want one AI marking its own homework. My rule was:
          if something&rsquo;s uncertain, three fresh agents judge it
          separately, and it only stays if at least two agree. Agents read the
          old radar map, agents guessed the jump time, and other agents were
          told to break the result. No human experts were involved. That&rsquo;s
          worth knowing before you trust any of this.
        </p>
      </Entry>

      <Entry when="About 12:45" title="Build it on fake numbers">
        <p>
          The physics, the map and the website all got built on made-up inputs
          first. So the look was mostly settled before a real answer existed.
          One early screen says he landed near &ldquo;Placeholder Creek
          (fake)&rdquo;.
        </p>
        <Versions
          ratio="16 / 9"
          alt="The parachutes in the film"
          shots={[
            {
              file: "db-cooper-first.webp",
              when: "First try",
              text: "Each parachute is roughly the size of a neighbourhood.",
            },
            {
              file: "db-cooper-scaled.webp",
              when: "Calmed down",
              text: "The same moment with smaller parachutes and darker ground.",
            },
          ]}
        />
      </Entry>

      <Entry when="Before 1 pm" title="What was the wind doing?">
        <p>
          The winds come from ERA5, which is a weather model re-run over old
          measurements to fill in the gaps. It gives you a speed and a direction
          for every height, and both change a lot on the way down.
        </p>
        <Wind />
        <p>
          The sources don&rsquo;t agree perfectly. The balloon went up from
          Salem, Oregon a few hours earlier, and the FBI&rsquo;s file has its
          own table. So every jump also gets a random wind error of about 5
          knots.
        </p>
        <p>
          Then one jump goes like this. Pick a time, a plane position, a weight
          and a pull height at random. He leaves at about 10,000 feet doing
          roughly 198 knots, and air drag slows him down, worked out 20 times a
          second. If the parachute opens, he drifts with the wind until he hits
          a hill. That&rsquo;s about five and a half minutes and 1.8 miles of
          drift. If it never opens, it&rsquo;s 52 seconds.
        </p>
      </Entry>

      <Entry when="12:59 to 13:01" title="Lock it, run it">
        <p>
          The inputs were locked at 12:59. Two minutes later there was an
          answer: a circle near Battle Ground, Washington, holding 24% of the
          jumps. Numba turns the Python into machine code, so a million falls
          takes seconds.
        </p>
      </Entry>

      <Entry when="By 13:20" title="Three agents tried to break it">
        <p>Their only job was to find what was wrong. One of them did.</p>
        <p>
          Nobody knows exactly where the plane was at each minute, so every jump
          slides it a few miles forwards or back. But the airway turns 25
          degrees near Battle Ground, and the code hadn&rsquo;t noticed. It slid
          people straight on, off the airway and into the wrong bit of sky.
        </p>
        <Bend />
        <p>
          The checks had all passed, because they only tested the falling.
          Fixing it moved the circle about half a mile, and 24% became 25%. Then
          a second simulator, written separately, disagreed with the first by
          0.66 miles. The falls matched. The two programs were just choosing
          their circles differently. With the same circle finder they land 0.04
          miles apart.
        </p>
      </Entry>

      <Entry when="Same afternoon" title="I failed my own test">
        <PassMark />
        <p>
          24.65%. If I&rsquo;d picked three and a half miles, it would have
          passed. That&rsquo;s exactly why you pick before you look. The verdict
          options were &ldquo;post it&rdquo;, &ldquo;small&rdquo; and
          &ldquo;didn&rsquo;t do much&rdquo;, and this one came out as small.
        </p>
      </Entry>

      <Entry title="It mostly comes down to the clock">
        <p>
          So what would it take to know more? Not better wind. Double the wind
          and the circle moves about a mile and a half. The jump time matters
          far more, because the plane is covering about three and a half miles
          every minute.
        </p>
        <JumpTime />
        <p>
          If you knew the exact second he jumped, the circle would hold around
          36%, and it would pass. Nobody does.
        </p>
      </Entry>

      <Entry when="About 15:15" title="The money doesn't fit">
        <p>
          In 1980 a boy found about $5,800 of the ransom on a river bank called
          Tena Bar. So for every landing, the code follows the water downhill
          using US river maps and asks if it ever reaches that spot. In 93% of
          the jumps, no river could have carried it there.
        </p>
        <p>
          The first caption said &ldquo;the ransom money was found here&rdquo;.
          Another agent pointed out that most of it never turned up. It says
          &ldquo;some of&rdquo; now.
        </p>
      </Entry>

      <Entry when="16:59" title="It was never a circle">
        <p>
          Look at the glow. It&rsquo;s a long smear, because the plane was
          moving and nobody knows when he left it. A circle was the wrong shape
          to put on it. So the last version puts two flight paths together,
          2,000,000 jumps, and draws the smallest outline that holds half of
          them. It&rsquo;s 18 miles long and 4.5 miles wide.
        </p>
        <Versions
          ratio="16 / 9"
          alt="The landing map"
          shots={[
            {
              file: "db-cooper-fake.webp",
              when: "12:49, fake",
              text: "Made-up inputs, 37%. Looks just as convincing, doesn't it.",
            },
            {
              file: "db-cooper-circle.webp",
              when: "15:58, circle",
              text: "Real inputs. The circle holds 25% of a million jumps.",
            },
            {
              file: "db-cooper-shape.webp",
              when: "16:59, shape",
              text: "Both flight paths. The outline holds half of two million.",
            },
          ]}
        />
        <Clip
          file="db-cooper-film.mp4"
          w={960}
          h={540}
          alt="Thousands of parachutes drift down over dark hills, then the landings glow orange and an outline is drawn around half of them"
        >
          The finished film, without its captions. Rendered again from the code.
        </Clip>
        <p>
          The shape came after the test, from the same kind of landings, so it
          doesn&rsquo;t undo the fail. And the blue box at the top of this page,
          the best single square mile, holds about 1.3% of them. Best
          doesn&rsquo;t mean likely.
        </p>
      </Entry>

      <Entry title="What's still a guess">
        <p>
          Whether he pulled the parachute, and when. The code gives him a 25%
          chance of never pulling, and that number is an assumption. The flight
          path is argued over too. A third one, further west, puts the circle
          more than eight miles away.
        </p>
        <p>
          It&rsquo;s private land with homes on it. Please don&rsquo;t go
          digging.
        </p>
      </Entry>
      <p className="thanks">
        Winds from ERA5 (Copernicus / ECMWF), rivers from USGS. The map at the
        top shows up to 2,400 landings drawn from the full two million.
      </p>
    </>
  );
}
