/*
 * everything on /projects, newest first under each headline. each one needs a
 * toy (see components/toys) and a story (see components/stories.tsx) with its
 * slug.
 */

export type Group = "x" | "hackathon" | "startup" | "art";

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
  source?: string;
  /** the post about it, shown first */
  post?: { id: string; note?: string };
};

export const PROJECTS_TITLE = "Projects by Nithin";
export const PROJECTS_DESCRIPTION =
  "Things Nithin Aruswamy posted on X, built at hackathons and made as art, each with a small toy to play with.";

const REPO = "https://github.com/nithinaru";

export const GROUPS: readonly { id: Group; title: string; note?: string }[] = [
  { id: "x", title: "On X" },
  { id: "hackathon", title: "Hackathons", note: "10+ wins" },
  { id: "startup", title: "Startups" },
  { id: "art", title: "Art" },
];

const ALL: readonly Project[] = [
  {
    slug: "twenty-squares",
    name: "Twenty squares",
    group: "art",
    date: "11 × 14 in",
    line: "Twenty small paintings on one canvas, and a lot of tape",
    hint: "Pull the tape off. Drag a strip, or tap it.",
    size: "20 squares",
  },
  {
    slug: "in-gods-country",
    name: "In God's Country",
    group: "art",
    date: "Dec 2026",
    line: "My re-edit of a Ye film that never came out",
    hint: "Drag the road. Every sign stands at the minute its title comes up.",
    size: "2:39:03",
  },
  {
    slug: "ordinary-days",
    name: "ordinary days",
    group: "art",
    date: "Dec 2026",
    line: "A 42 second film with every frame drawn by Python",
    hint: "Pull the strip. Halfway in, the film runs backwards too.",
    size: "42 seconds",
    source: `${REPO}/claude-launch`,
    post: { id: "2136870153346277489" },
  },
  {
    slug: "db-cooper",
    name: "Where did D.B. Cooper land?",
    group: "x",
    date: "Dec 2026",
    line: "His 1971 jump, simulated two million times",
    hint: "Every dot is one of the real simulated landings. Send more.",
    size: "2,000,000 jumps",
    source: `${REPO}/db-cooper`,
  },
  {
    slug: "lidcordion",
    name: "lidcordion",
    group: "x",
    date: "Dec 2026",
    line: "A MacBook you play like an accordion, then flap like a bird",
    hint: "Pull the lid. It only sounds while it's moving. Keys F to ' change the note.",
    size: "8 keys, 1 lid",
    source: `${REPO}/lidcordion`,
    post: {
      id: "2137216466537837041",
      note: "97K views in the first 13 hours.",
    },
  },
  {
    slug: "lost-house",
    name: "The house under the forest",
    group: "x",
    date: "Dec 2026",
    line: "An 1800s cellar hole, found with free laser scans",
    hint: "Drag across to take the trees off.",
    size: "61 spots, 1 house",
    source: `${REPO}/ct-lidar-house`,
  },
  {
    slug: "jewel-city",
    name: "Jewel City",
    group: "x",
    date: "Dec 2026",
    line: "San Francisco's 1915 world's fair, back on its own ground",
    hint: "Drag through 111 years. Watch which building stays.",
    size: "102,000 jewels",
    live: "https://jewelcity.nithinaruswamy.com",
    source: `${REPO}/jewel-city`,
  },
  {
    slug: "etch",
    name: "etch",
    group: "art",
    date: "Nov 2026",
    line: "Laser light burned onto film by whatever you play",
    hint: "Move across it to lean the light.",
    size: "6 lights",
    live: "https://etch.chat",
    source: `${REPO}/exposure`,
  },
  {
    slug: "celestial",
    name: "Celestial",
    group: "art",
    date: "Nov 2026",
    line: "The rare things in Earth's sky right now, on one globe",
    hint: "Drag to spin it. The green only shows where it's night.",
    size: "200 fireballs",
    live: "https://celestial-wine.vercel.app",
    source: `${REPO}/celestial`,
  },
  {
    slug: "good-company",
    name: "Good Company",
    group: "hackathon",
    date: "Nov 2026 · 1st place",
    line: "Agents that book your coffee chat and keep your secrets",
    hint: "Set the price of dinner and see who drops out.",
    size: "0 of 5 leaked",
    source: `${REPO}/goodcompany`,
  },
  {
    slug: "bara",
    name: "Bara",
    group: "hackathon",
    date: "Oct 2026 · 1st and 2nd place",
    line: "Describe a gadget and it designs one you can build",
    hint: "Pull it apart.",
    size: "135 boards to learn from",
    live: "https://tangible.parts",
    source: "https://github.com/PranavAchar01/bara",
  },
  {
    slug: "weaver",
    name: "Weaver",
    group: "hackathon",
    date: "Oct 2026",
    line: "A spider that finds holes in your code and mends them",
    hint: "Tear a thread and watch.",
    size: "16 of 17 fixed",
    source: "https://github.com/PranavAchar01/weaver",
  },
  {
    slug: "player-two",
    name: "Player Two",
    group: "hackathon",
    date: "Sep 2026 · 1st place",
    line: "Videos of people in, lessons for robots out",
    hint: "Grab a blue hand. The robot copies you.",
    size: "0 humans in the loop",
    live: "https://player-two-site.vercel.app",
    source: "https://github.com/PranavAchar01/player-two",
  },
  {
    slug: "prompt2pump",
    name: "Prompt2Pump",
    group: "hackathon",
    date: "Sep 2026 · 1st place",
    line: "Looking for molecules that act like exercise",
    hint: "Every dot is a molecule. Change when you look.",
    size: "539 matches",
    live: "https://prompt2pump.vercel.app",
    source:
      "https://github.com/Stanford-Bioinformatics-Center/multiomics-hackathon-2026-track-5",
  },
  {
    slug: "scrutineer",
    name: "Scrutineer",
    group: "hackathon",
    date: "Sep 2026",
    line: "An AI that works out which part of itself broke",
    hint: "Swap one part at a time until the page works.",
    size: "10 checks",
    live: "https://scrutineer-demo.vercel.app/?demo",
    source: "https://github.com/PranavAchar01/CoreWeave-Hacks-2026",
  },
  {
    slug: "foundry",
    name: "Foundry",
    group: "hackathon",
    date: "Aug 2026 · 1st, Superserve track",
    line: "An agent that builds a shop for one person",
    hint: "Type what you do. You always get the same shop.",
    size: "$5 a month",
    live: "https://foundry-biz-eight.vercel.app",
    source: "https://github.com/PranavAchar01/foundry",
  },
  {
    slug: "lumen",
    name: "Lumen",
    group: "hackathon",
    date: "Jul 2026 · 5th place",
    line: "Any web page, rebuilt so everyone can read it",
    hint: "Pull to calm it down.",
    size: "95.9% have problems",
    source: "https://github.com/PranavAchar01/lumen",
  },
  {
    slug: "healthflow",
    name: "HealthFlow",
    group: "hackathon",
    date: "May 2026 · 1st, Best Use of Apify",
    line: "A paramedic's call, turned into a hospital record",
    hint: "Play the call. Watch what one word does.",
    size: "9 agents",
    live: "https://healthflow-911.vercel.app",
    source: "https://github.com/PranavAchar01/HealthFlow-ApifyxScalekit",
  },
  {
    slug: "terran",
    name: "Terran",
    group: "startup",
    date: "2024 to 2026",
    line: "A farm in a frame, for farmers with small farms",
    hint: "Build it up, one stage at a time.",
    size: "2nd of 3,951",
  },
];

/** in the order the page has them, so "next" goes down the list */
export const SHOWN: readonly Project[] = GROUPS.flatMap((g) =>
  ALL.filter((p) => p.group === g.id),
);
