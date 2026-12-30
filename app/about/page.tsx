import type { Metadata } from "next";
import Link from "next/link";
import { EtsyRating } from "@/components/EtsyRating";
import { JsonLd } from "@/components/JsonLd";
import { getDesigns } from "@/lib/catalog";
import { getScenes } from "@/lib/scenes";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { STORE_FACTS } from "@/lib/store-facts";

export const revalidate = 3600;

const description = `${SITE_NAME} is an independent store for emo and college sports shirts: fan-made designs, printed to order in the USA. How it works, shipping and returns.`;

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const scenes = getScenes(await getDesigns());
  return (
    <article className="mx-auto flex max-w-[640px] flex-col gap-6 px-4 py-16 leading-[1.5]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${SITE_NAME}`,
          url: `${SITE_URL}/about`,
          description,
          about: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <h1 className="font-bold">about</h1>
      <p>
        {SITE_NAME} is an independent store for people who grew up on both the show and the game: emo and pop-punk
        shirts, college sports shirts, and the ones that are a little of each.
      </p>
      <ul className="list-['–_'] pl-4">
        {scenes.map((s) => (
          <li key={s.slug}>
            <Link href={`/collections/${s.slug}`} className="underline underline-offset-2">
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
      {STORE_FACTS.map(({ q, a }) => (
        <section key={q} className="flex flex-col gap-1">
          <h2 className="font-bold">{q}</h2>
          <p>{a}</p>
        </section>
      ))}
      <p>
        <EtsyRating />
      </p>
    </article>
  );
}
