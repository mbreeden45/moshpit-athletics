import { Catalog } from "@/components/Catalog";
import { JsonLd } from "@/components/JsonLd";
import { getDesigns } from "@/lib/catalog";
import { getCategories } from "@/lib/categories";
import { getScenes } from "@/lib/scenes";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function HomePage() {
  const designs = await getDesigns();

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} — Shop all`,
    itemListElement: designs.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/products/${d.slug}`,
      name: d.name,
    })),
  };

  const webSiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <JsonLd data={webSiteLd} />
      <JsonLd data={itemListLd} />
      <Catalog
        designs={designs}
        categories={getCategories(designs)}
        scenes={getScenes(designs)}
        active="all"
        heading={`${SITE_NAME}: ${SITE_TAGLINE}`}
        summary={SITE_DESCRIPTION}
        dialupNewKeys={new Set(designs.slice(0, 3).map((d) => d.key))}
      />
    </>
  );
}
