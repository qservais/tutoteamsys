import { ImageOff } from "lucide-react";

import type { Annotation } from "@/types/content";

export function ImageBlockView({
  alt,
  caption,
  annotations,
}: {
  alt: string;
  caption?: string;
  annotations?: Annotation[];
}) {
  return (
    <figure className="border-border bg-canvas rounded-lg border border-dashed p-6 text-center">
      <div className="text-text-muted flex flex-col items-center gap-2">
        <ImageOff className="size-6" aria-hidden="true" />
        <p className="text-sm">Capture à ajouter — {alt}</p>
      </div>
      {annotations && annotations.length > 0 && (
        <ul className="text-text-muted mt-3 flex flex-col gap-1 text-left text-xs">
          {annotations.map((annotation) => (
            <li key={annotation.id}>• {annotation.label}</li>
          ))}
        </ul>
      )}
      {caption && <figcaption className="text-text-muted mt-2 text-xs">{caption}</figcaption>}
    </figure>
  );
}
