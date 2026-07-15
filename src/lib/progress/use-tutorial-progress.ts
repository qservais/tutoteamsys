"use client";

import { useSyncExternalStore } from "react";

import {
  getAllProgress,
  getProgress,
  subscribeToProgress,
  type TutorialProgress,
} from "./local-progress";

const EMPTY_PROGRESS: TutorialProgress = {
  completedStepIds: [],
  checkedItemIds: [],
  favorited: false,
  updatedAt: new Date(0).toISOString(),
};

const EMPTY_ALL_PROGRESS: Record<string, TutorialProgress> = {};

function getServerSnapshot(): TutorialProgress {
  return EMPTY_PROGRESS;
}

function getServerAllSnapshot(): Record<string, TutorialProgress> {
  return EMPTY_ALL_PROGRESS;
}

export function useTutorialProgress(slug: string): TutorialProgress {
  return useSyncExternalStore(subscribeToProgress, () => getProgress(slug), getServerSnapshot);
}

export function useAllProgress(): Record<string, TutorialProgress> {
  return useSyncExternalStore(subscribeToProgress, getAllProgress, getServerAllSnapshot);
}
