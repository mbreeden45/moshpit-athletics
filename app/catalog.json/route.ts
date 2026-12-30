import { getDesigns } from "@/lib/catalog";
import { listingImages } from "@/lib/designs";
import { publicImageUrl } from "@/lib/media";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";
import { STORE_FACTS } from "@/lib/store-facts";
import { variantPath } from "@/lib/variant-url";

/**
 * GET /catalog.json: the whole catalog for shopping agents. Same data as the
 * product pages and the Google feed, one entry per design, with a link per
 * variant that opens with it selected. Skus match both.
 */

export const revalidate = 3600;

export async function GET() {
  const designs = await getDesigns();
  return Response.json({
    store: {
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      email: SUPPORT_EMAIL,
      currency: "USD",
      ships_to: ["US"],
      handling_business_days: [3, 7],
      returns: "final sale; free replacement for misprints and damage within 30 days",
      facts: STORE_FACTS.map(({ q, a }) => ({ question: q, answer: a })),
    },
    products: designs.map((d) => ({
      id: d.slug,
      name: d.name,
      title: d.fullName,
      description: [d.searchLine, d.intro].filter(Boolean).join(" ") || null,
      url: `${SITE_URL}/products/${d.slug}`,
      type: d.products[0].kind.one,
      scenes: d.scenes,
      images: listingImages(d, d.products[0].images).slice(0, 4).map((i) => publicImageUrl(i.src)),
      price_min: d.priceMin / 100,
      price_max: d.priceMax / 100,
      variants: d.products.flatMap((p, i) =>
        p.variants.map((v) => {
          const color = p.colors.find((c) => c.id === v.colorId)?.name;
          const size = p.sizes.find((s) => s.id === v.sizeId)?.name;
          return {
            sku: `${p.id}-${v.id}`,
            option: d.products.length > 1 ? d.optionLabels[i] : undefined,
            color,
            size,
            material: p.spec?.material,
            price: v.price / 100,
            in_stock: v.available,
            url: `${SITE_URL}${variantPath(d, i, { color, size })}`,
          };
        }),
      ),
    })),
  });
}
