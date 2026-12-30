import { SITE_NAME, SUPPORT_EMAIL } from "./site";

/**
 * The store's policies as plain questions and answers. One source for the
 * about page and the files agents read (llms.txt, catalog.json); keep it in
 * step with app/terms/page.tsx.
 */
export const STORE_FACTS: { q: string; a: string }[] = [
  {
    q: "What does Mosh Pit Athletics sell?",
    a: "Graphic tees, hoodies, caps and prints about emo and pop-punk bands, college sports, baseball, and the places those overlap.",
  },
  {
    q: "Is this official or licensed merch?",
    a: `No. The designs are unofficial fan tributes. ${SITE_NAME} isn't affiliated with or endorsed by the bands, teams, schools, players or venues they reference.`,
  },
  {
    q: "How are the shirts made?",
    a: "Each item is printed or embroidered after it's ordered, in the USA. The blank (Shaka Wear, Comfort Colors and others), its weight and its fabric are listed on every product page.",
  },
  {
    q: "Where do you ship, and how long does it take?",
    a: "US addresses only. Orders usually ship within 3 to 7 business days, with tracking by email. Shipping cost is shown at checkout before you pay.",
  },
  {
    q: "Can I return or exchange something?",
    a: "All sales are final because every item is made to order. If something arrives misprinted, damaged or wrong, email photos within 30 days of delivery for a free replacement.",
  },
  {
    q: "How do I reach you?",
    a: `Email ${SUPPORT_EMAIL}.`,
  },
];
