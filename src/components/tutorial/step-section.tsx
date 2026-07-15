"use client";

import { CheckCircle2, Circle, Clock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { BlockRenderer } from "@/components/tutorial/blocks/block-renderer";
import { ValidationBlockView } from "@/components/tutorial/blocks/validation-block";
import { pickBlocksForMode, type ReadingMode } from "@/lib/content/mode";
import { setStepCompleted } from "@/lib/progress/local-progress";
import { useTutorialProgress } from "@/lib/progress/use-tutorial-progress";
import type { Source, TutorialStep } from "@/types/content";

export function StepSection({
  step,
  slug,
  mode,
  sources,
  registerRef,
}: {
  step: TutorialStep;
  slug: string;
  mode: ReadingMode;
  sources: Source[];
  registerRef: (id: string, el: HTMLElement | null) => void;
}) {
  const progress = useTutorialProgress(slug);
  const isCompleted = progress.completedStepIds.includes(step.id);
  const visibleBlocks = pickBlocksForMode(step, mode);

  return (
    <section
      id={step.id}
      ref={(el) => registerRef(step.id, el)}
      aria-labelledby={`${step.id}-title`}
      className="border-border border-b py-8 first:pt-0 last:border-b-0"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-700">
          {step.order}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id={`${step.id}-title`} className="text-text-strong text-xl font-bold">
              {step.title}
            </h2>
            <Badge variant={step.required ? "purple" : "neutral"}>
              {step.required ? "Obligatoire" : "Optionnel"}
            </Badge>
            {step.estimatedMinutes && (
              <span className="text-text-muted inline-flex items-center gap-1 text-xs">
                <Clock className="size-3.5" aria-hidden="true" />
                {step.estimatedMinutes} min
              </span>
            )}
          </div>
          <p className="text-text-muted mt-1 text-sm">{step.objective}</p>
        </div>
      </div>

      <p className="mt-4 rounded-md bg-purple-50 px-3 py-2 text-sm font-medium text-purple-700">
        {step.quickSummary}
      </p>

      <div className="mt-5 flex flex-col gap-4">
        {visibleBlocks.map((block) => (
          <BlockRenderer key={block.id} block={block} slug={slug} sources={sources} />
        ))}
      </div>

      {step.validationChecks.length > 0 && (
        <div className="mt-5">
          <ValidationBlockView slug={slug} checks={step.validationChecks} />
        </div>
      )}

      <div className="border-border bg-canvas mt-5 rounded-md border px-3 py-2.5 text-sm">
        <span className="text-text-strong font-semibold">Résultat attendu : </span>
        <span className="text-text">{step.expectedResult}</span>
      </div>

      <button
        type="button"
        onClick={() => setStepCompleted(slug, step.id, !isCompleted)}
        aria-pressed={isCompleted}
        className="border-border text-text mt-5 inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm font-semibold hover:border-purple-300 hover:text-purple-700"
      >
        {isCompleted ? (
          <CheckCircle2 className="text-success size-4" aria-hidden="true" />
        ) : (
          <Circle className="size-4" aria-hidden="true" />
        )}
        {isCompleted ? "Étape terminée" : "Marquer l'étape comme terminée"}
      </button>
    </section>
  );
}
