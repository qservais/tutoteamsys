import Link from "next/link";

import type { Tutorial } from "@/types/content";

export function RelatedTutorials({ tutorials }: { tutorials: Tutorial[] }) {
  if (tutorials.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-2">
      <h2 id="related-heading" className="text-text-strong text-base font-bold">
        Tutoriels liés
      </h2>
      <ul className="mt-3 flex flex-col gap-2">
        {tutorials.map((tutorial) => (
          <li key={tutorial.metadata.slug}>
            <Link
              href={`/tutoriels/${tutorial.metadata.slug}`}
              className="border-border text-text block rounded-md border px-3.5 py-2.5 text-sm font-medium hover:border-purple-300 hover:text-purple-700"
            >
              {tutorial.metadata.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
