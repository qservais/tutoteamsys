import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchFilters } from "@/components/search/search-filters";
import { TutorialGrid } from "@/components/tutorial/tutorial-grid";
import { tutorialRepository } from "@/lib/data";

export const metadata: Metadata = {
  title: "Recherche",
  description: "Rechercher un tutoriel Tutoteamsys par mot-clé, plateforme, niveau ou langue.",
};

type SearchPageProps = {
  searchParams: Promise<{ q?: string; plateforme?: string; niveau?: string; langue?: string }>;
};

async function SearchResults({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const [tutorials, platforms] = await Promise.all([
    tutorialRepository.listTutorials({
      query: params.q,
      platformSlug: params.plateforme,
      difficulty: params.niveau,
      language: params.langue,
    }),
    tutorialRepository.listPlatforms(),
  ]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside>
        <SearchFilters platforms={platforms} />
      </aside>
      <div>
        <p className="text-text-muted mb-4 text-sm">
          {tutorials.length} résultat{tutorials.length > 1 ? "s" : ""}
          {params.q && (
            <>
              {" "}
              pour <span className="text-text-strong font-semibold">« {params.q} »</span>
            </>
          )}
        </p>
        <TutorialGrid tutorials={tutorials} platforms={platforms} />
      </div>
    </div>
  );
}

export default function SearchPage(props: SearchPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <h1 className="text-text-strong text-2xl font-bold">Recherche</h1>
      <p className="text-text-muted mt-2">
        Recherchez par titre, objectif, plateforme, outil ou erreur fréquente.
      </p>
      <div className="mt-6">
        <Suspense fallback={<p className="text-text-muted text-sm">Chargement…</p>}>
          <SearchResults searchParams={props.searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
