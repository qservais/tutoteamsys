"use client";

import { useSyncExternalStore } from "react";

import { getReadingMode, subscribeToReadingMode } from "./reading-mode-store";
import { READING_MODE_DEFAULT, type ReadingMode } from "./mode";

export function useReadingMode(): ReadingMode {
  return useSyncExternalStore(subscribeToReadingMode, getReadingMode, () => READING_MODE_DEFAULT);
}
