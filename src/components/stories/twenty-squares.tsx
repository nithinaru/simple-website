import { Plans } from "@/components/drawings";
import { Pic } from "@/components/story-bits";

export default function Story() {
  return (
    <>
      <p>
        I had an 11 by 14 canvas, a roll of tape and a picture of a grid I
        wanted to make one like. Twenty small paintings on one canvas, with
        clean white lines between them. Most of the work was tape.
      </p>
      <h2>Which grid</h2>
      <p>
        I went back and forth on this. Big squares or small ones, thick lines or
        thin. I wanted the same margin on every side and thinner lines in the
        middle, and those two kept fighting each other.
      </p>
      <Plans />
      <h2>Then the canvas had other ideas</h2>
      <p>
        It wasn&rsquo;t exactly 11 by 14. The tape I thought was an inch wide
        was 3.6 cm. So I stopped trusting the labels, measured the space inside
        the margins, 22.6 by 30 cm, and worked it out again from there.
      </p>
      <p>
        Cutting tape in half on the table with a knife didn&rsquo;t work either.
        And my first lines going across came out crooked, because I&rsquo;d
        measured each side from a different starting point.
      </p>
      <h2>Sealing it</h2>
      <p>
        I brushed Mod Podge along the edges so the paint couldn&rsquo;t creep
        under. The tape went a bit bubbly. Then paint, right over everything,
        and then the part you just did.
      </p>
      <Pic
        file="squares.webp"
        alt="Twenty small abstract paintings in a grid, four across and five down, with clean white lines between them"
        w={952}
        h={1254}
      />
    </>
  );
}
