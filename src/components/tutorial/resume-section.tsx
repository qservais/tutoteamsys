"use client";

import { TutorialCard } from "@/components/tutorial/tutorial-card";
import { useAllProgress } from "@/lib/progress/use-tutorial-progress";
import { computeCompletionPercent } from "@/lib/progress/local-progress";
import type { Tutorial } from "@/types/content";
import type { Platform } from "@/types/taxonomy";

export function ResumeSection({
  tutorials,
  platforms,
}: {
  tutorials: Tutorial[];
  platforms: Platform[];
}) {
  const allProgress = useAllProgress();

  const inProgress = tutorials.filter((tutorial) => {
    const progress = allProgress[tutorial.metadata.slug];
    if (!progress) return false;
    const percent = computeCompletionPercent(progress, tutorial.steps.length);
    return percent > 0 && percent < 100;
  });

  if (inProgress.length === 0) return null;

  return (
    <section aria-labelledby="resume-heading" className="mt-10">
      <h2 id="resume-heading" className="text-text-strong text-lg font-bold">
        Reprendre
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {inProgress.map((tutorial) => (
          <TutorialCard key={tutorial.metadata.slug} tutorial={tutorial} platforms={platforms} />
        ))}
      </div>
    </section>
  );
}
