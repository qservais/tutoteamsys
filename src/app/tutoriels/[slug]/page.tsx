import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TutorialReader } from "@/components/tutorial/tutorial-reader";
import { tutorialRepository } from "@/lib/data";

export async function generateStaticParams() {
  const tutorials = await tutorialRepository.listTutorials();
  return tutorials.map((tutorial) => ({ slug: tutorial.metadata.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = await tutorialRepository.getTutorialBySlug(slug);
  if (!tutorial) return {};
  return {
    title: tutorial.metadata.title,
    description: tutorial.metadata.summary,
  };
}

export default async function TutorialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [tutorial, platforms] = await Promise.all([
    tutorialRepository.getTutorialBySlug(slug),
    tutorialRepository.listPlatforms(),
  ]);

  if (!tutorial) notFound();

  const relatedSlugs = tutorial.relatedSlugs ?? [];
  const relatedTutorials = (
    await Promise.all(
      relatedSlugs.map((relatedSlug) => tutorialRepository.getTutorialBySlug(relatedSlug)),
    )
  ).filter((t): t is NonNullable<typeof t> => t !== null);

  return (
    <TutorialReader tutorial={tutorial} platforms={platforms} relatedTutorials={relatedTutorials} />
  );
}
