import type { Metadata } from "next";

import { MonEspaceContent } from "@/components/tutorial/mon-espace-content";
import { tutorialRepository } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mon espace",
  description: "Votre progression, vos favoris et vos assignations Tutoteamsys.",
};

export default async function MonEspacePage() {
  const [tutorials, platforms] = await Promise.all([
    tutorialRepository.listTutorials(),
    tutorialRepository.listPlatforms(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <h1 className="text-text-strong text-2xl font-bold">Mon espace</h1>
      <p className="text-text-muted mt-2 max-w-2xl">
        Progression enregistrée localement sur cet appareil — aucun compte requis dans cette
        itération.
      </p>
      <div className="mt-6">
        <MonEspaceContent tutorials={tutorials} platforms={platforms} />
      </div>
    </div>
  );
}
