import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import { JsonLd } from "@/components/JsonLd";
import { getDesigns } from "@/lib/catalog";
import { getCategories, type Category } from "@/lib/categories";
import { listingImages } from "@/lib/designs";
import { publicImageUrl } from "@/lib/media";
import { getScenes } from "@/lib/scenes";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: Promise<{ category: string }> };

/** A scene (emo, college…) or a product category (tees, hoodies…), as one kind of page. */
type Collection = Category & { searchTitle: string; description: string; about: string[] };

async function findCategory(slug: string) {
  const designs = await getDesigns();
  const categories = getCategories(designs);
  const scenes = getScenes(designs);
  const scene = scenes.find((s) => s.slug === slug);
  const kind = categories.find((c) => c.slug === slug);
  const category: Collection | null = scene ?? (kind ? { ...kind, searchTitle: kind.title, description: description(kind), about: [] } : null);
  return { categories, scenes, category };
}

export async function generateStaticParams() {
  const designs = await getDesigns();
  return [...getScenes(designs), ...getCategories(designs)].map((c) => ({ category: c.slug }));
}

function description(c: Category): string {
  const names = c.designs.slice(0, 4).map((d) => d.name);
  return `${c.title} from ${SITE_NAME}, printed to order in the USA. ${names.join(", ")}${
    c.designs.length > names.length ? " and more" : ""
  }.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await findCategory((await params).category);
  if (!category) return { title: "Not found", robots: { index: false } };
  const url = `/collections/${category.slug}`;
  const lead = category.designs[0];
  const image = lead && (listingImages(lead, lead.products[0].images)[0]?.src ?? lead.products[0].defaultImage);
  return {
    title: category.searchTitle,
    description: category.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: `${category.searchTitle} | ${SITE_NAME}`,
      description: category.description,
      ...(image ? { images: [{ url: publicImageUrl(image), alt: category.designs[0].name }] } : {}),
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { categories, scenes, category } = await findCategory((await params).category);
  if (!category) notFound();

  const url = `${SITE_URL}/collections/${category.slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${category.title} | ${SITE_NAME}`,
      url,
      description: category.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: category.designs.map((d, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/products/${d.slug}`,
          name: d.fullName,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Shop", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: category.title, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      <Catalog
        designs={category.designs}
        categories={categories}
        scenes={scenes}
        active={category.slug}
        heading={`${category.title} — ${SITE_NAME}`}
        summary={category.description}
        about={category.about}
      />
    </>
  );
}
