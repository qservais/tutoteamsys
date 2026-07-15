import type { TutorialMetadata, TutorialStatus } from "@/types/content";

export type FreshnessBadge =
  | "verified-recently"
  | "review-soon"
  | "review-overdue"
  | "interface-may-have-changed"
  | "archived";

export const FRESHNESS_LABELS: Record<FreshnessBadge, string> = {
  "verified-recently": "Vérifié récemment",
  "review-soon": "À revérifier bientôt",
  "review-overdue": "Vérification échue",
  "interface-may-have-changed": "Interface potentiellement modifiée",
  archived: "Archivé",
};

const SOON_THRESHOLD_DAYS = 14;

export function computeFreshness(
  metadata: Pick<TutorialMetadata, "status" | "reviewDueAt" | "platformVersionNote">,
  now: Date = new Date(),
): FreshnessBadge | null {
  const status: TutorialStatus = metadata.status;

  if (status === "archived") return "archived";
  if (metadata.platformVersionNote) return "interface-may-have-changed";
  if (!metadata.reviewDueAt) return null;

  const due = new Date(metadata.reviewDueAt);
  const diffDays = (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays < 0) return "review-overdue";
  if (diffDays <= SOON_THRESHOLD_DAYS) return "review-soon";
  return "verified-recently";
}
