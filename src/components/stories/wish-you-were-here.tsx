import { Commits, Entry, Facts, Lines, Versions } from "@/components/notebook";
import { Clip, Out } from "@/components/story-bits";
import { Stops, Tables } from "./wish-you-were-here-parts";

export default function Story() {
  return (
    <>
      <p>
        After a party, everyone&rsquo;s photos end up on a different phone. You
        have the kitchen, your friend has the stairs, and somebody has the one
        good picture of the ghost.
      </p>
      <p>
        Wish You Were Here puts them back together as a place. Everyone adds
        their photos, the app works out where each one was taken, and the house
        gets built room by room. Then you walk in. If nobody took a photo of a
        room, it&rsquo;s just missing until somebody adds one.
      </p>
      <Facts
        rows={[
          ["the app", "Expo, for iPhone"],
          ["the backend", "Convex, 16 tables"],
          ["the 3D", "Gaussian splats, drawn with Spark"],
          ["built in", "one Sunday, 11:36 to 18:32"],
        ]}
      />
      <Commits slug="wish-you-were-here" />

      <Entry when="Sun 15 Nov 11:36" title="It started as a diary">
        <p>
          The first version was called Openhouse, and it was only about you. It
          read a day of photos and played it back like a film: a map flying from
          stop to stop, photos fanning out, a voice telling you what you did.
          Nobody keeps a diary, but your phone sort of does.
        </p>
        <p>
          I had most of the pieces in by 11:52, which was 16 minutes.
          That&rsquo;s coding agents doing the typing, not some kind of record.
        </p>
      </Entry>

      <Entry when="Sun 15 Nov 11:46" title="Where does one place end?">
        <p>
          A phone doesn&rsquo;t know you went to dinner and then to a party. It
          knows it has 18 photos. So the app reads the hidden data in each one,
          which has the time, the spot, and even which way you were facing. Then
          it goes through them in order with two rules. More than 90 minutes
          apart, new stop. More than a kilometre apart, new stop.
        </p>
        <Stops />
        <p>
          The compass was the sneaky part. You can&rsquo;t average directions
          the normal way: 350&deg; and 10&deg; are both nearly north, and the
          average is 180&deg;, which is south. So it averages them as arrows on
          a circle. There&rsquo;s a test for exactly that.
        </p>
      </Entry>

      <Entry when="Sun 15 Nov 11:52" title="Make it look worse, on purpose">
        <p>
          To step inside a photo you need 3D. I used Gaussian splats, which are
          thousands of soft coloured blobs that add up to a scene. They look
          great from the front, and smear as soon as you look round the side.
        </p>
        <p>
          You could fight that. Or you could remember that memories do it too.
          So I drew the scene at a third of the size, blew it back up with hard
          pixels, squashed the colours into dots, and let the edges go into fog.
        </p>
        <Versions
          ratio="1200 / 800"
          alt="A valley with a river, houses and a mountain"
          shots={[
            {
              file: "wish-you-were-here-splat.webp",
              when: "the scan",
              text: "The scene as it comes. Look at the smearing down the left.",
            },
            {
              file: "wish-you-were-here-memory.webp",
              when: "the memory",
              text: "The same scene, same camera, through the app's own viewer.",
            },
          ]}
        >
          It&rsquo;s the sample valley that comes with Spark, not one of our
          photos.
        </Versions>
      </Entry>

      <Entry when="Sun 15 Nov 13:46" title="Rohan draws six houses">
        <p>
          Rohan had been designing. At 13:46 came a whole stack of directions at
          once, and they changed what the app was. It wasn&rsquo;t a film of
          your day any more. It was a house that everyone&rsquo;s nights live
          in.
        </p>
        <Versions
          ratio="1400 / 961"
          alt="Three phone screens"
          shots={[
            {
              file: "wish-you-were-here-darkroom.webp",
              when: "darkroom",
              text: "Black, quiet, a dollhouse at night.",
            },
            {
              file: "wish-you-were-here-archive.webp",
              when: "archive",
              text: "Like evidence, with red pen on it.",
            },
            {
              file: "wish-you-were-here-pixels.webp",
              when: "pixels",
              text: "The same house as a pixel painting.",
            },
            {
              file: "wish-you-were-here-blueprint.webp",
              when: "blueprint",
              text: "A real address, drawn as a plan.",
            },
            {
              file: "wish-you-were-here-inside.webp",
              when: "inside",
              text: "No outside walls, because nobody photographs those.",
            },
            {
              file: "wish-you-were-here-sky.webp",
              when: "sky",
              text: "The one we built. Friends are cardboard cutouts, stood where they were.",
            },
          ]}
        >
          All Rohan&rsquo;s designs. The people are AI-generated and don&rsquo;t
          exist.
        </Versions>
        <p>
          By 14:14 I&rsquo;d put the sky version on every screen of the real
          app, and ten minutes after that there was a 3D map of the place you
          could spin, with people standing in it.
        </p>
      </Entry>

      <Entry when="Sun 15 Nov 14:42" title="Photos that don’t line up">
        <p>
          The walk inside went through three versions in 20 minutes. First Rohan
          stitched each room into one smooth 360&deg; picture. Then came candid
          photos. Then the photos got cut up and hung in the air around you,
          over a rough, blurry room.
        </p>
        <Clip
          file="wish-you-were-here-inside.mp4"
          w={960}
          h={598}
          alt="Looking around a dark living room and a kitchen, with party photos hanging in the air where they were taken"
        >
          The living room, then the kitchen. It&rsquo;s a rendered animation of
          how it should feel, and every photo in it is AI-generated.
        </Clip>
        <p>
          The last one is the least realistic, and it&rsquo;s the best. You can
          tell each piece came from a person.
        </p>
      </Entry>

      <Entry when="Sun 15 Nov 15:19" title="Don’t draw the house too early">
        <p>
          At 15:14 Rohan had a version you could click through in a browser.
          You&rsquo;d send the link, and the house would fill in over a white
          outline. Nice, but there&rsquo;s a hole in it. How does the app know
          the shape of the house if nobody has sent a photo yet?
        </p>
        <Versions
          ratio="1400 / 763"
          alt="Three phone screens of a house being built"
          shots={[
            {
              file: "wish-you-were-here-outline.webp",
              when: "15:14",
              text: "The house is already there, and then gets traced.",
            },
            {
              file: "wish-you-were-here-clouds.webp",
              when: "15:19",
              text: "Only clouds. Each photo lands and turns into its bit of room.",
            },
          ]}
        >
          Five minutes apart.{" "}
          <Out to="https://nithinaru.github.io/openhouse/prototype/">
            You can click through it here
          </Out>
          . It&rsquo;s scripted, so it always builds the same house.
        </Versions>
      </Entry>

      <Entry title="Six tables of memories, ten of shop">
        <p>
          Meanwhile I was on the backend. The part that remembers your night is
          small. A trip has moments, a moment has photos, and a pairing is two
          people who were at the same one. Your full-size photos stay on your
          phone. The plan was to send only the details and a few small copies.
        </p>
        <Tables />
        <p>
          The rest is the shop: posters, event merch, gifts, a paid membership.
          It ran on Whop&rsquo;s test mode, so nobody paid for anything real.
          Looking at it now, the ratio is funny.
        </p>
        <Lines
          x="time"
          y="commits so far"
          from={0}
          xText={(n) =>
            `${Math.floor(n)}:${String(Math.round((n % 1) * 60)).padStart(2, "0")}`
          }
          series={[
            {
              name: "me",
              points: [
                [11.5, 0],
                [12, 8],
                [12.5, 10],
                [13, 18],
                [13.5, 21],
                [14, 23],
                [14.5, 35],
                [15, 37],
                [15.5, 42],
                [16, 49],
                [16.5, 49],
                [17, 55],
                [17.5, 57],
                [18, 57],
                [18.5, 57],
                [19, 57],
              ],
            },
            {
              name: "Rohan",
              tone: "quiet",
              points: [
                [11.5, 0],
                [12, 0],
                [12.5, 0],
                [13, 0],
                [13.5, 0],
                [14, 10],
                [14.5, 15],
                [15, 18],
                [15.5, 22],
                [16, 22],
                [16.5, 22],
                [17, 22],
                [17.5, 23],
                [18, 23],
                [18.5, 23],
                [19, 23],
              ],
            },
          ]}
        >
          Not counting merges. It shows who was saving when, not who did more:
          one of Rohan&rsquo;s commits is a whole set of screens.
        </Lines>
      </Entry>

      <Entry title="What’s real and what isn’t">
        <p>
          The dream is that you send photos and get a house. The app can really
          ask for one. It sends up to eight photos of a stop to World Labs, a
          company whose model turns pictures into a 3D place, then checks every
          10 seconds for up to 10 minutes.
        </p>
        <p>
          Without a key for that, it runs in demo mode. It waits 25 seconds and
          shows you that sample valley. I also planned to turn single photos
          into 3D with a model called SHARP, and the viewer can open those
          files, but the step that makes them never got built.
        </p>
        <p>
          So the sorting, the viewer and the spinning map are real code. The
          beautiful orange house is a drawing of where it should go. Getting
          from one to the other is the actual hard problem, and one Sunday
          didn&rsquo;t solve it.
        </p>
      </Entry>
      <p className="thanks">
        Built with Rohan, who did the design directions, the walk inside and the
        browser version. I did the app, the photo sorting, the viewer and the
        backend. All the party photos and people are AI-generated placeholders
        from our own repo. The valley is a sample scene from Spark, World
        Labs&rsquo; open-source splat viewer. The house up top is drawn for this
        page.
      </p>
    </>
  );
}
