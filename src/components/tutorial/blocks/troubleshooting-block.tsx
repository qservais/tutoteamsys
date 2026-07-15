import { Wrench } from "lucide-react";

import type { TroubleshootingCase } from "@/types/content";

export function TroubleshootingBlockView({ cases }: { cases: TroubleshootingCase[] }) {
  return (
    <div className="border-border bg-surface rounded-lg border">
      <p className="border-border text-text-strong flex items-center gap-2 border-b px-4 py-2.5 text-sm font-semibold">
        <Wrench className="size-4" aria-hidden="true" />
        Dépannage
      </p>
      <dl className="divide-border divide-y">
        {cases.map((item) => (
          <div key={item.id} className="px-4 py-3 text-sm">
            <dt className="text-text-strong font-medium">Symptôme : {item.symptom}</dt>
            <dd className="text-text-muted mt-1">
              <span className="text-text font-medium">Cause probable : </span>
              {item.cause}
            </dd>
            <dd className="text-text-muted mt-1">
              <span className="text-text font-medium">Correction : </span>
              {item.fix}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
