"use client";

import Link from "next/link";
import { Star } from "lucide-react";

import { TutorialCard } from "@/components/tutorial/tutorial-card";
import { computeCompletionPercent } from "@/lib/progress/local-progress";
import { useAllProgress } from "@/lib/progress/use-tutorial-progress";
import type { Tutorial } from "@/types/content";
import type { Platform } from "@/types/taxonomy";

export function MonEspaceContent({
  tutorials,
  platforms,
}: {
  tutorials: Tutorial[];
  platforms: Platform[];
}) {
  const allProgress = useAllProgress();

  const favorites = tutorials.filter((t) => allProgress[t.metadata.slug]?.favorited);
  const inProgress = tutorials.filter((t) => {
    const percent = computeCompletionPercent(
      allProgress[t.metadata.slug] ?? {
        completedStepIds: [],
        checkedItemIds: [],
        favorited: false,
        updatedAt: "",
      },
      t.steps.length,
    );
    return percent > 0 && percent < 100;
  });
  const completed = tutorials.filter(
    (t) =>
      computeCompletionPercent(
        allProgress[t.metadata.slug] ?? {
          completedStepIds: [],
          checkedItemIds: [],
          favorited: false,
          updatedAt: "",
        },
        t.steps.length,
      ) >= 100,
  );

  const hasAnyActivity = favorites.length > 0 || inProgress.length > 0 || completed.length > 0;

  return (
    <div className="flex flex-col gap-10">
      {!hasAnyActivity && (
        <div className="border-border bg-surface rounded-lg border border-dashed px-6 py-10 text-center">
          <Star className="text-text-muted mx-auto size-6" aria-hidden="true" />
          <p className="text-text-strong mt-2 text-sm font-semibold">
            Aucune activité pour le moment
          </p>
          <p className="text-text-muted mt-1 text-sm">
            Ouvrez un tutoriel et marquez une étape comme terminée, ou ajoutez-le à vos favoris.
          </p>
          <Link
            href="/tutoriels"
            className="mt-3 inline-block text-sm font-semibold text-purple-600"
          >
            Parcourir les tutoriels
          </Link>
        </div>
      )}

      {inProgress.length > 0 && (
        <section aria-labelledby="in-progress-heading">
          <h2 id="in-progress-heading" className="text-text-strong text-lg font-bold">
            En cours
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inProgress.map((tutorial) => (
              <TutorialCard
                key={tutorial.metadata.slug}
                tutorial={tutorial}
                platforms={platforms}
              />
            ))}
          </div>
        </section>
      )}

      {favorites.length > 0 && (
        <section aria-labelledby="favorites-heading">
          <h2 id="favorites-heading" className="text-text-strong text-lg font-bold">
            Favoris
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((tutorial) => (
              <TutorialCard
                key={tutorial.metadata.slug}
                tutorial={tutorial}
                platforms={platforms}
              />
            ))}
          </div>
        </section>
      )}

      {completed.length > 0 && (
        <section aria-labelledby="completed-heading">
          <h2 id="completed-heading" className="text-text-strong text-lg font-bold">
            Terminés
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {completed.map((tutorial) => (
              <TutorialCard
                key={tutorial.metadata.slug}
                tutorial={tutorial}
                platforms={platforms}
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="assignments-heading">
        <h2 id="assignments-heading" className="text-text-strong text-lg font-bold">
          Assignations
        </h2>
        <p className="text-text-muted mt-2 max-w-xl text-sm">
          Les assignations par un responsable nécessitent des comptes utilisateurs, non disponibles
          dans cette itération (voir docs/adr/0004-scope-iteration-1.md). La progression et les
          favoris ci-dessus sont enregistrés uniquement sur cet appareil.
        </p>
      </section>
    </div>
  );
}
