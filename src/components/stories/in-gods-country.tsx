import { Entry, Facts, Versions } from "@/components/notebook";
import { Loudness, Room, Stutter, Voices } from "./in-gods-country-parts";

export default function Story() {
  return (
    <>
      <p>
        There&rsquo;s a documentary about Ye that never came out. It&rsquo;s
        called 500 Days in UCLA, it&rsquo;s two and a half hours long, and it
        was never finished. Some scenes whisper, some scenes shout, and nothing
        tells you where you are.
      </p>
      <p>
        So I tried to finish it. The hard part is that you can&rsquo;t fix it by
        cutting it down. The whole point of the film is watching how he thinks,
        including the slow bits. My version has a new opening, levelled sound,
        titles, subtitles and credits, and it&rsquo;s actually longer.
      </p>
      <Facts
        rows={[
          ["original", "2:33:32"],
          ["mine", "2:39:03"],
          ["first message to finished file", "about 44 hours"],
          ["made with", "Python, ffmpeg, Swift, Metal, Paper"],
        ]}
      />

      <Entry when="Tue 22 Dec, 17:58" title="No timeline, just a list">
        <p>
          There&rsquo;s no editing app in this one. I worked with an AI agent:
          I&rsquo;d watch and say what was wrong, it would write the code, and
          I&rsquo;d watch again.
        </p>
        <p>
          The film is a list. Each line says which file, which frame to start on
          and which to stop on, 205 pieces by the end. Want a scene somewhere
          else? Move the line. It also means a fix only re-renders the pieces it
          touches, which matters when the thing is nearly three hours long.
        </p>
        <p>
          Three scenes moved. I ended up taking out five stretches, about four
          minutes, and adding five clips from a longer cut, about eight.
        </p>
      </Entry>

      <Entry when="Wed 23 Dec, 00:18" title="First, stop it shouting">
        <p>
          We started with a three minute sample, mostly to fix the sound. In the
          original you turn it up to hear someone talk, then a song starts and
          you regret it.
        </p>
        <Loudness>
          One point a minute, measured on both films. Between one ten-second
          block and the next, the original jumps by more than 12 LU 49 times.
          Mine does it 9 times. The scenes aren&rsquo;t in quite the same order,
          so don&rsquo;t match them up minute for minute.
        </Loudness>
        <p>
          LUFS is loudness measured roughly the way ears hear it. Every scene
          got its own level, with talking aimed at about &minus;20, and songs
          still a bit louder than that. Flatten it completely and the songs
          would lose what makes them songs.
        </p>
      </Entry>

      <Entry when="Wed 23 Dec, 00:25" title="It looked like iMovie">
        <p>
          That&rsquo;s what I said about the first titles. They were neat and
          white and in the middle, and they could&rsquo;ve been on anything.
        </p>
        <Versions
          ratio="16 / 9"
          alt="The title for Uganda"
          shots={[
            {
              file: "in-gods-country-uganda-old.webp",
              when: "First go",
              text: "One of the first three fonts. Perfectly fine, which was the problem.",
            },
            {
              file: "in-gods-country-uganda.webp",
              when: "In the film",
              text: "Helvetica, condensed and very heavy, in its own colour, out of the way of the helicopter.",
            },
          ]}
        />
        <p>
          Now every place gets one colour. The letters arrive like a screen
          print being pulled and leave by flaking off, at 8 pictures a second,
          so they feel like stop motion instead of software.
        </p>
      </Entry>

      <Entry when="Wed 23 Dec, 12:19" title="Eight seconds of black">
        <p>
          The original opens on a black screen while a song starts. I wanted
          something there that went with the beat. We tried five ideas and I
          liked the one with a circle, so I opened Paper, which is a design
          canvas, and the title got drawn there first.
        </p>
        <Versions
          ratio="16 / 9"
          alt="The opening"
          shots={[
            {
              file: "in-gods-country-paper-title.webp",
              when: "Paper",
              text: "The lettering, flat blue on black.",
            },
            {
              file: "in-gods-country-paper-sky.webp",
              when: "Paper, in the sky",
              text: "The same title inside a glowing circle.",
            },
            {
              file: "in-gods-country-sky.webp",
              when: "The room",
              text: "Final film. The circle turned into a room with a hole in the ceiling.",
            },
            {
              file: "in-gods-country-title.webp",
              when: "The title",
              text: "Final film. The Paper lettering, lit from behind like glass.",
            },
          ]}
        />
        <p>
          The first moving version was an eclipse. I said &ldquo;oooooo i like
          this&rdquo;. Two minutes later I took that back, because it looked
          like an animation of a circle and it had nothing to do with the song.
        </p>
      </Entry>

      <Entry when="Wed 23 Dec, 13:06" title="So the song got the light switch">
        <p>
          James Turrell makes rooms where the light is the artwork, and one of
          them is in the film. So the circle became one of his rooms: an oval of
          sky with four ledges around it, each one glowing.
        </p>
        <p>
          It&rsquo;s a shader, a small program that works out the colour of
          every pixel on the graphics chip. This one is about 125 lines of Swift
          and Metal. It carries a list of the synth notes at the start of the
          song: when each one lands, how long, how high, how hard. The notes set
          the brightness and the colour, and the outer ledges get it a moment
          late, so you see each beat spread across the room.
        </p>
        <Room>
          The first eight notes, no sound. The curve is the shader&rsquo;s own
          brightness maths. The room is a flat drawing of what it does.
        </Room>
        <p>
          The person in the hood is cut out of a real shot in the film. At first
          he popped in from nowhere and jittered, because he&rsquo;d been
          tracked by the edge of the sky. Now he&rsquo;s tracked by his own
          head, and the camera tilts down until it finds him.
        </p>
      </Entry>

      <Entry when="Wed 23 Dec" title="Every fifth frame was missing">
        <p>
          I noticed a stutter in the moving shots, and it was in the original
          too. Some scenes were filmed at 30 frames a second and squeezed into
          24 by throwing away every fifth frame, so every fourth step is a
          bigger one.
        </p>
        <Stutter>Slowed right down. Red is where a frame went missing.</Stutter>
        <p>
          The fix works out when each frame was really shot, then uses
          Apple&rsquo;s VideoToolbox to draw the in-between ones at even gaps,
          with a bit of motion blur. In the Chicago test shot the big step went
          from 1.59 times the normal one to 1.02. It only runs on the 53
          stretches that need it.
        </p>
      </Entry>

      <Entry when="Wed 23 to Thu 24 Dec" title="Everybody gets a colour">
        <p>
          The final film has 1,863 lines of subtitles, in Times with a soft haze
          around the letters. I wanted the exact glow from Drake&rsquo;s Family
          Matters video, so it was measured off a frame of it.
        </p>
        <p>
          Each person keeps one colour for the whole film, so you know
          who&rsquo;s talking without looking for a name.
        </p>
        <Voices>
          Counted on a draft with 1,669 lines, before the last clips went in, so
          the final numbers are a bit different. A few people with under ten
          lines aren&rsquo;t shown. Ye has 65% of it, which seems fair.
        </Voices>
        <p>
          Names were harder. One title card had the wrong person on it, and I
          only knew because I watched it. After that, a name needed someone
          saying it in the film, a published source, or me. If we didn&rsquo;t
          know, they stayed grey.
        </p>
      </Entry>

      <Entry when="Thu 24 Dec, 11:03" title="Eight rounds of one cover">
        <p>
          The cover took eight rounds, and I was picky about the lettering for
          most of them. These are five stops on the way.
        </p>
        <Versions
          ratio="1036 / 690"
          alt="In God's Country, lettered for the cover"
          shots={[
            {
              file: "in-gods-country-cover-24.webp",
              when: "24",
              text: "Round 3. The best of six stretched ones, and I still didn't love it.",
            },
            {
              file: "in-gods-country-cover-31.webp",
              when: "31",
              text: "Round 5. Old serif with curls. In the picture it was see-through, and I wanted it solid.",
            },
            {
              file: "in-gods-country-cover-35.webp",
              when: "35",
              text: "Round 6. Solid, but too clean. It sat on top of the photo.",
            },
            {
              file: "in-gods-country-cover-39.webp",
              when: "39",
              text: "Round 7. Worn like an old print. This one.",
            },
            {
              file: "in-gods-country-cover-46.webp",
              when: "46",
              text: "Round 8, the final. Cracked and a bit sun-bleached. The bite out of the C is where a rock sits in front of it.",
            },
          ]}
        >
          The letters are lifted off their photos here.
        </Versions>
        <p>
          Round 7 was done until I noticed he had his eyes closed in the photo.
          So every frame of that shot got checked for one with them open. No
          face editing, just a better frame.
        </p>
      </Entry>
      <p className="thanks">
        A fan edit, not affiliated with Ye or anyone who made the film. The
        footage and the music aren&rsquo;t mine. This page has a few stills with
        my titles on them, and no video or sound from it. It was filmed by Nico
        Ballesteros. The cover lettering closely follows the print on a
        &ldquo;That&rsquo;s on God!&rdquo; hoodie, so the shapes aren&rsquo;t
        mine either.
      </p>
    </>
  );
}
