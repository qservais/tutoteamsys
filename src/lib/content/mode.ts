import type { TutorialBlock, TutorialStep } from "@/types/content";

export type ReadingMode = "quick" | "guided";

export const READING_MODE_STORAGE_KEY = "tutoteamsys:reading-mode";
export const READING_MODE_DEFAULT: ReadingMode = "guided";

/**
 * Types de bloc affichés par défaut en mode Rappel express, même sans
 * showInQuickMode explicite — voir docs/content-model.md.
 */
const QUICK_MODE_DEFAULT_TYPES: ReadonlySet<TutorialBlock["type"]> = new Set([
  "prerequisite",
  "mandatory",
  "warning",
  "code",
  "data-layer",
  "checklist",
  "validation",
  "decision",
]);

export function isBlockVisibleInMode(block: TutorialBlock, mode: ReadingMode): boolean {
  if (mode === "guided") return true;
  if (block.showInQuickMode !== undefined) return block.showInQuickMode;
  return QUICK_MODE_DEFAULT_TYPES.has(block.type);
}

export function pickBlocksForMode(step: TutorialStep, mode: ReadingMode): TutorialBlock[] {
  return step.blocks.filter((block) => isBlockVisibleInMode(block, mode));
}
