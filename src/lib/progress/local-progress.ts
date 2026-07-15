"use client";

/**
 * Progression et favoris stockés côté navigateur uniquement (pas de compte
 * dans cette itération — voir docs/adr/0004-scope-iteration-1.md). Un
 * événement window custom permet aux composants d'observer les changements
 * faits par d'autres composants dans le même onglet (localStorage seul ne
 * déclenche pas d'événement dans le document qui écrit).
 */

const STORAGE_KEY = "tutoteamsys:progress:v1";
const CHANGE_EVENT = "tutoteamsys:progress-change";

export type TutorialProgress = {
  completedStepIds: string[];
  checkedItemIds: string[];
  lastStepId?: string;
  favorited: boolean;
  updatedAt: string;
};

type ProgressStore = Record<string, TutorialProgress>;

const EMPTY_PROGRESS: TutorialProgress = {
  completedStepIds: [],
  checkedItemIds: [],
  favorited: false,
  updatedAt: new Date(0).toISOString(),
};

const EMPTY_STORE: ProgressStore = {};

/**
 * useSyncExternalStore requires getSnapshot() to return a stable reference
 * when nothing changed, or it loops forever re-rendering. localStorage
 * itself has no such notion, so the parsed store is cached and only
 * re-parsed when the raw string actually differs from last read.
 */
let cachedRaw: string | null = null;
let cachedStore: ProgressStore = EMPTY_STORE;

function readStore(): ProgressStore {
  if (typeof window === "undefined") return EMPTY_STORE;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedStore;

  cachedRaw = raw;
  try {
    cachedStore = raw ? (JSON.parse(raw) as ProgressStore) : EMPTY_STORE;
  } catch {
    cachedStore = EMPTY_STORE;
  }
  return cachedStore;
}

function writeStore(store: ProgressStore) {
  if (typeof window === "undefined") return;
  const raw = JSON.stringify(store);
  window.localStorage.setItem(STORAGE_KEY, raw);
  cachedRaw = raw;
  cachedStore = store;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function getProgress(slug: string): TutorialProgress {
  return readStore()[slug] ?? EMPTY_PROGRESS;
}

export function getAllProgress(): ProgressStore {
  return readStore();
}

export function subscribeToProgress(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function updateProgress(slug: string, updater: (current: TutorialProgress) => TutorialProgress) {
  const store = readStore();
  const current = store[slug] ?? EMPTY_PROGRESS;
  store[slug] = { ...updater(current), updatedAt: new Date().toISOString() };
  writeStore(store);
}

export function toggleFavorite(slug: string) {
  updateProgress(slug, (current) => ({ ...current, favorited: !current.favorited }));
}

export function setLastStep(slug: string, stepId: string) {
  updateProgress(slug, (current) => ({ ...current, lastStepId: stepId }));
}

export function setStepCompleted(slug: string, stepId: string, completed: boolean) {
  updateProgress(slug, (current) => {
    const set = new Set(current.completedStepIds);
    if (completed) set.add(stepId);
    else set.delete(stepId);
    return { ...current, completedStepIds: Array.from(set) };
  });
}

export function setItemChecked(slug: string, checkId: string, checked: boolean) {
  updateProgress(slug, (current) => {
    const set = new Set(current.checkedItemIds);
    if (checked) set.add(checkId);
    else set.delete(checkId);
    return { ...current, checkedItemIds: Array.from(set) };
  });
}

export function computeCompletionPercent(progress: TutorialProgress, totalSteps: number): number {
  if (totalSteps === 0) return 0;
  return Math.round((progress.completedStepIds.length / totalSteps) * 100);
}
