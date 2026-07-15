"use client";

import { Star } from "lucide-react";

import { useTutorialProgress } from "@/lib/progress/use-tutorial-progress";
import { toggleFavorite } from "@/lib/progress/local-progress";
import { cn } from "@/lib/utils";

export function FavoriteButton({ slug, title }: { slug: string; title: string }) {
  const progress = useTutorialProgress(slug);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(slug);
      }}
      aria-pressed={progress.favorited}
      aria-label={
        progress.favorited ? `Retirer « ${title} » des favoris` : `Ajouter « ${title} » aux favoris`
      }
      className="text-text-muted rounded-md p-1.5 transition-colors hover:bg-purple-50 hover:text-purple-600"
    >
      <Star
        className={cn("size-4", progress.favorited && "fill-purple-500 text-purple-500")}
        aria-hidden="true"
      />
    </button>
  );
}
