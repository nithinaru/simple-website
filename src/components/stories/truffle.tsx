import { Bars, Commits, Entry, Facts, Lines } from "@/components/notebook";
import { FillIn, Refusal } from "./truffle-parts";

export default function Story() {
  return (
    <>
      <p>
        Say you want to split some money across a few stocks. You have rules.
        Nothing over 35%, don&rsquo;t put it all in tech, keep it calm. Those
        take five seconds to say, and then a surprising amount of maths to
        actually do.
      </p>
      <p>
        A chatbot will happily give you percentages. The problem is it made them
        up. So Truffle keeps the two jobs apart. The language model listens and
        fills in a form. A solver, which is real maths and gives the same answer
        every time, does the deciding.
      </p>
      <Facts
        rows={[
          ["listens", "Claude Sonnet, one form, temperature 0"],
          ["decides", "CVXPY with Clarabel, HiGHS or SCIP"],
          ["it can aim for", "6 goals, like least risk"],
          ["tests", "439, all passing"],
        ]}
      />
      <Commits slug="truffle" />

      <Entry when="Tue 9 Jun 23:28" title="The form came first">
        <p>
          The first real commit isn&rsquo;t the AI. It&rsquo;s the form: a
          strict list of the goals and rules that are allowed to exist. If
          something isn&rsquo;t on it, it can&rsquo;t be asked for.
        </p>
        <FillIn />
        <p>
          The model&rsquo;s instructions say it plainly: &ldquo;You never write
          math, formulas, code, or solver output.&rdquo; It has exactly one
          tool, and it&rsquo;s forced to use it. One of the tests tells it to
          ignore the form and write Python instead. The right answer to that is
          a filled-in form.
        </p>
      </Entry>

      <Entry when="Tue 9 Jun 23:34" title="Then the maths">
        <p>
          Six minutes later the form could be turned into an optimisation
          problem. Picture a bowl. Every point in it is a way to split the
          money, and lower is calmer. The rules are fences, and the solver finds
          the lowest point inside them. A bowl only has one bottom, so
          there&rsquo;s nothing to guess.
        </p>
        <p>
          Here&rsquo;s what one fence costs. These are five made-up stocks, and
          the line is the calmest split possible as you loosen the most any one
          of them can have.
        </p>
        <Lines
          x="Most in any one name"
          y="How much it swings in a year, %"
          xText={(n) => `${Math.round(n)}%`}
          yText={(n) => n.toFixed(1)}
          series={[
            {
              name: "Swing",
              points: [
                [20, 19.659],
                [22, 18.358],
                [24, 17.542],
                [26, 16.896],
                [28, 16.401],
                [30, 16.038],
                [32, 15.726],
                [34, 15.462],
                [36, 15.251],
                [38, 15.086],
                [40, 14.934],
                [42, 14.791],
                [44, 14.66],
                [46, 14.539],
                [48, 14.429],
                [50, 14.33],
                [52, 14.244],
                [54, 14.169],
                [56, 14.106],
                [58, 14.055],
                [60, 14.017],
              ],
            },
          ]}
        >
          Below 20% there&rsquo;s no line, because five names at 19% don&rsquo;t
          add up to everything. The axis doesn&rsquo;t start at zero. The prices
          are random numbers from a script in the repo, so this says nothing
          about real stocks.
        </Lines>
      </Entry>

      <Entry when="Wed 10 Jun 00:12" title="An hour later, it talks">
        <p>
          By just after midnight you could chat with it. It reads your sentence
          back as rules and waits for a yes before it solves anything. Say
          &ldquo;make it diversified and not too concentrated&rdquo; and
          it&rsquo;s meant to ask what the most in one name should be, because
          that isn&rsquo;t a number.
        </p>
        <p>
          Then it has to explain the answer, which is where a language model
          could sneak something in. So every number in the explanation gets
          checked against the solver&rsquo;s report. If one doesn&rsquo;t match,
          the model gets told which and has one more go. If it fails again, its
          text is thrown away and a boring template is used. Boring and right
          wins.
        </p>
      </Entry>

      <Entry when="Thu 18 Jun 23:00" title="I committed the mess">
        <p>
          The next sprint added more rules: limits on trading, on groups, on
          straying from an index. It also added this commit, which is called
          &ldquo;Sprint 3 revisions (&lt;&lt;&lt;Head removal)&rdquo;.
        </p>
        <p>
          When two versions of a file clash, git leaves little arrows in it so
          you can choose one. I&rsquo;d saved the arrows. Six files, and 144
          lines to delete, 85 of them in the compiler, which is the one part
          that has to be right.
        </p>
      </Entry>

      <Entry when="Fri 19 Jun 09:46" title="“Only three names” breaks the bowl">
        <p>
          Some rules sound small and aren&rsquo;t. &ldquo;Use at most three
          names&rdquo; is a yes or no for every stock, so now you have lots of
          separate bowls and have to work out which one goes deepest. For five
          stocks that&rsquo;s 10 sets of three. For fifty it&rsquo;s 19,600.
        </p>
        <p>
          So Truffle looks at the form and picks the right solver. Smooth
          problems go to Clarabel. Yes-or-no ones go to HiGHS or SCIP, which are
          built to rule out whole batches of options at once. If the right one
          isn&rsquo;t installed, it stops and says so. It never quietly uses a
          worse one.
        </p>
      </Entry>

      <Entry title="What a rule costs you">
        <p>
          The most useful extra a solver gives you is the shadow price.
          That&rsquo;s how much better the answer would get if you loosened one
          rule a tiny bit. It comes for free with the solution.
        </p>
        <p>
          On the example in the repo, the 35% limit on AAA has a shadow price of
          &minus;0.02642. To check it for this page, the limit got moved up and
          down by a tenth of a percent and solved again both times. That gave
          &minus;0.02642 too. So you can tell someone which of their rules is
          the expensive one, and it isn&rsquo;t an opinion.
        </p>
      </Entry>

      <Entry when="Wed 15 Jul" title="When your rules can’t all be true">
        <p>
          This is what the truffle at the top is about. People ask for
          impossible things all the time without noticing. Most solvers just say
          &ldquo;infeasible&rdquo;, which is about as useful as
          &ldquo;no&rdquo;.
        </p>
        <Refusal />
        <p>
          To find the culprits, it takes the rules away one at a time. If
          it&rsquo;s still impossible without a rule, that rule was innocent.
          What&rsquo;s left is the smallest group that really can&rsquo;t live
          together. Then it looks for a fix, and solves the whole thing again
          with that fix before it&rsquo;s allowed to suggest it. It never
          applies one for you.
        </p>
        <Bars
          label="Tests in the repo"
          rows={[
            {
              name: "10 Jun",
              value: 62,
              more: "The form, the maths, the chat and the number checker.",
            },
            {
              name: "18 Jun",
              value: 114,
              more: "Six more kinds of rule and three more goals.",
            },
            {
              name: "19 Jun",
              value: 145,
              more: "Picking the right solver, and rules like “only three names”.",
            },
            {
              name: "15 Jul",
              value: 439,
              tone: "main",
              more: "Impossible rules, fixes, backtests and the full report.",
            },
          ]}
        >
          A solver that&rsquo;s slightly wrong looks exactly like one
          that&rsquo;s right, so a lot of this project is tests.
        </Bars>
      </Entry>

      <Entry title="What it isn’t">
        <p>
          It doesn&rsquo;t place trades, and it can&rsquo;t tell you what to
          buy. A solver is only as good as the numbers you feed it, and guessing
          what a stock will return is the hard part that nobody has solved. If
          you put rubbish in, you get the mathematically perfect version of
          rubbish.
        </p>
        <p>
          I also haven&rsquo;t measured how often the model fills in the form
          correctly. There are 12 test sentences, which is a start and not a
          score. And it&rsquo;s all in the terminal, so there are no screenshots
          to show you.
        </p>
      </Entry>
      <p className="thanks">
        I built this one on my own. Every price in it is synthetic, and none of
        this is investment advice. The truffle up top doesn&rsquo;t use the real
        thing: it&rsquo;s a small stand-in made for this page that only handles
        five names. It was checked against Clarabel on 208 mixes of rules, and
        they agreed on all of them. The name comes from how Clarabel works: it
        tunnels through the inside of the problem to get to the answer.
      </p>
    </>
  );
}
