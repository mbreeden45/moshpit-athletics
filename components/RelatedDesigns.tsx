import Link from "next/link";
import type { StorefrontDesign } from "@/lib/designs";
import type { Scene } from "@/lib/scenes";
import { ProductCard } from "./ProductCard";

type Props = {
  designs: StorefrontDesign[];
  /** The product's own scene, or null. The heading names it only if every design shown is in it. */
  scene: Pick<Scene, "slug" | "label"> | null;
};

/** A row of similar designs under a product page. */
export function RelatedDesigns({ designs, scene: own }: Props) {
  if (designs.length === 0) return null;
  const scene = own && designs.every((d) => d.scenes.includes(own.slug)) ? own : null;
  return (
    <section aria-labelledby="related" className="mx-auto mt-16 w-full max-w-[780px] md:px-4">
      <h2 id="related" className="px-4 pb-3 font-bold md:px-0">
        <Link href={scene ? `/collections/${scene.slug}` : "/"} className="link">
          more {scene ? scene.label : "designs"}
        </Link>
      </h2>
      <ul className="mpa-grid grid grid-cols-2 md:grid-cols-4 md:gap-3 max-md:border-t max-md:border-faint">
        {designs.map((d) => (
          <ProductCard key={d.key} design={d} />
        ))}
      </ul>
    </section>
  );
}
