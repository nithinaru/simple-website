import { Bars, Commits, Entry, Facts, Versions } from "@/components/notebook";
import { Out, Pic } from "@/components/story-bits";
import { Nulls, Questions } from "./prompt2pump-parts";

const WHEN = [
  {
    name: "20 min in",
    value: 66,
    more: "Best match: resveratrol, 31 genes overlapping.",
  },
  { name: "40 min in", value: 39, more: "Best match: resveratrol again." },
  {
    name: "10 min after",
    value: 483,
    more: "Best match: BIX-01294, an enzyme inhibitor.",
  },
  {
    name: "15 to 45 min after",
    value: 539,
    tone: "main" as const,
    more: "Best match: phosgene. Yes, the gas.",
  },
  {
    name: "3.5 to 4 h after",
    value: 29,
    more: "Best match: clarithromycin, 104 genes overlapping, p = 6.6e-59.",
  },
  { name: "a day after", value: 0, more: "One gene moved. Nothing to match." },
];

const OFTEN = [
  {
    name: "resveratrol",
    value: 8,
    tone: "main" as const,
    more: "The one people already call an exercise mimetic. Matches at every single timepoint.",
  },
  { name: "clarithromycin", value: 7, more: "An antibiotic." },
  {
    name: "MG-132",
    value: 7,
    tone: "bad" as const,
    more: "A proteasome inhibitor. Cells under this are in trouble.",
  },
  {
    name: "carfilzomib",
    value: 7,
    tone: "bad" as const,
    more: "Also a proteasome inhibitor, this one a cancer drug.",
  },
  {
    name: "doxorubicin",
    value: 7,
    tone: "bad" as const,
    more: "Chemotherapy. Famous for damaging the heart.",
  },
  {
    name: "bortezomib",
    value: 6,
    tone: "bad" as const,
    more: "A third proteasome inhibitor. It matches at one timepoint and does the exact opposite at another.",
  },
  { name: "ethanol", value: 6, more: "Alcohol." },
  { name: "mebendazole", value: 6, more: "A deworming drug." },
];

export default function Story() {
  return (
    <>
      <p>
        Twenty minutes of running changes which genes are switched on in your
        blood, and by how much. Drug companies have already measured exactly
        that for thousands of chemicals in cells, and published it. So, is there
        a molecule that does the same thing exercise does?
      </p>
      <p>
        We&rsquo;re not making a pill here. It&rsquo;s a search. Five of us
        built it in about thirty hours, and my half of it came back with a clean
        no.
      </p>
      <Facts
        rows={[
          ["the exercise side", "MoTrPAC, human, measured"],
          ["the chemical side", "9 libraries of cell responses"],
          ["molecules looked at", "8,228 structures"],
          ["compounds that passed", "none of them"],
          ["written in", "Python, R, React"],
        ]}
      />
      <Commits slug="prompt2pump" />

      <Entry when="Sat 11:28" title="Two halves, started at the same hour">
        <p>
          The repo sat empty for three days and then everything happened at
          once. Lily Taub took the direct way: turn the exercise measurements
          into lists of genes, and look them up in a database of what chemicals
          do. I took the one that was supposed to be clever. There are models
          that predict what a molecule will do to a cell, so why not ask them
          which one looks most like exercise? SeonMin Kim worked on the rat
          data, and Daniel Zhu built the site and the chemistry map.
        </p>
        <p>The two ways don&rsquo;t agree, so I&rsquo;ll say whose is whose.</p>
      </Entry>

      <Entry when="Sat 12:56" title="Two rows of arrows">
        <p>
          Lily&rsquo;s first. Exercise turns a gene up or down. A molecule turns
          the same gene up or down. Line up the two rows and count how often
          they agree. That&rsquo;s the whole idea, and it&rsquo;s what the toy
          at the top does, with real numbers.
        </p>
        <p>
          The proper version of counting is called Fisher&rsquo;s exact test,
          which asks if two lists overlap more than luck would. Lily ran it
          twice, once in the same direction and once in the opposite one. A
          molecule only stays if it matches one and not the other. Some
          chemicals move thousands of genes, and without that rule they&rsquo;d
          match everything.
        </p>
        <p>
          There&rsquo;s one more trick. Your genes change through the day
          anyway, even if you sit still. So you take what changed in the people
          who exercised, and subtract what changed in the people who
          didn&rsquo;t. Skip that and you&rsquo;re partly measuring the time of
          day.
        </p>
      </Entry>

      <Entry when="Sat 16:09" title="The answer depends on when you look">
        <p>
          Same blood, same kind of exercise, same code. The only thing that
          changes here is when the sample was taken.
        </p>
        <Bars
          rows={WHEN}
          label="molecules whose measured effect matches, blood, endurance"
        >
          Twenty minutes in, 66 molecules match. Just after you stop, 539 do. A
          day later only one gene is still different, so there&rsquo;s nothing
          left to match.
        </Bars>
        <p>
          Counting them is harder than it sounds. The same drug turns up at
          different doses, in different cells, under different names. Those 539
          started as 1,596 rows.
        </p>
      </Entry>

      <Entry when="same day" title="And then you read the list">
        <Bars
          rows={OFTEN}
          label="how many of the 8 blood contrasts each compound matched"
          max={8}
        >
          Resveratrol is the one people actually study for this. The red ones
          are cancer drugs, or things that work like them.
        </Bars>
        <p>
          The strongest match of the whole project, just after exercise, is
          phosgene. As in the chemical weapon. It isn&rsquo;t a bug. Our best
          guess is that a cell in serious trouble switches on some of the same
          genes as a hard workout, and a test that counts genes can&rsquo;t tell
          a run from a poisoning.
        </p>
        <p>
          So a match here is something to look into, and definitely not
          something to take.
        </p>
      </Entry>

      <Entry
        when="Sat 12:01"
        title="Pick the target before you look at anything"
      >
        <p>
          Now mine. If you try enough things, something will always look good.
          So I picked one question first and froze it: human muscle, 24 hours
          after endurance exercise. Of the 922 genes in both datasets, 67 go up
          and 36 go down. A molecule scores well if it pushes the 67 up and the
          36 down.
        </p>
        <p>
          Then I wrote down what would count as a hit, before looking. It has to
          beat ten thousand fake versions made by picking genes at random. Then
          it has to beat a harder set of fakes, where genes that normally move
          together still do. Both, or it doesn&rsquo;t count.
        </p>
      </Entry>

      <Entry
        when="Sat 13:39"
        title="The models were good at the wrong question"
      >
        <p>
          I tried four models that other people had already trained. The best
          one, TranSiGen, was good at its actual job. Give it a molecule it
          hasn&rsquo;t seen and its guess lines up with the real measurement at
          0.62, where 1 is perfect and 0 is useless. But I was asking it
          something else.
        </p>
        <Questions />
        <p>
          Then I tried to rank all 8,228 molecules. To do that I had to give
          every one of them the same average starting point, and the score on my
          check went from 0.16 to &minus;0.26. So that ranking is worse than
          useless. It&rsquo;s still in the repo, with every row marked as not to
          be used.
        </p>
      </Entry>

      <Entry when="same day" title="Zero out of 26, then zero out of 167">
        <Nulls />
        <p>
          Those are the 26 molecules I had real measurements for. Half of them
          score above zero, which looks promising until you draw the random ones
          underneath. Then I widened it to 167. One got past the easy fakes and
          none got past the hard ones. So, zero.
        </p>
        <p>
          I had one backup idea, which was to look only at the genes that make
          energy. It did worse. At the top of that file there&rsquo;s a rule:{" "}
          <q>do not relax coverage rules to create hits</q>. It would&rsquo;ve
          been very easy to.
        </p>
        <p>
          That doesn&rsquo;t mean there&rsquo;s nothing out there. It means
          nothing in this set of molecules passed, for this one question, with
          these 922 genes.
        </p>
      </Entry>

      <Entry when="Sat 14:22" title="Showing a negative result to people">
        <p>
          How do you show people a no? I made a dashboard with five screens:
          where the data came from, what the molecules do, how the models did,
          what the evidence says, and how it all fits together.
        </p>
        <Versions
          ratio="1400 / 565"
          alt="The evidence dashboard"
          shots={[
            {
              file: "prompt2pump-dash-sources.webp",
              when: "sources",
              text: "Two datasets, 922 shared genes, 67 up and 36 down.",
            },
            {
              file: "prompt2pump-dash-responses.webp",
              when: "responses",
              text: "What a molecule actually does to a cell.",
            },
            {
              file: "prompt2pump-dash-models.webp",
              when: "models",
              text: "Four pretrained models, scored against measurements.",
            },
            {
              file: "prompt2pump-dash-evidence.webp",
              when: "evidence",
              text: "0 of 26 pass both tests.",
            },
            {
              file: "prompt2pump-dash-pipeline.webp",
              when: "pipeline",
              text: "Every step, with the files it wrote.",
            },
          ]}
        />
        <p>
          There&rsquo;s also a one-page version for the rest of the team, with a
          card for each step and how far it got. One of the cards just says do
          not use for selection.
        </p>
        <Pic
          file="prompt2pump-route.webp"
          w={1400}
          h={632}
          alt="A five-step summary page: set a target, check prediction, test the match, widen the search, try a shared baseline"
        >
          I called it &ldquo;Where this route stopped&rdquo;.
        </Pic>
      </Entry>

      <Entry title="What&rsquo;s broken">
        <p>
          The live site is mostly empty right now. It asks for the big list of
          molecules, gets a 404, and falls back to three demo ones. So I
          haven&rsquo;t linked it.
        </p>
        <Pic
          file="prompt2pump-live.webp"
          w={1400}
          h={815}
          alt="The deployed site, showing a reference map with only three labelled dots"
        >
          Three dots: aspirin, caffeine, ibuprofen. The other 8,000 never load.
        </Pic>
        <p>
          You also can&rsquo;t run my half again from scratch. The data was 18
          GB, so it never went in the repo, and that copy is gone. The results
          and the checks are saved. If I did it again, I wouldn&rsquo;t bet
          everything on one tissue at one hour, because Lily&rsquo;s chart shows
          how much the hour changes.
        </p>
      </Entry>
      <p className="thanks">
        Built with Lily Taub, SeonMin Kim, Daniel Zhu and Jimmy Zhen. Exercise
        data from <Out to="https://motrpac-data.org/">MoTrPAC</Out>, chemical
        responses through the Ma&rsquo;ayan lab&rsquo;s Perturb-Seqr, structures
        from PubChem and RDKit, embeddings from IBM&rsquo;s MoLFormer-XL.
        Pathway membership is Reactome release 97 (CC0), swapped in before
        scoring because the first source&rsquo;s licence was unclear. None of
        this is medical advice.
      </p>
    </>
  );
}
