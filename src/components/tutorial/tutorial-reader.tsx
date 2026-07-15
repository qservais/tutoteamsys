"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { CompletionPanel } from "@/components/tutorial/completion-panel";
import { FreshnessBadgeDisplay } from "@/components/tutorial/freshness-badge";
import { ReadingModeToggle } from "@/components/tutorial/reading-mode-toggle";
import { RelatedTutorials } from "@/components/tutorial/related-tutorials";
import { StepSection } from "@/components/tutorial/step-section";
import { TableOfContents } from "@/components/tutorial/table-of-contents";
import { DIFFICULTY_LABELS } from "@/lib/content/labels";
import { useReadingMode } from "@/lib/content/use-reading-mode";
import { computeCompletionPercent } from "@/lib/progress/local-progress";
import { setLastStep } from "@/lib/progress/local-progress";
import { useTutorialProgress } from "@/lib/progress/use-tutorial-progress";
import type { Tutorial } from "@/types/content";
import type { Platform } from "@/types/taxonomy";

export function TutorialReader({
  tutorial,
  platforms,
  relatedTutorials,
}: {
  tutorial: Tutorial;
  platforms: Platform[];
  relatedTutorials: Tutorial[];
}) {
  const { metadata, steps, sources } = tutorial;
  const mode = useReadingMode();
  const progress = useTutorialProgress(metadata.slug);
  const percent = computeCompletionPercent(progress, steps.length);
  const tutorialPlatforms = platforms.filter((p) => metadata.platformIds.includes(p.id));

  const [activeStepId, setActiveStepId] = useState<string | null>(steps[0]?.id ?? null);
  const stepRefs = useRef<Map<string, HTMLElement>>(new Map());

  function registerRef(id: string, el: HTMLElement | null) {
    if (el) stepRefs.current.set(id, el);
    else stepRefs.current.delete(id);
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveStepId(id);
          setLastStep(metadata.slug, id);
        }
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: 0 },
    );

    for (const el of stepRefs.current.values()) observer.observe(el);
    return () => observer.disconnect();
  }, [steps.length, metadata.slug]);

  const activeIndex = steps.findIndex((step) => step.id === activeStepId);

  function scrollToStep(index: number) {
    const step = steps[index];
    if (!step) return;
    stepRefs.current.get(step.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <nav aria-label="Fil d'ariane" className="text-text-muted text-sm">
        <Link href="/" className="hover:text-purple-600">
          Accueil
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/tutoriels" className="hover:text-purple-600">
          Tutoriels
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-text">{metadata.title}</span>
      </nav>

      <header className="mt-4">
        <h1 className="text-text-strong text-2xl font-bold sm:text-3xl">{metadata.title}</h1>
        <p className="text-text-muted mt-2 max-w-3xl">{metadata.summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {tutorialPlatforms.map((platform) => (
            <Badge key={platform.id} variant="neutral">
              {platform.name}
            </Badge>
          ))}
          <Badge variant="purple">{DIFFICULTY_LABELS[metadata.difficulty]}</Badge>
          <FreshnessBadgeDisplay metadata={metadata} />
          {metadata.isDemoContent && (
            <Badge variant="warning">Contenu de démonstration — à valider</Badge>
          )}
        </div>

        <p className="text-text-muted mt-3 text-xs">
          Responsable : {metadata.ownerId}
          {metadata.lastVerifiedAt && <> · Dernière vérification : {metadata.lastVerifiedAt}</>}
          {" · "}
          {metadata.estimatedMinutes} min · {steps.length} étapes
        </p>
      </header>

      <div className="border-border bg-surface/95 supports-[backdrop-filter]:bg-surface/85 sticky top-[69px] z-20 -mx-4 mt-5 flex flex-wrap items-center justify-between gap-4 border-b px-4 py-3 backdrop-blur lg:-mx-8 lg:px-8">
        <ReadingModeToggle />
        <div className="flex min-w-[160px] flex-1 items-center gap-2 sm:w-48 sm:flex-initial">
          <div className="bg-canvas h-2 flex-1 overflow-hidden rounded-full">
            <div className="h-full rounded-full bg-purple-500" style={{ width: `${percent}%` }} />
          </div>
          <span className="text-text-muted text-xs font-medium">{percent}%</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="max-w-[820px] min-w-0">
          <div className="mb-6 lg:hidden">
            <TableOfContents steps={steps} activeStepId={activeStepId} />
          </div>

          {steps.map((step) => (
            <StepSection
              key={step.id}
              step={step}
              slug={metadata.slug}
              mode={mode}
              sources={sources}
              registerRef={registerRef}
            />
          ))}

          <nav
            aria-label="Navigation entre étapes"
            className="mt-6 flex items-center justify-between gap-3"
          >
            <button
              type="button"
              onClick={() => scrollToStep(activeIndex - 1)}
              disabled={activeIndex <= 0}
              className="border-border text-text inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-sm font-semibold hover:border-purple-300 disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              Étape précédente
            </button>
            <button
              type="button"
              onClick={() => scrollToStep(activeIndex + 1)}
              disabled={activeIndex === -1 || activeIndex >= steps.length - 1}
              className="border-border text-text inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-sm font-semibold hover:border-purple-300 disabled:pointer-events-none disabled:opacity-40"
            >
              Étape suivante
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </nav>

          <div className="mt-8">
            <CompletionPanel slug={metadata.slug} totalSteps={steps.length} />
          </div>

          <div className="mt-8">
            <RelatedTutorials tutorials={relatedTutorials} />
          </div>
        </div>

        <div className="hidden lg:block">
          <TableOfContents steps={steps} activeStepId={activeStepId} />
        </div>
      </div>
    </div>
  );
}
