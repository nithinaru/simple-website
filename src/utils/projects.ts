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
  { id: "x", title: "On X" },
  { id: "hackathon", title: "Hackathons", note: "10+ wins" },
  { id: "research", title: "Research" },
  { id: "art", title: "Art" },
];

const ALL: readonly Project[] = [
  {
    slug: "twenty-squares",
    name: "20 squares",
    group: "art",
    date: "11 × 14 in",
    line: "One canvas, 20 paintings, 11 strips of tape",
    hint: "Pull the tape off. Drag a strip, or tap it.",
    size: "22.6 × 30 cm",
  },
  {
    slug: "in-gods-country",
    name: "In God's Country",
    group: "art",
    date: "Dec 2026",
    line: "An unreleased Ye film, re-cut with code",
    hint: "Drag along the film, or pick a place.",
    size: "2:39:03",
  },
  {
    slug: "ordinary-days",
    name: "ordinary days",
    group: "art",
    date: "Dec 2026",
    line: "A 42 second film that Python edited, frame by frame",
    hint: "Pull the strip. Halfway in, the film runs backwards too.",
    size: "1,063 frames",
    source: `${REPO}/claude-launch`,
    post: { id: "2136870153346277489", tall: [658, 917] },
  },
  {
    slug: "db-cooper",
    name: "Where did D.B. Cooper land?",
    group: "x",
    date: "Dec 2026",
    line: "He jumped once. I made him do it two million times",
    hint: "Every dot is one of the real simulated landings. Send more.",
    size: "2,000,000 jumps",
    source: `${REPO}/db-cooper`,
  },
  {
    slug: "lidcordion",
    name: "lidcordion",
    group: "x",
    date: "Dec 2026",
    line: "A hidden sensor turned my MacBook into an accordion",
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
    name: "The house under the forest",
    group: "x",
    date: "Dec 2026",
    line: "I deleted a forest and found a hidden farmhouse",
    hint: "Drag across to take the trees off.",
    size: "61 spots, 1 house",
  },
  {
    slug: "jewel-city",
    name: "Jewel City",
    group: "x",
    date: "Dec 2026",
    line: "A lost 1915 world's fair you can walk around in",
    hint: "Drag to walk round the tower.",
    size: "102,000 jewels",
    live: "https://jewelcity.nithinaruswamy.com",
    source: `${REPO}/jewel-city`,
  },
  {
    slug: "etch",
    name: "etch",
    group: "art",
    date: "Nov 2026",
    line: "Play a song and a laser draws its actual waveform",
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
    line: "The sky's rare events, live on an engraved globe",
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
    line: "A house with only the rooms you photographed",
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
    line: "AI agents plan dinner without spilling your secrets",
    hint: "Set the price of dinner and see who drops out.",
    size: "0 of 5 readable",
    source: `${REPO}/goodcompany`,
  },
  {
    slug: "bara",
    name: "Bara",
    group: "hackathon",
    date: "Oct 2026",
    line: "Type a gadget, get a real circuit board design",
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
    line: "It fixes your code, then attacks it to make sure",
    hint: "Tear a thread and watch.",
    size: "16 of 17 fixed",
    source: "https://github.com/PranavAchar01/weaver",
  },
  {
    slug: "player-two",
    name: "Player Two",
    group: "hackathon",
    date: "Sep 2026",
    line: "It watches YouTube, a robot learns the move",
    hint: "Drag through six real seconds of a person, and the robot copying them.",
    size: "22 of 68 kept",
    live: "https://player-two-site.vercel.app",
    source: "https://github.com/PranavAchar01/player-two",
  },
  {
    slug: "prompt2pump",
    name: "Prompt2Pump",
    group: "hackathon",
    date: "Sep 2026",
    line: "Is there a pill that looks like a run?",
    hint: "Switch molecule. Blue means it pushed that gene the way exercise does.",
    size: "0 of 26 passed",
    source:
      "https://github.com/Stanford-Bioinformatics-Center/multiomics-hackathon-2026-track-5",
  },
  {
    slug: "scrutineer",
    name: "Scrutineer",
    group: "hackathon",
    date: "Sep 2026",
    line: "An AI that finds its weakest part and rewrites it",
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
    line: "It turns 'not sure' into a question, not a fact",
    hint: "Touch something Priya said to see where it lands. She's made up.",
    size: "87 commits",
    source: "https://github.com/TarunYadgirkar/Medplum-Hackathon",
  },
  {
    slug: "foundry",
    name: "Foundry",
    group: "hackathon",
    date: "Aug 2026",
    line: "1,244,160 possible shops. Your name picks one",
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
    line: "Two green ticks can prove absolutely nothing",
    hint: "Tap a tick or a cross. Only one of the four proves the fix.",
    size: "4 tests, run twice",
    source: "https://github.com/TarunYadgirkar/Daytona-Hacksprint",
  },
  {
    slug: "lumen",
    name: "Lumen",
    group: "hackathon",
    date: "Jul 2026",
    line: "345 presses of Tab to read a page. We got it to 18",
    hint: "Pull to calm it down.",
    size: "345 stops to 18",
    source: "https://github.com/PranavAchar01/lumen",
  },
  {
    slug: "healthflow",
    name: "HealthFlow",
    group: "hackathon",
    date: "May 2026",
    line: "Nine agents write the record. One can say no",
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
    line: "The AI fills in a form. Maths picks the split",
    hint: "Drag the limit down until the truffle won't close.",
    size: "439 tests",
    source: "https://github.com/nithinaru/Truffle",
  },
  {
    slug: "terran",
    name: "Terran",
    group: "research",
    date: "2024 to 2026",
    line: "From a robot tractor to a farm in a frame",
    hint: "Build it up, one stage at a time.",
    size: "3 tiers, no soil",
  },
];

/** in the order the page has them, so "next" goes down the list */
export const SHOWN: readonly Project[] = GROUPS.flatMap((g) =>
  ALL.filter((p) => p.group === g.id),
);
