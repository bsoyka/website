// MOCKUP DATA. Everything here comes from my CV, this site, or Drew's public
// Aeolus page, except where `approx` marks a date I still need to fill in.
import type { IconName } from "../components/Icon.astro";

export type Kind = "software" | "rockets" | "leading" | "community";

export const kinds: Record<Kind, { label: string; icon: IconName }> = {
  software: { label: "Software", icon: "code" },
  rockets: { label: "Rockets", icon: "rocket" },
  leading: { label: "Leading", icon: "users" },
  community: { label: "Community", icon: "heart-handshake" },
};

export interface Project {
  slug: string;
  name: string;
  /** A short tag after the name, like "IREC 2027" */
  tag?: string;
  kind: Kind;
  icon: IconName;
  summary: string;
  role: string;
  org?: string;
  /** "YYYY-MM". No end means it's still going. */
  start: string;
  end?: string;
  /** True when the dates are a guess and need checking */
  approx?: boolean;
  /** One number worth showing big */
  stat?: { value: string; label: string };
  /** Steps along the way, for the quest log and the milestone list */
  steps: { text: string; done: boolean }[];
  /** Where the project lives if it isn't a page here */
  external?: string;
}

export const projects: Project[] = [
  {
    slug: "aeolus",
    name: "Aeolus",
    tag: "IREC 2027",
    kind: "rockets",
    icon: "rocket",
    summary:
      "A roll-controlled rocket headed for 30,000 feet at the 2027 International Rocket Engineering Competition.",
    role: "Project lead",
    org: "UMN Rocket Team",
    start: "2025-09",
    stat: { value: "43", label: "people on the team" },
    steps: [
      { text: "Take over as project lead", done: true },
      { text: "Pass the preliminary design review", done: true },
      { text: "Test launch, planned for March 2027", done: false },
      { text: "Fly at IREC in Midland, Texas, June 14–19, 2027", done: false },
    ],
  },
  {
    slug: "wikipedia-bot",
    name: "Wikipedia bot",
    kind: "software",
    icon: "robot",
    summary:
      "An event-driven platform on AWS that makes small, boring fixes to English Wikipedia every day, so people don't have to.",
    role: "Creator and maintainer",
    start: "2022-03",
    stat: { value: "20,000+", label: "edits to live articles" },
    steps: [
      { text: "Make the first automated edit", done: true },
      { text: "Pass 20,000 edits", done: true },
      { text: "Keep the error rate near zero", done: true },
    ],
  },
  {
    slug: "statistician",
    name: "Statistician",
    kind: "software",
    icon: "cube",
    summary:
      "The API behind every live number on this site, from volunteer hours to my fastest Rubik's cube solve.",
    role: "Creator",
    start: "2026-06",
    approx: true,
    stat: { value: "5", label: "homepage cards it feeds" },
    steps: [
      { text: "Collect stats from the services I already use", done: true },
      { text: "Serve them to this site", done: true },
      { text: "Run the two truths and a lie card", done: true },
    ],
  },
  {
    slug: "website",
    name: "bensoyka.com",
    kind: "software",
    icon: "code",
    summary:
      "This site: a bento box of cards built with Astro, Svelte and UnoCSS, running on Cloudflare Workers.",
    role: "Designer and developer",
    start: "2025-05",
    approx: true,
    steps: [
      { text: "Build the bento grid", done: true },
      { text: "Hide an easter egg in every icon", done: true },
      { text: "Add project pages", done: false },
    ],
  },
  {
    slug: "cse-week",
    name: "CSE Week",
    tag: "2027",
    kind: "leading",
    icon: "confetti",
    summary:
      "Five days celebrating the College of Science and Engineering and its student groups. I ran marketing in 2026 and co-direct it in 2027.",
    role: "Co-director",
    org: "Science and Engineering Student Board",
    start: "2026-02",
    stat: { value: "4,000", label: "attendees in 2026, an estimate" },
    steps: [
      { text: "Run marketing for CSE Week 2026", done: true },
      { text: "Double student participation from the year before", done: true },
      { text: "Co-direct CSE Week 2027", done: false },
    ],
  },
  {
    slug: "hyperion",
    name: "Hyperion",
    tag: "Midwest 2026",
    kind: "rockets",
    icon: "rocket",
    summary:
      "The team's winning entry in the 2026 Space Grant Midwest High-Power Rocketry Competition. I led recovery.",
    role: "Recovery lead",
    org: "UMN Rocket Team",
    start: "2025-09",
    end: "2026-05",
    approx: true,
    steps: [
      { text: "Design the recovery system", done: true },
      { text: "Bring it home in one piece", done: true },
      { text: "Win the competition", done: true },
    ],
  },
  {
    slug: "level-1",
    name: "Level 1 rocket",
    kind: "rockets",
    icon: "rocket",
    summary:
      "A rocket I designed, built and flew to 1,995 feet to earn my Tripoli Level 1 high-power certification.",
    role: "Builder and flyer",
    start: "2025-11",
    end: "2025-11",
    approx: true,
    stat: { value: "1,995", label: "feet at the top" },
    steps: [
      { text: "Design and build the rocket", done: true },
      { text: "Fly it and get it back", done: true },
      { text: "Earn Level 1 certification", done: true },
    ],
  },
  {
    slug: "advent-of-code",
    name: "Advent of Code",
    kind: "software",
    icon: "code",
    summary:
      "More than 100 holiday programming puzzles solved in Python, with public, documented solutions.",
    role: "Solver",
    start: "2019-12",
    stat: { value: "100+", label: "puzzles solved" },
    steps: [
      { text: "Solve a first puzzle", done: true },
      { text: "Pass 100 puzzles", done: true },
    ],
  },
  {
    slug: "verticality",
    name: "Verticality Casual Climbing",
    kind: "leading",
    icon: "mountain",
    summary:
      "A student club for casual rock climbing. As a founding officer I handle its money, grants and paperwork.",
    role: "Treasurer and founding officer",
    org: "University of Minnesota",
    start: "2025-08",
    steps: [
      { text: "Found the club", done: true },
      { text: "Set up its budget and grant proposals", done: true },
    ],
  },
  {
    slug: "rotaract",
    name: "Twin Cities Rotaract Club",
    kind: "community",
    icon: "heart-handshake",
    summary:
      "A student organization that volunteers around Minneapolis. I was communications coordinator, then vice president, then president.",
    role: "President",
    org: "University of Minnesota",
    start: "2024-09",
    end: "2026-12",
    steps: [
      { text: "Serve as communications coordinator", done: true },
      { text: "Serve as vice president", done: true },
      { text: "Lead the club as president", done: true },
    ],
  },
  {
    slug: "blue-heartbeat",
    name: "Blue Heartbeat",
    kind: "community",
    icon: "heart-handshake",
    summary:
      "A school-wide campaign for mental health awareness and morale, recognized with the SevenDays Kindness Action Scholarship.",
    role: "Creator",
    start: "2023-09",
    end: "2024-01",
    approx: true,
    steps: [
      { text: "Run the campaign across the school", done: true },
      { text: "Earn the SevenDays Kindness Action Scholarship", done: true },
    ],
  },
  {
    slug: "photography",
    name: "Ben Soyka Photography",
    kind: "community",
    icon: "camera",
    summary:
      "My portrait and event photography business in the Twin Cities. It has its own site.",
    role: "Owner and photographer",
    start: "2023-04",
    stat: { value: "100+", label: "client galleries delivered" },
    steps: [
      { text: "Start the business", done: true },
      { text: "Deliver 100 client galleries", done: true },
    ],
    external: "https://soyka.photos",
  },
];

/** The month these mockups treat as now, so that screenshots don't drift */
export const today = "2027-01";

export const bySlug = (slug: string) =>
  projects.find((project) => project.slug === slug)!;

const monthNames = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

/** "2025-09" as "Sep 2025" */
export const month = (date: string) => {
  const [year, index] = date.split("-").map(Number);
  return `${monthNames[index - 1]} ${year}`;
};

/** A project's dates, like "2022–now" or "2026" */
export const years = ({ start, end }: Project) => {
  const from = start.slice(0, 4);
  if (!end) return `${from}–now`;
  const to = end.slice(0, 4);
  return from === to ? from : `${from}–${to}`;
};

// The four projects that have a mockup of their own page
const detailMockups: Record<string, string> = {
  aeolus: "detail-bento",
  "wikipedia-bot": "detail-article",
  statistician: "detail-readme",
  "level-1": "detail-flightcard",
};

/**
 * Where a project's link goes. For real it would be /projects/[slug]. Here it's
 * the project's mockup if it has one, and nowhere if it doesn't.
 */
export const href = (project: Project) =>
  project.external ??
  (project.slug in detailMockups
    ? `/mockups/${detailMockups[project.slug]}`
    : "#");

/** Whole days from now until a date like "2027-06-14" */
export const daysUntil = (date: string) =>
  Math.max(0, Math.ceil((Date.parse(date) - Date.now()) / 86_400_000));

/** The mockups, in the order the bar at the top steps through them */
export const mockups = [
  { path: "index-bento", group: "Index", name: "Bento shelf" },
  { path: "index-ledger", group: "Index", name: "Ledger" },
  { path: "index-timeline", group: "Index", name: "Timeline" },
  { path: "index-quests", group: "Index", name: "Quest log" },
  { path: "detail-bento", group: "Project page", name: "Bento (Aeolus)" },
  {
    path: "detail-article",
    group: "Project page",
    name: "Case study (Wikipedia bot)",
  },
  {
    path: "detail-readme",
    group: "Project page",
    name: "Live readme (Statistician)",
  },
  {
    path: "detail-flightcard",
    group: "Project page",
    name: "Flight card (Level 1 rocket)",
  },
  { path: "home", group: "Homepage", name: "Ways in from the homepage" },
];
