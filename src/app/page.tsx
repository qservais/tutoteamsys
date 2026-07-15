import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { TutorialCard } from "@/components/tutorial/tutorial-card";
import { ResumeSection } from "@/components/tutorial/resume-section";
import { tutorialRepository } from "@/lib/data";

export default async function HomePage() {
  const [tutorials, platforms, collections] = await Promise.all([
    tutorialRepository.listTutorials(),
    tutorialRepository.listPlatforms(),
    tutorialRepository.listCollections(),
  ]);

  const recentlyUpdated = [...tutorials]
    .filter((t) => t.metadata.lastVerifiedAt)
    .sort((a, b) =>
      (b.metadata.lastVerifiedAt ?? "").localeCompare(a.metadata.lastVerifiedAt ?? ""),
    )
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <section className="hero-gradient overflow-hidden rounded-2xl px-6 py-10 text-white sm:px-10 sm:py-14">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Bibliothèque de savoir SEA
        </span>
        <h1 className="mt-4 max-w-2xl text-3xl leading-tight font-bold sm:text-4xl">
          Savoir quoi faire, dans quel ordre, pourquoi, et comment le vérifier.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-white/85 sm:text-base">
          Procédures SEA, analytics, consentement et tracking, versionnées et vérifiables — pas un
          blog. Deux modes de lecture pour un même contenu : Rappel express pour l&apos;expert, Mode
          guidé pour l&apos;équipe qui découvre.
        </p>
      </section>

      <section aria-labelledby="platforms-heading" className="mt-10">
        <h2 id="platforms-heading" className="text-text-strong text-lg font-bold">
          Par plateforme
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {platforms.map((platform) => {
            const count = tutorials.filter((t) =>
              t.metadata.platformIds.includes(platform.id),
            ).length;
            return (
              <Link
                key={platform.id}
                href={`/plateformes/${platform.slug}`}
                className="border-border bg-surface text-text inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium hover:border-purple-300 hover:text-purple-700"
              >
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: platform.colorAccent }}
                  aria-hidden="true"
                />
                {platform.name}
                <span className="text-text-muted">{count}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <ResumeSection tutorials={tutorials} platforms={platforms} />

      <section aria-labelledby="all-tutorials-heading" className="mt-10">
        <div className="flex items-center justify-between">
          <h2 id="all-tutorials-heading" className="text-text-strong text-lg font-bold">
            Tutoriels
          </h2>
          <Link
            href="/tutoriels"
            className="inline-flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-700"
          >
            Tout voir
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tutorials.map((tutorial) => (
            <TutorialCard key={tutorial.metadata.slug} tutorial={tutorial} platforms={platforms} />
          ))}
        </div>
      </section>

      {recentlyUpdated.length > 0 && (
        <section aria-labelledby="recent-heading" className="mt-10">
          <h2 id="recent-heading" className="text-text-strong text-lg font-bold">
            Récemment mis à jour
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentlyUpdated.map((tutorial) => (
              <TutorialCard
                key={tutorial.metadata.slug}
                tutorial={tutorial}
                platforms={platforms}
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="collections-heading" className="mt-10 mb-4">
        <h2 id="collections-heading" className="text-text-strong text-lg font-bold">
          Collections
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="border-border bg-surface rounded-lg border p-5 hover:border-purple-300"
            >
              <h3 className="text-text-strong text-sm font-semibold">{collection.name}</h3>
              <p className="text-text-muted mt-1.5 text-sm">{collection.description}</p>
              <p className="mt-3 text-xs font-medium text-purple-600">
                {collection.tutorialSlugs.length} tutoriel(s)
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
