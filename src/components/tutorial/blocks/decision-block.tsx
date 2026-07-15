import { GitBranch } from "lucide-react";

import type { DecisionBranch } from "@/types/content";

export function DecisionBlockView({ branches }: { branches: DecisionBranch[] }) {
  return (
    <div className="rounded-lg border border-purple-200 bg-purple-50">
      <p className="flex items-center gap-2 border-b border-purple-200 px-4 py-2.5 text-sm font-semibold text-purple-700">
        <GitBranch className="size-4" aria-hidden="true" />
        Selon votre contexte
      </p>
      <ul className="divide-y divide-purple-200/70">
        {branches.map((branch) => (
          <li key={branch.id} className="px-4 py-3 text-sm">
            <p className="text-text-strong font-medium">Si : {branch.condition}</p>
            <p className="text-text mt-1">Alors : {branch.outcome}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
