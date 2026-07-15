"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useTutorialProgress } from "@/lib/progress/use-tutorial-progress";
import { setItemChecked } from "@/lib/progress/local-progress";
import type { ChecklistItem } from "@/types/content";

export function ChecklistBlockView({ slug, items }: { slug: string; items: ChecklistItem[] }) {
  const progress = useTutorialProgress(slug);

  return (
    <ul className="border-success/30 bg-success-bg rounded-lg border p-4">
      {items.map((item) => {
        const checked = progress.checkedItemIds.includes(item.id);
        return (
          <li key={item.id} className="flex items-start gap-3 py-1.5 first:pt-0 last:pb-0">
            <Checkbox
              id={`checklist-${item.id}`}
              checked={checked}
              onCheckedChange={(value) => setItemChecked(slug, item.id, value === true)}
              className="mt-0.5"
            />
            <label htmlFor={`checklist-${item.id}`} className="text-text text-sm">
              {item.label}
              {item.required && (
                <span className="text-danger ml-1.5 text-xs font-medium">obligatoire</span>
              )}
            </label>
          </li>
        );
      })}
    </ul>
  );
}
