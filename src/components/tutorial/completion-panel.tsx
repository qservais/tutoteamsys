"use client";

import { PartyPopper } from "lucide-react";

import { computeCompletionPercent } from "@/lib/progress/local-progress";
import { useTutorialProgress } from "@/lib/progress/use-tutorial-progress";

export function CompletionPanel({ slug, totalSteps }: { slug: string; totalSteps: number }) {
  const progress = useTutorialProgress(slug);
  const percent = computeCompletionPercent(progress, totalSteps);

  return (
    <div className="hero-gradient flex flex-col items-start gap-2 rounded-lg p-6 text-white">
      <PartyPopper className="size-6" aria-hidden="true" />
      <p className="text-lg font-bold">
        {percent >= 100 ? "Tutoriel terminé" : `${percent}% de ce tutoriel terminé`}
      </p>
      <p className="text-sm text-white/85">
        {percent >= 100
          ? "Toutes les étapes ont été marquées comme terminées sur cet appareil."
          : "Votre progression est enregistrée localement sur cet appareil (aucun compte requis dans cette itération)."}
      </p>
    </div>
  );
}
