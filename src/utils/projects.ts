/*
 * everything on /projects, newest first under each headline. each one needs a
 * toy (see components/toys) and a story (see components/stories.tsx) with its
 * slug.
 */

export type Group = "x" | "hackathon" | "art";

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
};

export const PROJECTS_TITLE = "Projects by Nithin Aruswamy";
export const PROJECTS_DESCRIPTION =
  "Things Nithin Aruswamy posted on X, built at hackathons and made as art, each with a small toy to play with.";

const REPO = "https://github.com/nithinaru";

export const GROUPS: readonly { id: Group; title: string }[] = [
  { id: "x", title: "On X" },
  { id: "hackathon", title: "Hackathons" },
  { id: "art", title: "Art" },
];

const ALL: readonly Project[] = [
  {
    slug: "ordinary-days",
    name: "ordinary days",
    group: "art",
    date: "Dec 2026",
    line: "A 42 second film with every frame drawn by Python",
    hint: "Pull the strip. Halfway in, the film runs backwards too.",
    size: "42 seconds",
    source: `${REPO}/claude-launch`,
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
    line: "A MacBook you play like an accordion",
    hint: "Pull the lid. It only sounds while it's moving. Keys F to ' change the note.",
    size: "8 keys, 1 lid",
    source: `${REPO}/lidcordion`,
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
    slug: "understudy",
    name: "Understudy",
    group: "hackathon",
    date: "Sep 2026 · 1st place",
    line: "One sentence in, a trained robot arm out",
    hint: "Carry the block to the bowl. If it counts, the arm copies you.",
    size: "43 of 50",
    live: "https://understudy-replay.vercel.app",
    source: "https://github.com/PranavAchar01/understudy-replay",
  },
];

/** in the order the page has them, so "next" goes down the list */
export const SHOWN: readonly Project[] = GROUPS.flatMap((g) =>
  ALL.filter((p) => p.group === g.id),
);
