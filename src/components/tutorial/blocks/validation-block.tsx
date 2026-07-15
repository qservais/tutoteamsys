"use client";

import { ShieldCheck } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { useTutorialProgress } from "@/lib/progress/use-tutorial-progress";
import { setItemChecked } from "@/lib/progress/local-progress";
import type { ValidationCheck } from "@/types/content";

export function ValidationBlockView({ slug, checks }: { slug: string; checks: ValidationCheck[] }) {
  const progress = useTutorialProgress(slug);

  return (
    <div className="border-success/30 bg-surface rounded-lg border">
      <p className="border-success/20 bg-success-bg text-success flex items-center gap-2 border-b px-4 py-2.5 text-sm font-semibold">
        <ShieldCheck className="size-4" aria-hidden="true" />
        Contrôle de validation
      </p>
      <ul className="divide-border divide-y">
        {checks.map((check) => {
          const checked = progress.checkedItemIds.includes(check.id);
          return (
            <li key={check.id} className="flex items-start gap-3 px-4 py-3">
              <Checkbox
                id={`validation-${check.id}`}
                checked={checked}
                onCheckedChange={(value) => setItemChecked(slug, check.id, value === true)}
                className="mt-0.5"
              />
              <div className="text-sm">
                <label htmlFor={`validation-${check.id}`} className="text-text-strong font-medium">
                  {check.label}
                  {check.required && (
                    <span className="text-danger ml-1.5 text-xs font-medium">obligatoire</span>
                  )}
                </label>
                <p className="text-text-muted mt-1">
                  <span className="text-text font-medium">Méthode : </span>
                  {check.method}
                </p>
                <p className="text-text-muted">
                  <span className="text-text font-medium">Résultat attendu : </span>
                  {check.expectedResult}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
