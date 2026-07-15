import type { Metadata } from "next";
import Link from "next/link";

import { tutorialRepository } from "@/lib/data";

export const metadata: Metadata = {
  title: "Collections",
  description: "Parcours de tutoriels Tutoteamsys regroupés par objectif métier.",
};

export default async function CollectionsIndexPage() {
  const collections = await tutorialRepository.listCollections();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <h1 className="text-text-strong text-2xl font-bold">Collections</h1>
      <p className="text-text-muted mt-2 max-w-2xl">
        Des parcours de tutoriels regroupés par objectif métier plutôt que par plateforme.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.slug}`}
            className="border-border bg-surface rounded-lg border p-5 hover:border-purple-300"
          >
            <h2 className="text-text-strong text-sm font-semibold">{collection.name}</h2>
            <p className="text-text-muted mt-1.5 text-sm">{collection.description}</p>
            <p className="mt-3 text-xs font-medium text-purple-600">
              {collection.tutorialSlugs.length} tutoriel(s)
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
