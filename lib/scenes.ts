import type { StorefrontDesign } from "./designs";

/**
 * Scenes: what the designs are about (emo, college…), as opposed to what
 * they're printed on (lib/categories.ts). Each is a page at
 * /collections/<slug>. A design joins one through `scenes` in
 * lib/search-copy.ts; a scene with no designs disappears.
 */

export type SceneSlug = "emo" | "college" | "band-x-sports" | "baseball";

export type Scene = {
  slug: SceneSlug;
  /** Nav label. */
  label: string;
  /** Short name for headings and breadcrumbs. */
  title: string;
  /** Page title in search results. */
  searchTitle: string;
  /** Meta description, about 150 characters. */
  description: string;
  /** Visible text under the grid. */
  about: string[];
  designs: StorefrontDesign[];
};

const SCENES: Omit<Scene, "designs">[] = [
  {
    slug: "emo",
    label: "emo",
    title: "Emo & Pop-Punk",
    searchTitle: "Emo & Pop-Punk Shirts: MCR, Turnover, Hot Mulligan",
    description:
      "Fan-made emo and pop-punk shirts and hoodies: My Chemical Romance, Turnover, Hot Mulligan, Phoebe Bridgers, Chain Reaction. Printed to order in the USA.",
    about: [
      "Emo, pop-punk and post-hardcore shirts, mostly tied to one show or one era: My Chemical Romance's 2025 stadium dates in Los Angeles and Philadelphia, Turnover's Peripheral Vision clown, Hot Mulligan at the Fillmore Detroit, and Anaheim's Chain Reaction, which closed in 2025.",
      "Every design is an unofficial fan tribute, printed to order. Nothing here is official band merch, so buy that too when you can.",
    ],
  },
  {
    slug: "college",
    label: "college",
    title: "College Sports",
    searchTitle: "Vintage College Football Shirts: USC, UCLA, Rose Bowl",
    description:
      "Vintage-style college football shirts and hats: USC's 25 Rose Bowl wins, the 1987 USC vs UCLA showdown, and Pasadena caps. Printed to order in the USA.",
    about: [
      "College football shirts and hats in the style of old game-day bootlegs, with a soft spot for Pasadena. USC's 25 Rose Bowl wins, year by year. The 1987 USC–UCLA game with the Rose Bowl on the line. City of Roses caps in both schools' colors.",
      "These are unofficial fan designs, not licensed by or affiliated with any school, conference or bowl.",
    ],
  },
  {
    slug: "band-x-sports",
    label: "band x sports",
    title: "Band x Sports",
    searchTitle: "Band x Sports Mashup Shirts: Punk & Emo Meet the Game",
    description:
      "Band and sports mashup shirts: Cooper Flagg x Black Flag, Phoebe Bridgers x Indiana basketball, My Chemical Romance x Dodger Stadium. Made to order in the USA.",
    about: [
      "Where the two halves of the store meet: band shirts that look like team shirts, and team shirts that look like band shirts. Cooper Flagg over Black Flag's bars, a skeleton hand palming an Indiana basketball, My Chemical Romance in ballpark script, Hot Mulligan with a Detroit tiger.",
      "All of them are unofficial fan mashups, not affiliated with the bands, players or teams they nod to.",
    ],
  },
  {
    slug: "baseball",
    label: "baseball",
    title: "Baseball",
    searchTitle: "Baseball Fan Shirts: Blue Jays, Dodgers, Retro Cards",
    description:
      "Fan-made baseball shirts: Ernie Clement and Davis Schneider retro card tees, Blue Jays vs Expos on Canada Day, Dodgers in Japanese. Printed to order in the USA.",
    about: [
      "Baseball shirts for people who still like the cards: Blue Jays Ernie Clement and Davis Schneider as retro trading cards, front and back, a Canada Day matchup between Toronto and Montreal, and the Dodgers in Japanese katakana.",
      "Unofficial fan designs, not affiliated with any league, team or player.",
    ],
  },
];

/** Scenes that have at least one design, in nav order. */
export function getScenes(designs: StorefrontDesign[]): Scene[] {
  return SCENES.map((s) => ({ ...s, designs: designs.filter((d) => d.scenes.includes(s.slug)) })).filter(
    (s) => s.designs.length > 0,
  );
}

/** The scene a design mainly belongs to, if any. */
export function primaryScene(design: StorefrontDesign): Omit<Scene, "designs"> | null {
  return SCENES.find((s) => s.slug === design.scenes[0]) ?? null;
}

/** Other designs to show with this one: most scenes in common first, then the newest. */
export function relatedDesigns(design: StorefrontDesign, all: StorefrontDesign[], count: number): StorefrontDesign[] {
  const shared = (d: StorefrontDesign) =>
    d.scenes.reduce((n, s) => n + (design.scenes.includes(s) ? (s === design.scenes[0] ? 2 : 1) : 0), 0);
  // `all` is newest first and sort is stable, so ties stay newest first.
  return all
    .filter((d) => d.key !== design.key)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, count);
}
