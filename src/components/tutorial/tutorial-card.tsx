import Link from "next/link";
import { Clock, ListChecks } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/tutorial/favorite-button";
import { FreshnessBadgeDisplay } from "@/components/tutorial/freshness-badge";
import { ProgressPill } from "@/components/tutorial/progress-pill";
import { DIFFICULTY_LABELS } from "@/lib/content/labels";
import type { Tutorial } from "@/types/content";
import type { Platform } from "@/types/taxonomy";

export function TutorialCard({
  tutorial,
  platforms,
}: {
  tutorial: Tutorial;
  platforms: Platform[];
}) {
  const { metadata } = tutorial;
  const tutorialPlatforms = platforms.filter((p) => metadata.platformIds.includes(p.id));

  return (
    <Link
      href={`/tutoriels/${metadata.slug}`}
      className="group border-border bg-surface flex h-full flex-col rounded-lg border p-5 shadow-[0_1px_2px_rgba(16,23,42,0.06)] transition-colors hover:border-purple-300"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {tutorialPlatforms.map((platform) => (
            <span
              key={platform.id}
              className="border-border text-text inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium"
            >
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: platform.colorAccent }}
                aria-hidden="true"
              />
              {platform.name}
            </span>
          ))}
        </div>
        <FavoriteButton slug={metadata.slug} title={metadata.title} />
      </div>

      <h3 className="text-text-strong mt-3 text-base font-semibold group-hover:text-purple-700">
        {metadata.title}
      </h3>
      <p className="text-text-muted mt-1.5 line-clamp-2 text-sm">{metadata.summary}</p>

      <div className="text-text-muted mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <Badge variant="purple">{DIFFICULTY_LABELS[metadata.difficulty]}</Badge>
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3.5" aria-hidden="true" />
          {metadata.estimatedMinutes} min
        </span>
        <span className="inline-flex items-center gap-1">
          <ListChecks className="size-3.5" aria-hidden="true" />
          {tutorial.steps.length} étapes
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <FreshnessBadgeDisplay metadata={metadata} />
        {metadata.isDemoContent && <Badge variant="warning">Démo — à valider</Badge>}
      </div>

      <ProgressPill slug={metadata.slug} totalSteps={tutorial.steps.length} />
    </Link>
  );
}
