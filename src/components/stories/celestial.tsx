import { Entry, Facts, Versions } from "@/components/notebook";
import { Clip, Out, Pic } from "@/components/story-bits";
import { Fireballs, Lanes, Read } from "./celestial-parts";

export default function Story() {
  return (
    <>
      <p>
        Somewhere on Earth right now there&rsquo;s an aurora, and a space
        station going past, and every couple of weeks a rock blows up in the sky
        and hardly anyone hears about it. Celestial puts all three on one globe,
        live.
      </p>
      <p>
        Kabir and I had one evening. Kabir built the data and the globe you see
        now. I built the poster-style interface, an earlier globe made of brass,
        and the glowing ASCII bits. We were both pushing to the same project the
        whole time, which went about as calmly as you&rsquo;d expect.
      </p>
      <Facts
        rows={[
          ["written in", "TypeScript, three.js, globe.gl"],
          ["live data", "NOAA, NASA JPL, CelesTrak"],
          ["people", "2"],
          ["first commit to last", "2 hours 8 minutes"],
        ]}
      />
      <Lanes />

      <Entry when="Tue 24 Nov" title="Three feeds, one shape">
        <p>
          Kabir started with the data. The aurora is NOAA&rsquo;s forecast, a
          grid of chances over the whole planet. The fireballs are NASA&rsquo;s
          last 200. The space station comes as a set of orbit numbers from
          CelesTrak, and your browser works out where it is every second, with
          the standard formula for satellites, called SGP4.
        </p>
        <p>
          All three get turned into the same kind of object, so the globe
          doesn&rsquo;t care which is which. If a feed takes over eight seconds,
          a saved copy fills in. CelesTrak also blocks you if you keep asking,
          so its answer gets kept for two hours.
        </p>
      </Entry>

      <Entry when="Minutes 0 to 63" title="Three Earths in 63 minutes">
        <p>
          The first Earth was a satellite photo. It worked, and it looked like
          every other globe on the internet. So I tried to make it an object:
          polished brass land, dark bronze sea, lit by one light where the Sun
          really is.
        </p>
        <Versions
          ratio="8 / 5"
          alt="Celestial"
          shots={[
            {
              file: "celestial-step-1.webp",
              when: "0 min",
              text: "Kabir's first globe. A photo, the data, and nothing else.",
            },
            {
              file: "celestial-step-2.webp",
              when: "23 min",
              text: "My poster lettering on top. They don't match yet.",
            },
            {
              file: "celestial-step-3.webp",
              when: "36 min",
              text: "Brass, inside rings, like an old astronomy instrument.",
            },
            {
              file: "celestial-step-4.webp",
              when: "55 min",
              text: "Paper texture, and the first ASCII. It's very flat.",
            },
            {
              file: "celestial-step-5.webp",
              when: "63 min",
              text: "Kabir redraws the whole Earth as an engraving.",
            },
            {
              file: "celestial-step-6.webp",
              when: "Final",
              text: "The engraving, with my ASCII back on top, in 3D.",
            },
          ]}
        >
          Each one is the real commit, run again.
        </Versions>
        <p>
          Then Kabir&rsquo;s engraving beat my brass, and we kept it. It&rsquo;s
          one shader drawing flat ink. There&rsquo;s a line at every step up in
          height, a 15 degree grid, and diagonal hatching wherever it&rsquo;s
          night. The lines stay one pixel wide however far you zoom, which is
          what makes it look printed.
        </p>
      </Entry>

      <Entry when="Minute 93" title="Make the letters go round the Earth">
        <p>
          I wanted the moving things to be made of characters. The first go was
          pictures laid over the globe, and you could tell. The Earth looked 3D
          and the aurora looked like a sticker.
        </p>
        <p>
          So they moved into the 3D scene. Each one is a grid of coloured
          squares with a character on every square, printed on a patch that
          curves with the planet. Then it&rsquo;s stacked in slices, with the
          deeper ones darker, so it has a thickness.
        </p>
        <Clip
          file="celestial-spin.mp4"
          w={720}
          h={492}
          alt="The engraved globe drawing itself in, then being turned to show orange ASCII streaks across the Pacific"
        >
          It draws itself in like an engraver would: rings, coasts, ink, then
          the sky.
        </Clip>
        <p>
          At one point merging our work dropped my ASCII completely, so I put it
          back on top of the new globe. Only the 15 strongest fireballs get a
          streak. With all of them on, you couldn&rsquo;t see the planet.
        </p>
      </Entry>

      <Entry title="198 rocks">
        <p>
          NASA gives you 200 fireballs, and 198 say where. Here they are, laid
          out flat. For some, NASA also logs the velocity as three numbers that
          mean nothing by themselves. Turn those into a compass direction at the
          spot where it happened, and the streak on the globe points along the
          way that rock really came in. If NASA didn&rsquo;t log one, the
          direction is made up.
        </p>
        <Fireballs />
        <p>
          Most are small. The middle one is 0.15 kilotons. The biggest here was
          7.1, over northern Australia in May 2023.
        </p>
      </Entry>

      <Entry when="Minute 103" title="There are words in the fireball">
        <p>
          The characters aren&rsquo;t all random. Get close and the bright part
          spells out a position, a speed and a town.
        </p>
        <Read />
        <p>
          I should be straight about this one. Those words are from a made-up
          fireball. We&rsquo;d written some pretend events so the demo would
          always have something to show, and the sprite was drawn from the first
          of them. Every streak on the globe uses that same picture. Where a
          streak sits is real. The words in it aren&rsquo;t.
        </p>
        <p>
          The other two hold up better. The station has its real catalogue
          number, 25544, along its frame, and the aurora has 557.7 nm, which is
          the wavelength of its green.
        </p>
      </Entry>

      <Entry title="Some nights there&rsquo;s nothing">
        <p>
          The green curtain stands around the magnetic pole, and its height
          comes from the forecast. It hides wherever it&rsquo;s daylight. The
          big number counts regions with at least a one in five chance, and on a
          quiet night it says 0. It said 0 when I ran it again for this page. On
          the night we built it, it said 2.
        </p>
        <Pic
          file="celestial-globe.webp"
          alt="The Celestial globe, engraved in blue with orange fireballs and a green aurora over Greenland"
          w={800}
          h={993}
        >
          The night we made it. The counter&rsquo;s bottom left.
        </Pic>
        <p>
          <Out to="https://celestial-wine.vercel.app">
            See what&rsquo;s up there now
          </Out>
          .
        </p>
      </Entry>

      <p className="thanks">
        Made with{" "}
        <Out to="https://github.com/KabirKoratkar">Kabir Koratkar</Out>, who
        built the feeds, the day and night line and the engraved globe. Aurora
        forecast from NOAA SWPC, fireballs from NASA JPL CNEOS, orbit from
        CelesTrak.
      </p>
    </>
  );
}
