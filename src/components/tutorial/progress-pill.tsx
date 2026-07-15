"use client";

import { useTutorialProgress } from "@/lib/progress/use-tutorial-progress";
import { computeCompletionPercent } from "@/lib/progress/local-progress";

export function ProgressPill({ slug, totalSteps }: { slug: string; totalSteps: number }) {
  const progress = useTutorialProgress(slug);
  const percent = computeCompletionPercent(progress, totalSteps);

  if (percent <= 0) return null;

  return (
    <div className="mt-3" aria-label={`Progression : ${percent}%`}>
      <div className="bg-canvas h-1.5 w-full overflow-hidden rounded-full">
        <div className="h-full rounded-full bg-purple-500" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-text-muted mt-1 text-xs font-medium">{percent}% terminé</p>
    </div>
  );
}
