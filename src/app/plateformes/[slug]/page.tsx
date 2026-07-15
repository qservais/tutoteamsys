import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TutorialGrid } from "@/components/tutorial/tutorial-grid";
import { tutorialRepository } from "@/lib/data";

export async function generateStaticParams() {
  const platforms = await tutorialRepository.listPlatforms();
  return platforms.map((platform) => ({ slug: platform.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const platforms = await tutorialRepository.listPlatforms();
  const platform = platforms.find((p) => p.slug === slug);
  return platform ? { title: platform.name } : {};
}

export default async function PlatformPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const platforms = await tutorialRepository.listPlatforms();
  const platform = platforms.find((p) => p.slug === slug);
  if (!platform) notFound();

  const tutorials = await tutorialRepository.listTutorials({ platformSlug: slug });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <div className="flex items-center gap-3">
        <span
          className="size-3 rounded-full"
          style={{ backgroundColor: platform.colorAccent }}
          aria-hidden="true"
        />
        <h1 className="text-text-strong text-2xl font-bold">{platform.name}</h1>
      </div>
      <p className="text-text-muted mt-2">
        {tutorials.length} tutoriel{tutorials.length > 1 ? "s" : ""} pour {platform.name}.
      </p>
      <div className="mt-6">
        <TutorialGrid tutorials={tutorials} platforms={platforms} />
      </div>
    </div>
  );
}
