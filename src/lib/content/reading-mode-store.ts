"use client";

import { READING_MODE_DEFAULT, READING_MODE_STORAGE_KEY, type ReadingMode } from "./mode";

const CHANGE_EVENT = "tutoteamsys:reading-mode-change";

export function getReadingMode(): ReadingMode {
  if (typeof window === "undefined") return READING_MODE_DEFAULT;
  const stored = window.localStorage.getItem(READING_MODE_STORAGE_KEY);
  return stored === "quick" || stored === "guided" ? stored : READING_MODE_DEFAULT;
}

export function setReadingMode(mode: ReadingMode) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(READING_MODE_STORAGE_KEY, mode);
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function subscribeToReadingMode(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
