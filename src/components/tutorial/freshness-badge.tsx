import { CheckCircle2, Clock, AlertTriangle, RefreshCcw, Archive } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { computeFreshness, FRESHNESS_LABELS, type FreshnessBadge } from "@/lib/content/freshness";
import type { TutorialMetadata } from "@/types/content";

const ICONS: Record<FreshnessBadge, typeof CheckCircle2> = {
  "verified-recently": CheckCircle2,
  "review-soon": Clock,
  "review-overdue": AlertTriangle,
  "interface-may-have-changed": RefreshCcw,
  archived: Archive,
};

const VARIANTS: Record<FreshnessBadge, "success" | "warning" | "danger" | "info" | "neutral"> = {
  "verified-recently": "success",
  "review-soon": "warning",
  "review-overdue": "danger",
  "interface-may-have-changed": "info",
  archived: "neutral",
};

export function FreshnessBadgeDisplay({
  metadata,
}: {
  metadata: Pick<TutorialMetadata, "status" | "reviewDueAt" | "platformVersionNote">;
}) {
  const freshness = computeFreshness(metadata);
  if (!freshness) return null;

  const Icon = ICONS[freshness];

  return (
    <Badge variant={VARIANTS[freshness]}>
      <Icon className="size-3.5" aria-hidden="true" />
      {FRESHNESS_LABELS[freshness]}
    </Badge>
  );
}
