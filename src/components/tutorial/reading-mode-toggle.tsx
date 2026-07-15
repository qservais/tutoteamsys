"use client";

import { setReadingMode } from "@/lib/content/reading-mode-store";
import { useReadingMode } from "@/lib/content/use-reading-mode";
import type { ReadingMode } from "@/lib/content/mode";
import { cn } from "@/lib/utils";

const OPTIONS: { value: ReadingMode; label: string }[] = [
  { value: "quick", label: "Rappel express" },
  { value: "guided", label: "Mode guidé" },
];

/**
 * Segmented control accessible (role="radiogroup"), pas des Tabs Radix :
 * il n'y a pas de panneau distinct associé (le même contenu est filtré en
 * place), donc un vrai composant Tabs générerait des aria-controls pointant
 * vers rien — invalide en ARIA et détecté par axe (aria-valid-attr-value).
 */
export function ReadingModeToggle() {
  const mode = useReadingMode();

  return (
    <div
      role="radiogroup"
      aria-label="Mode de lecture"
      className="border-border bg-canvas inline-flex items-center gap-1 rounded-lg border p-1"
    >
      {OPTIONS.map((option) => {
        const isActive = mode === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            data-state={isActive ? "active" : "inactive"}
            onClick={() => setReadingMode(option.value)}
            className={cn(
              "text-text-muted inline-flex items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors",
              isActive && "bg-surface text-purple-700 shadow-sm",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
