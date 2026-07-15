import type { Metadata } from "next";
import Link from "next/link";

import { TutorialGrid } from "@/components/tutorial/tutorial-grid";
import { tutorialRepository } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tous les tutoriels",
  description: "L'ensemble des procédures SEA, analytics, consentement et tracking de Tutoteamsys.",
};

export default async function TutorialsIndexPage() {
  const [tutorials, platforms] = await Promise.all([
    tutorialRepository.listTutorials(),
    tutorialRepository.listPlatforms(),
  ]);

  const sorted = [...tutorials].sort((a, b) => a.metadata.title.localeCompare(b.metadata.title));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <h1 className="text-text-strong text-2xl font-bold">Tous les tutoriels</h1>
      <p className="text-text-muted mt-2">
        {sorted.length} tutoriel{sorted.length > 1 ? "s" : ""} disponible
        {sorted.length > 1 ? "s" : ""}. Utilisez la{" "}
        <Link href="/recherche" className="font-medium text-purple-600 hover:text-purple-700">
          recherche
        </Link>{" "}
        pour filtrer par plateforme, niveau ou statut.
      </p>
      <div className="mt-6">
        <TutorialGrid tutorials={sorted} platforms={platforms} />
      </div>
    </div>
  );
}
