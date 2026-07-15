import type { Metadata } from "next";
import Link from "next/link";

import { glossaryTerms } from "@/content/seed/glossary";

export const metadata: Metadata = {
  title: "Glossaire",
  description:
    "Définitions des termes SEA, analytics, consentement et tracking utilisés par Tutoteamsys.",
};

export default function GlossaryPage() {
  const sorted = [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <h1 className="text-text-strong text-2xl font-bold">Glossaire</h1>
      <p className="text-text-muted mt-2">
        Les termes clés utilisés dans les tutoriels Tutoteamsys.
      </p>
      <dl className="divide-border border-border bg-surface mt-6 flex flex-col divide-y rounded-lg border">
        {sorted.map((entry) => (
          <div key={entry.id} id={entry.id} className="scroll-mt-24 px-5 py-4">
            <dt className="text-text-strong font-semibold">{entry.term}</dt>
            <dd className="text-text mt-1 text-sm">{entry.definition}</dd>
            {entry.relatedSlugs && entry.relatedSlugs.length > 0 && (
              <dd className="mt-2 flex flex-wrap gap-2">
                {entry.relatedSlugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/tutoriels/${slug}`}
                    className="text-xs font-medium text-purple-600 hover:text-purple-700"
                  >
                    Voir le tutoriel →
                  </Link>
                ))}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </div>
  );
}
