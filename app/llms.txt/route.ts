import { getDesigns } from "@/lib/catalog";
import type { StorefrontDesign } from "@/lib/designs";
import { formatPrice } from "@/lib/product";
import { getScenes } from "@/lib/scenes";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { STORE_FACTS } from "@/lib/store-facts";

/** GET /llms.txt: the store in plain Markdown for AI assistants (llmstxt.org). */

export const revalidate = 3600;

function line(d: StorefrontDesign): string {
  const price = `${d.priceMin !== d.priceMax ? "from " : ""}${formatPrice(d.priceMin)}`;
  const soldOut = !d.products.some((p) => p.variants.some((v) => v.available));
  return `- [${d.fullName}](${SITE_URL}/products/${d.slug}): ${soldOut ? "sold out" : price}. ${d.searchLine ?? ""}`.trim();
}

export async function GET() {
  const designs = await getDesigns();
  const scenes = getScenes(designs);
  const other = designs.filter((d) => !scenes.some((s) => s.designs.includes(d)));

  const text = [
    `# ${SITE_NAME}`,
    `> ${SITE_DESCRIPTION}`,
    `Machine-readable catalog with every size, color, price and stock status: ${SITE_URL}/catalog.json`,
    "To buy: open the product link, pick a size, add to cart, and pay on Stripe Checkout. Each variant in catalog.json has a link that opens with that exact color and size selected.",
    // A design can be in several scenes; list it once, under its main one.
    ...scenes.map((s) => {
      const main = s.designs.filter((d) => d.scenes[0] === s.slug);
      const also = s.designs.filter((d) => d.scenes[0] !== s.slug).map((d) => d.name);
      return [
        `## ${s.title}`,
        `${s.description} All of them: ${SITE_URL}/collections/${s.slug}`,
        main.map(line).join("\n"),
        also.length > 0 ? `Also here: ${also.join(", ")}.` : "",
      ]
        .filter(Boolean)
        .join("\n\n");
    }),
    other.length > 0 ? `## More\n\n${other.map(line).join("\n")}` : "",
    `## Store facts\n\n${STORE_FACTS.map(({ q, a }) => `**${q}** ${a}`).join("\n\n")}`,
    `## Policies\n\n- [Terms](${SITE_URL}/terms)\n- [Privacy](${SITE_URL}/privacy)\n- [About](${SITE_URL}/about)`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
