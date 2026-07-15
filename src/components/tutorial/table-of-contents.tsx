"use client";

import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import type { TutorialStep } from "@/types/content";

function TocList({
  steps,
  activeStepId,
  onNavigate,
}: {
  steps: TutorialStep[];
  activeStepId: string | null;
  onNavigate?: () => void;
}) {
  return (
    <ol className="flex flex-col gap-1">
      {steps.map((step) => {
        const isActive = step.id === activeStepId;
        return (
          <li key={step.id}>
            <a
              href={`#${step.id}`}
              onClick={onNavigate}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "text-text-muted flex items-start gap-2 rounded-md px-2.5 py-1.5 text-sm hover:bg-purple-50 hover:text-purple-700",
                isActive && "bg-purple-50 font-semibold text-purple-700",
              )}
            >
              <span className="mt-0.5 shrink-0 text-xs tabular-nums">{step.order}.</span>
              <span>{step.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function TableOfContents({
  steps,
  activeStepId,
}: {
  steps: TutorialStep[];
  activeStepId: string | null;
}) {
  return (
    <>
      <nav aria-label="Sommaire du tutoriel" className="hidden lg:block">
        <div className="border-border bg-surface sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-lg border p-3">
          <p className="text-text-muted px-2.5 pb-1 text-xs font-semibold tracking-wide uppercase">
            Sommaire
          </p>
          <TocList steps={steps} activeStepId={activeStepId} />
        </div>
      </nav>

      <details className="group border-border bg-surface rounded-lg border lg:hidden">
        <summary className="text-text-strong flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold">
          Sommaire
          <ChevronDown
            className="size-4 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="border-border border-t p-3">
          <TocList steps={steps} activeStepId={activeStepId} />
        </div>
      </details>
    </>
  );
}
