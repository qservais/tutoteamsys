# ADR 0002 — Choix de stack applicative

- Statut : accepté
- Date : 2026-07-15

## Contexte

`docs/product-spec.md` §14 recommande Next.js App Router + TypeScript strict + Tailwind + shadcn/ui + Zod + TipTap + Supabase + Vitest/Testing Library/Playwright/axe.

## Décision

Stack adoptée telle quelle, avec les versions stables disponibles au moment du bootstrap (2026-07-15) :

- Next.js 16.2 (App Router, Turbopack par défaut, `params`/`searchParams` async), React 19.2, TypeScript strict.
- Tailwind CSS v4 (config via `@theme` CSS, pas de `tailwind.config.js` legacy).
- shadcn/ui comme base de primitives, personnalisé avec les tokens Tutoteamsys — jamais l'apparence par défaut.
- Zod v4 pour la validation de contenu et de formulaires.
- Vitest + Testing Library pour les tests unitaires/composants, Playwright pour l'e2e, `@axe-core/playwright` pour l'audit accessibilité automatisé.
- Pas de monorepo : un seul package applicatif, complexité non justifiée à ce stade.

TipTap (éditeur structuré) et Supabase (Auth/DB/Storage) sont **différés** à leurs phases respectives (D et C) — voir ADR 0004 — plutôt qu'installés sans usage immédiat, pour éviter les dépendances mortes et le lockfile inutilement large.

## Conséquences

- Le lockfile (`package-lock.json`) est la source de vérité des versions ; toute mise à jour majeure doit passer par un nouvel ADR si elle change un comportement structurant (ex. migration Cache Components).
- L'ajout de TipTap/Supabase JS clients se fera dans les PR qui implémentent réellement Phase C/D, pas avant.
