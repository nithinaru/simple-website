/*
 * everything on /projects, newest first under each headline. each one needs a
 * toy (see components/toys) and a story (see components/stories) with its
 * slug.
 */

export type Group = "x" | "hackathon" | "research" | "art";

export type Project = {
  slug: string;
  name: string;
  group: Group;
  date: string;
  /** one line, for the list, the top of its page and search results */
  line: string;
  /** what to do with the toy */
  hint: string;
  /** a number that's true of it, for the chip on its name */
  size: string;
  live?: string;
  /** when "Open it" would promise too much */
  liveText?: string;
  source?: string;
  /** the post about it, shown first */
  post?: { id: string; note?: string; tall: readonly [number, number] };
};

export const PROJECTS_TITLE = "Projects by Nithin";
export const PROJECTS_DESCRIPTION =
  "Things Nithin Aruswamy built, posted on X, researched and painted, with how each one was made.";

const REPO = "https://github.com/nithinaru";

export const GROUPS: readonly { id: Group; title: string; note?: string }[] = [
  { id: "art", title: "Art" },
  { id: "research", title: "Research" },
  { id: "x", title: "On X" },
  { id: "hackathon", title: "Hackathons", note: "10+ wins" },
];

const ALL: readonly Project[] = [
  {
    slug: "twenty-squares",
    name: "20 Squares",
    group: "art",
    date: "Oct 2026",
    line: "One canvas, 20 paintings, 11 strips of tape",
    hint: "Pull the tape off. Drag a strip, or tap it.",
    size: "11 × 14 in",
  },
  {
    slug: "in-gods-country",
    name: "In God's Country",
    group: "art",
    date: "Dec 2026",
    line: "I finished an unreleased 2.5 hour Ye film with code",
    hint: "That's my opening. Drag along the film, or pick a place.",
    size: "2:39:03",
  },
  {
    slug: "ordinary-days",
    name: "Ordinary Days",
    group: "art",
    date: "Dec 2026",
    line: "Claude's launch video style, cloned 1:1 by Opus 5.6",
    hint: "Pull the strip. Halfway in, the film runs backwards too.",
    size: "1,063 frames",
    source: `${REPO}/claude-launch`,
    post: { id: "2136870153346277489", tall: [658, 917] },
  },
  {
    slug: "db-cooper",
    name: "Where Did D.B. Cooper Land?",
    group: "x",
    date: "Dec 2026",
    line: "I re-ran the 1971 skyjacker's jump 2,000,000 times",
    hint: "Every dot is one of the real simulated landings. Send more.",
    size: "2,000,000 jumps",
    source: `${REPO}/db-cooper`,
  },
  {
    slug: "lidcordion",
    name: "Lidcordion",
    group: "x",
    date: "Dec 2026",
    line: "I turned a MacBook into a real working accordion",
    hint: "Pull the lid. It only sounds while it's moving. Keys F to ' change the note.",
    size: "8 keys, 1 lid",
    source: `${REPO}/lidcordion`,
    post: {
      id: "2137216466537837041",
      note: "97K views in the first 13 hours.",
      tall: [568, 801],
    },
  },
  {
    slug: "lost-house",
    name: "The Lost Ruin",
    group: "x",
    date: "Dec 2026",
    line: "I found an 1800s ruin that maps lost by 1953",
    hint: "Drag across to take the trees off.",
    size: "61 spots, 1 house",
  },
  {
    slug: "jewel-city",
    name: "Jewel City",
    group: "x",
    date: "Dec 2026",
    line: "San Francisco's lost city of 1915, rebuilt in 3D",
    hint: "Drag to walk round the tower.",
    size: "102,000 jewels",
    live: "https://jewelcity.nithinaruswamy.com",
    source: `${REPO}/jewel-city`,
  },
  {
    slug: "model-picker",
    name: "Model Picker",
    group: "x",
    date: "Nov 2026",
    line: "I rebuilt Claude's model menu as a dot on fire",
    hint: "Drag the dot. Let go and it finds the nearest cell.",
    size: "4 models × 7 levels",
    source: `${REPO}/model-picker`,
  },
  {
    slug: "animation-archive",
    name: "Ark",
    group: "art",
    date: "Dec 2026",
    line: "100 years of hand-made animation on one wall",
    hint: "Pick a key at the bottom, then point at a block.",
    size: "100 films",
  },
  {
    slug: "etch",
    name: "Etch",
    group: "art",
    date: "Nov 2026",
    line: "Any song becomes a giant cone of laser light",
    hint: "Drag to bend a real sound wave into the cone.",
    size: "6 lights",
    live: "https://etch.chat",
    source: `${REPO}/exposure`,
  },
  {
    slug: "celestial",
    name: "Celestial",
    group: "art",
    date: "Nov 2026",
    line: "Live auroras and exploding meteors, on one globe",
    hint: "Drag to spin it. The green only shows where it's night.",
    size: "198 fireballs",
    live: "https://celestial-wine.vercel.app",
    source: `${REPO}/celestial`,
  },
  {
    slug: "wish-you-were-here",
    name: "Wish You Were Here",
    group: "hackathon",
    date: "Nov 2026",
    line: "A 3D house built from your group's photos",
    hint: "Add a friend's photos, then drag to turn the house.",
    size: "80 commits, one day",
    live: "https://nithinaru.github.io/openhouse/prototype/",
    liveText: "Open the scripted demo",
    source: "https://github.com/nithinaru/openhouse",
  },
  {
    slug: "good-company",
    name: "Good Company",
    group: "hackathon",
    date: "Nov 2026",
    line: "Five AIs agreed on dinner in 3:40, no secrets out",
    hint: "A real run. Switch to the chief's view and the secrets go dark.",
    size: "0 of 5 readable",
    source: `${REPO}/goodcompany`,
  },
  {
    slug: "bara",
    name: "Bara",
    group: "hackathon",
    date: "Oct 2026",
    line: "Describe a gadget, get a full circuit board design",
    hint: "Pull it apart.",
    size: "240 s to route",
    live: "https://tangible.parts",
    source: "https://github.com/PranavAchar01/bara",
  },
  {
    slug: "weaver",
    name: "Weaver",
    group: "hackathon",
    date: "Oct 2026",
    line: "It hacks your code, fixes it, then hacks it again",
    hint: "Tear a thread. Each one is a real hole, with the patch that fixed it.",
    size: "16 of 17 fixed",
    source: "https://github.com/PranavAchar01/weaver",
  },
  {
    slug: "player-two",
    name: "Player Two",
    group: "hackathon",
    date: "Sep 2026",
    line: "We turned YouTube workouts into robot training data",
    hint: "Real results. Pick a move and watch the robot copy it.",
    size: "22 of 68 kept",
    live: "https://player-two-site.vercel.app",
    source: "https://github.com/PranavAchar01/player-two",
  },
  {
    slug: "prompt2pump",
    name: "Prompt2Pump",
    group: "hackathon",
    date: "Sep 2026",
    line: "We searched 8,228 molecules for exercise in a pill",
    hint: "Black is what exercise does to each gene. Blue means the molecule agrees. Pick another.",
    size: "0 of 26 passed",
    source:
      "https://github.com/Stanford-Bioinformatics-Center/multiomics-hackathon-2026-track-5",
  },
  {
    slug: "scrutineer",
    name: "Scrutineer",
    group: "hackathon",
    date: "Sep 2026",
    line: "An AI that finds its own weak spot and rewrites it",
    hint: "Swap parts until only the swapped page passes. Then rewrite it.",
    size: "2 fixes in 3 runs",
    live: "https://scrutineer-demo.vercel.app/?demo",
    liveText: "Open the demo (a scripted run)",
    source: "https://github.com/PranavAchar01/CoreWeave-Hacks-2026",
  },
  {
    slug: "prelude",
    name: "Prelude",
    group: "hackathon",
    date: "Aug 2026",
    line: "An AI that takes your medical history by talking",
    hint: "Touch something Priya said to see where it lands. She's made up.",
    size: "87 commits",
    source: "https://github.com/TarunYadgirkar/Medplum-Hackathon",
  },
  {
    slug: "foundry",
    name: "Foundry",
    group: "hackathon",
    date: "Aug 2026",
    line: "An AI that invents, builds and runs whole shops",
    hint: "Name a shop. The same name always gets the same look.",
    size: "1,244,160 looks",
    live: "https://foundry-biz-eight.vercel.app",
    liveText: "Open the dashboard",
    source: "https://github.com/PranavAchar01/foundry",
  },
  {
    slug: "popper",
    name: "Popper",
    group: "hackathon",
    date: "Jul 2026",
    line: "It catches AI code that only claims to be fixed",
    hint: "These tests really run, in your browser, on the old code and the new.",
    size: "4 tests, run twice",
    source: "https://github.com/TarunYadgirkar/Daytona-Hacksprint",
  },
  {
    slug: "lumen",
    name: "Lumen",
    group: "hackathon",
    date: "Jul 2026",
    line: "We cut a web page from 345 Tab presses to 18",
    hint: "Pull to calm it down.",
    size: "345 stops to 18",
    source: "https://github.com/PranavAchar01/lumen",
  },
  {
    slug: "healthflow",
    name: "HealthFlow",
    group: "hackathon",
    date: "May 2026",
    line: "A paramedic talks, nine AIs write the record",
    hint: "Play the call. Watch what one word does.",
    size: "9 agents",
    live: "https://healthflow-911.vercel.app",
    liveText: "Open the 911 screen",
    source: "https://github.com/PranavAchar01/HealthFlow-ApifyxScalekit",
  },
  {
    slug: "truffle",
    name: "Truffle",
    group: "research",
    date: "Jul 2026",
    line: "Plain English in, a provably optimal portfolio out",
    hint: "Drag the limit down until the truffle won't close.",
    size: "439 tests",
    source: "https://github.com/nithinaru/Truffle",
  },
  {
    slug: "therapeuo",
    name: "Therapeuo",
    group: "research",
    date: "May 2026",
    line: "A shoe insole that tells you when you overdo it",
    hint: "Grab a layer and pull. Tap one to see what it does.",
    size: "Under 3 mm",
    live: "https://therapeuo.xyz",
    source: "https://github.com/omjoshi0925/Therapeuo-1",
  },
  {
    slug: "terran",
    name: "Terran",
    group: "research",
    date: "2024 to 2026",
    line: "We designed a whole farm that fits in one frame",
    hint: "Build it up, one stage at a time.",
    size: "3 tiers, no soil",
  },
];

/** in the order the page has them, so "next" goes down the list */
export const SHOWN: readonly Project[] = GROUPS.flatMap((g) =>
  ALL.filter((p) => p.group === g.id),
);
