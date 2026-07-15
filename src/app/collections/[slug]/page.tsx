import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TutorialGrid } from "@/components/tutorial/tutorial-grid";
import { tutorialRepository } from "@/lib/data";

export async function generateStaticParams() {
  const collections = await tutorialRepository.listCollections();
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collections = await tutorialRepository.listCollections();
  const collection = collections.find((c) => c.slug === slug);
  return collection ? { title: collection.name } : {};
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [collections, allTutorials, platforms] = await Promise.all([
    tutorialRepository.listCollections(),
    tutorialRepository.listTutorials(),
    tutorialRepository.listPlatforms(),
  ]);
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) notFound();

  const tutorials = collection.tutorialSlugs
    .map((tutorialSlug) => allTutorials.find((t) => t.metadata.slug === tutorialSlug))
    .filter((t): t is NonNullable<typeof t> => t !== undefined);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <h1 className="text-text-strong text-2xl font-bold">{collection.name}</h1>
      <p className="text-text-muted mt-2 max-w-2xl">{collection.description}</p>
      <div className="mt-6">
        <TutorialGrid tutorials={tutorials} platforms={platforms} />
      </div>
    </div>
  );
}
