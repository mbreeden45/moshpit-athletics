import type { StorefrontDesign } from "./designs";
import { slugify } from "./product";

/** Query values for ?color= and ?size=: "Heather Grey" → "heather-grey", 18″ x 24″ → "18-x-24". */
export const optionParam = slugify;

/**
 * Path that opens a product page with one exact variant selected, so its photo
 * and price match what a shopping listing or an agent quoted. The canonical
 * URL stays the bare product page. Read back in ProductConfigurator.
 */
export function variantPath(
  design: StorefrontDesign,
  productIndex: number,
  options: { color?: string; size?: string } = {},
): string {
  const product = design.products[productIndex];
  const q = new URLSearchParams();
  if (productIndex > 0) q.set("blank", product.blankKey);
  if (options.color && product.colors.length > 1) q.set("color", optionParam(options.color));
  if (options.size && product.sizes.length > 1) q.set("size", optionParam(options.size));
  const query = q.toString();
  return `/products/${design.slug}${query ? `?${query}` : ""}`;
}
