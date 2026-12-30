import "server-only";
import { getDesigns } from "./catalog";
import { getCategories } from "./categories";
import { getScenes } from "./scenes";
import { SITE_URL } from "./site";

/**
 * IndexNow: tells Bing (and the assistants that search with it) which pages
 * changed, so they don't wait for the next crawl. Google doesn't take part;
 * it uses the sitemap. The key isn't a secret: it must be readable at
 * /<key>.txt (public/) to prove we own the site.
 */
const KEY = "a03382d615699588696a51e0ee6c5719";

/** Submit the pages affected by a change to one Printify product. Never throws. */
export async function submitProductChange(productId: string | undefined): Promise<void> {
  if (process.env.VERCEL_ENV !== "production") return;
  try {
    const designs = await getDesigns();
    const design = designs.find((d) => d.products.some((p) => p.id === productId));
    // A deleted product isn't in the catalog anymore: its listing pages still changed.
    const lists = [...getScenes(designs), ...getCategories(designs)].filter((c) => !design || c.designs.includes(design));
    const urlList = [
      `${SITE_URL}/`,
      ...(design ? [`${SITE_URL}/products/${design.slug}`] : []),
      ...lists.map((c) => `${SITE_URL}/collections/${c.slug}`),
    ];
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
      cache: "no-store",
    });
    console.info(`[indexnow] ${urlList.length} urls: ${res.status}`);
  } catch (err) {
    console.warn("[indexnow] Submit failed:", err);
  }
}
