import { Bars, Entry, Facts, Versions } from "@/components/notebook";
import { Out, Pic, Thanks } from "@/components/story-bits";
import { Slope, Tabs } from "./lumen-parts";

export default function Story() {
  return (
    <>
      <p>
        Put your mouse away and try to read a Wikipedia article with just the
        Tab key. The article&rsquo;s first link is press 68. Everything before
        that is menus.
      </p>
      <p>
        That&rsquo;s how the web works if you can&rsquo;t use a mouse, and a
        screen reader reads those menus out loud. Every site could fix this. One
        study checked the top million home pages and found problems on 95.9% of
        them, so we didn&rsquo;t wait. You give Lumen a link and it rebuilds the
        page as plain words.
      </p>
      <Facts
        rows={[
          ["you give it", "any public link"],
          ["you get", "a summary, sections, a page map"],
          ["the whole engine", "one file, 530 lines"],
          ["packages it installs", "none"],
        ]}
      />

      <Entry when="Fri 3 Jul, 15:33" title="Throw most of it away">
        <p>
          The first step has no AI in it. Lumen downloads the page and cuts:
          scripts, styles, menus, footers, forms, sidebars. It keeps the
          headings, up to 40 links, and the text of the main part.
        </p>
        <Bars
          label="Wikipedia's page on screen readers, bytes in and characters out"
          rows={[
            {
              name: "comes in",
              value: 183706,
              more: "The page as the browser gets it, code and all.",
            },
            {
              name: "goes to the AI",
              value: 11000,
              tone: "main",
              more: "The words, cut off at a fixed limit. Long articles lose their end.",
            },
          ]}
        >
          About 6% is left. The 11,000 is a hard limit, so a long article loses
          its ending.
        </Bars>
        <p>
          Then a language model, DeepSeek, rewrites that at an 8th-grade reading
          level. It has to answer in a strict shape: a summary, three to six
          sections, a few things you can do. Models don&rsquo;t always do as
          they&rsquo;re told, so there&rsquo;s a second bit of code just for
          rescuing messy answers.
        </p>
      </Entry>

      <Entry when="Fri 3 Jul, 15:48" title="Before and after">
        <Versions
          ratio="1280 / 720"
          alt="Wikipedia's article on screen readers"
          shots={[
            {
              file: "lumen-wiki-before.webp",
              when: "before",
              text: "Wikipedia. Three menus and a notice around one article.",
            },
            {
              file: "lumen-wiki-after.webp",
              when: "after",
              text: "Lumen. The article, a map of it, and the useful buttons.",
            },
          ]}
        >
          The second one is a frame from our demo, with the real model writing.
          The rebuild took about 21 seconds, and the video speeds that up.
        </Versions>
        <p>
          The page it makes is ordinary HTML with real headings, a skip link and
          a live region, which is how a page tells a screen reader that
          something changed. You can make the text bigger, turn the contrast up,
          or have it read to you.
        </p>
      </Entry>

      <Entry when="Fri 3 Jul, 16:11" title="Then you can ask it things">
        <p>
          Sometimes the answer is one click away. So the model gets one tool,
          called <code>open_link</code>, and it can use it on links from the
          page you gave it.
        </p>
        <Pic
          file="lumen-ask.webp"
          w={950}
          h={390}
          alt="Lumen answering the question: what are the main ways screen readers get information from the page?"
        >
          A real question and a real answer, from the same demo.
        </Pic>
        <p>
          The first version could open one page. Thirty-eight minutes later it
          was a loop: read, decide, open another, up to three deep. It shows you
          every link it opened, so you can check it.
        </p>
      </Entry>

      <Entry when="Fri 3 Jul, 16:11" title="A stranger is aiming your server">
        <p>
          Think about what we&rsquo;d built. Anyone can type an address and our
          server goes and gets it. So type the address of the server&rsquo;s own
          insides, and it fetches those too. That trick is called SSRF, and our
          first version would have fallen for it.
        </p>
        <p>
          Now a guard reads every address first. Private networks are out, and
          so is the special address where cloud machines keep their passwords.
          Writing an address as one long number to sneak it through is out as
          well. A redirect can point somewhere new, so each hop gets checked
          again, four at most.
        </p>
        <p>
          One hole is left. A name can look safe when we check it and point
          somewhere else a moment later, and where we run we can&rsquo;t see
          that happen. It&rsquo;s written in the README.
        </p>
        <p>
          The same commit took the hype out of that README. Its name is
          &ldquo;Harden and de-hype&rdquo;.
        </p>
      </Entry>

      <Entry when="28 Dec 2026" title="345 presses">
        <p>
          There are no measurements from the day itself, so we went back. The
          live model wasn&rsquo;t reachable any more. So this is Lumen&rsquo;s
          real page and real code, filled with each site&rsquo;s own words
          instead of the rewrite. It tests the page we built, and says nothing
          about the writing.
        </p>
        <Tabs />
        <Bars
          label="Presses of Tab to get through the page"
          rows={[
            {
              name: "Wikipedia",
              value: 345,
              more: "The screen reader article.",
            },
            {
              name: "MDN",
              value: 251,
              more: "Mozilla's guide to accessibility.",
            },
            { name: "Craigslist", value: 248, more: "The San Francisco page." },
            { name: "Hacker News", value: 200, more: "The front page." },
            {
              name: "W3C",
              value: 123,
              more: "Their introduction to accessibility.",
            },
            {
              name: "any, in Lumen",
              value: 18,
              tone: "main",
              more: "Always 18, because it's always the same page underneath.",
            },
          ]}
        >
          Two of these are guides to making pages accessible.
        </Bars>
      </Entry>

      <Entry when="28 Dec 2026" title="Full marks, and a mistake">
        <p>
          Lighthouse is Google&rsquo;s checker, the one built into Chrome. It
          gives a page a score for accessibility.
        </p>
        <Slope />
        <p>
          A 100 doesn&rsquo;t mean perfect. A stricter checker, axe, found two
          faults on every page Lumen makes, and they&rsquo;re ours. The buttons
          for smaller and bigger text show &ldquo;A−&rdquo; and &ldquo;A+&rdquo;
          but are named something else, so if you work your computer by voice,
          saying what you see might not press them. W3C&rsquo;s own page had no
          faults until we rebuilt it.
        </p>
      </Entry>

      <Entry when="28 Dec 2026" title="Where it falls over">
        <p>
          ESPN&rsquo;s home page is 271,966 bytes of code. Lumen found 52
          characters of text in it. Lumen doesn&rsquo;t run scripts, so a page
          that builds itself with them looks nearly blank. It still scored 100,
          because an empty page has nothing wrong with it.
        </p>
        <p>
          We also never tested it with people who use a screen reader every day.
          That&rsquo;s the test that counts. The live site is locked right now,
          but{" "}
          <Out to="https://github.com/PranavAchar01/lumen">
            the code is open
          </Out>
          .
        </p>
      </Entry>
      <Thanks>
        It runs on Tencent EdgeOne. The 95.9% is from WebAIM, 2024. The article
        in the pictures is from Wikipedia, CC BY-SA.
      </Thanks>
    </>
  );
}
