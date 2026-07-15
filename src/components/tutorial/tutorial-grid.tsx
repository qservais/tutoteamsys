import Link from "next/link";
import { SearchX } from "lucide-react";

import { TutorialCard } from "@/components/tutorial/tutorial-card";
import type { Tutorial } from "@/types/content";
import type { Platform } from "@/types/taxonomy";

export function TutorialGrid({
  tutorials,
  platforms,
}: {
  tutorials: Tutorial[];
  platforms: Platform[];
}) {
  if (tutorials.length === 0) {
    return (
      <div className="border-border bg-surface flex flex-col items-center gap-3 rounded-lg border border-dashed px-6 py-14 text-center">
        <SearchX className="text-text-muted size-8" aria-hidden="true" />
        <p className="text-text-strong text-sm font-semibold">
          Aucun tutoriel ne correspond à cette recherche
        </p>
        <p className="text-text-muted max-w-sm text-sm">
          Essayez un autre mot-clé, retirez un filtre, ou consultez la liste complète des tutoriels.
        </p>
        <Link
          href="/tutoriels"
          className="text-sm font-semibold text-purple-600 hover:text-purple-700"
        >
          Voir tous les tutoriels
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tutorials.map((tutorial) => (
        <TutorialCard key={tutorial.metadata.slug} tutorial={tutorial} platforms={platforms} />
      ))}
    </div>
  );
}
