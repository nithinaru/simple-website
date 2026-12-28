import { Commits, Entry, Facts } from "@/components/notebook";
import { Clip, Out, Pic } from "@/components/story-bits";
import { Heard, Steps } from "./etch-parts";

export default function Story() {
  return (
    <>
      <p>
        You play a song, and a laser draws it as a cone of light. The look comes
        from the cover of Ye&rsquo;s &ldquo;Out of My Mind&rdquo;, which is a
        photo of a 1970s laser show.
      </p>
      <p>
        Most music visualisers are a bar chart that dances. I wanted this one to
        behave like light: a beam moving through smoke, onto film, with the
        shutter left open. So the question for the whole build was, what would a
        real laser do here?
      </p>
      <Facts
        rows={[
          ["written in", "three.js, WebAudio, GLSL"],
          ["listens to", "2,048 samples, every frame"],
          ["lights to pick from", "6"],
          ["main build", "three and a half hours"],
        ]}
      />
      <Commits slug="etch" />

      <Entry when="Mon 30 Nov, 11:27" title="A very bright blob">
        <p>
          The first version was one commit, and it was basically a lamp. Here
          are 14 versions of it, all stopped at the same second of the same
          song.
        </p>
        <Steps />
        <p>
          The brightness was a silly bug. The preview window I was checking it
          in only ran at about one frame a second. Light adds up over time, so
          anything that looked right in there was about six times too strong on
          a real screen. After that it got tuned at a proper 60.
        </p>
      </Entry>

      <Entry when="11:54" title="Start again, but as a laser">
        <p>
          So it got rewritten around how the real thing works. A scanner spins
          the beam 32 times a second, faster when the middle of the song is
          busy, while the beam walks from the red tip out to the blue mouth.
          Where it moves slowly, it burns brighter. The bright parts
          aren&rsquo;t painted on. They fall out of the speed.
        </p>
        <p>
          Then the film part. Light piles up and fades, and a curve squeezes it
          the way film does, so dim bits stay dark and bright bits roll off
          instead of clipping to white.
        </p>
      </Entry>

      <Entry when="12:08" title="Fog, for three minutes">
        <p>
          Next came smoke. I wanted a cloud and I got a smudge. The commit after
          it, three minutes later, threw the fog out for thin crisp fibres, and
          that&rsquo;s still the look now. Go back up and compare 12:08 with
          12:11.
        </p>
      </Entry>

      <Entry when="12:28" title="Turning it broke everything">
        <p>
          There&rsquo;s a long exposure mode, where the light builds up for 30
          seconds. It worked until you moved. The glow was saved as a flat
          picture of your screen, so the second you turned the cone, the picture
          was wrong and it had to start over.
        </p>
        <p>
          So it stopped saving the picture. It saves where the beam was instead:
          six numbers a frame, for the last 2,048 frames, about 34 seconds.
          Every frame, it redraws all of that light from wherever you&rsquo;re
          standing now.
        </p>
        <Clip
          file="etch-turn.mp4"
          w={800}
          h={500}
          alt="The cone of light being turned in 3D while the older light stays in place"
        >
          Turned mid-song. The old light turns with it.
        </Clip>
      </Entry>

      <Entry when="12:43" title="Teach it what a drum is">
        <p>
          The browser hands over the sound as a list of frequencies, and the app
          splits it into bands. Bass is 30 to 140 Hz. A kick is when the bass
          jumps to more than three times its usual jump, and at least 200
          milliseconds after the last one. Each kick sends a new beam out from
          the red tip.
        </p>
        <Heard />
        <p>
          Every band gets measured against its own recent quiet and loud, so a
          soft song still moves. The reactions used to be baked into the trail,
          which meant they could turn up two seconds late. Now they&rsquo;re
          springs acting on everything at once, and the whole cone sways with
          the song.
        </p>
      </Entry>

      <Entry when="12:53" title="The one that draws the actual sound">
        <p>
          Then it became swappable lights, and this is the one where you can see
          the sound itself. It takes 1,024 samples of the song, smooths them,
          and wraps them round a circle. The wave pushes the ring in and out.
          Seven rings walk down the cone, and the film smears them together.
        </p>
        <p>
          It always starts the wave where the sound crosses zero going up. Skip
          that and the ring jitters, because you&rsquo;d be grabbing the wave at
          a random spot each time. The toy at the top is this, slowed down and
          taken apart.
        </p>
        <Clip
          file="etch-waveform-wide.mp4"
          w={800}
          h={500}
          alt="The waveform light in the real app, rings rippling with the music"
        >
          The real one, playing a song. The clip&rsquo;s silent.
        </Clip>
      </Entry>

      <Entry when="13:10" title="Things that didn&rsquo;t make it">
        <p>
          A light made from the spectrum. A round interface. A programme, like
          you&rsquo;d get at a show. And this film strip, which was a very
          pretty way to do the job of a progress bar. So now it&rsquo;s a
          progress bar.
        </p>
        <Pic
          file="etch-filmstrip.webp"
          w={1200}
          h={750}
          alt="An earlier etch with a strip of film frames along the bottom instead of a progress bar"
        />
        <p>
          The reactions got turned down as well. 100% on the dial is what used
          to be 64%.
        </p>
      </Entry>

      <Entry when="Same day" title="63 fonts and a print">
        <p>
          The type got its own round. A script cut Google&rsquo;s 1,961 font
          families down to 631, and 63 of those got laid out side by side. I
          picked number 21, IM Fell DW Pica, an old-style face with rough edges.
        </p>
        <Pic
          file="etch-lab.webp"
          w={1200}
          h={750}
          alt="The word etch set in many different old-style typefaces, in a grid"
        />
        <p>
          <Out to="https://etch.chat">Play your own song</Out>, turn it around,
          then hit develop to keep a print.
        </p>
      </Entry>

      <p className="thanks">
        Made after a photograph of LASERIUM, the laser light show started in
        1973 by Elsa Garmire, Ivan Dryer and Dale Pelton. The light is theirs. A
        fan tribute, not affiliated with Ye or Laserium.
      </p>
    </>
  );
}
