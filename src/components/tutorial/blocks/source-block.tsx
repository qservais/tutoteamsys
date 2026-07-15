import { BookMarked } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SOURCE_NATURE_LABELS } from "@/lib/content/labels";
import type { Source } from "@/types/content";

export function SourceBlockView({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;

  return (
    <div className="border-border bg-canvas rounded-lg border p-4">
      <p className="text-text-strong flex items-center gap-2 text-sm font-semibold">
        <BookMarked className="size-4" aria-hidden="true" />
        Sources
      </p>
      <ul className="mt-2 flex flex-col gap-2">
        {sources.map((source) => (
          <li key={source.id} className="flex flex-wrap items-center gap-2 text-sm">
            <Badge variant="neutral">{SOURCE_NATURE_LABELS[source.nature]}</Badge>
            {source.url ? (
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-purple-600 underline-offset-2 hover:underline"
              >
                {source.label}
              </a>
            ) : (
              <span className="text-text font-medium">{source.label}</span>
            )}
            {source.lastCheckedAt && (
              <span className="text-text-muted text-xs">vérifiée le {source.lastCheckedAt}</span>
            )}
            {source.note && <span className="text-text-muted text-xs italic">— {source.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
