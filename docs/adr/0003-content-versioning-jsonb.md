# ADR 0003 — Modélisation du contenu : métadonnées relationnelles + version en JSON validé

- Statut : accepté
- Date : 2026-07-15

## Contexte

`docs/product-spec.md` §12.2 impose : métadonnées en colonnes relationnelles, contenu complet d'une version en JSONB validé par Zod, version publiée immuable, embeddings calculés uniquement sur les versions publiées.

## Décision

- `TutorialMetadata` (relationnel) reste séparé du corps versionné (`TutorialVersion.content`, structure `TutorialStep[]`/`TutorialBlock[]`, sérialisé en JSON et validé par un schéma Zod discriminé à l'écriture **et** à la lecture).
- Une nouvelle édition crée toujours une nouvelle ligne de version (jamais de `UPDATE` sur une version `published`).
- La progression utilisateur (`user_step_progress`, `user_tutorial_progress`) est un modèle séparé qui référence une version, jamais imbriquée dans le contenu.
- Dans cette itération (adapter "seed", pas de Supabase connecté), le même principe est respecté en mémoire : `src/content/seed/*.ts` exporte des objets `TutorialVersion` typés/validés par les mêmes schémas Zod qui serviront pour Postgres, pour que la migration future n'exige pas de re-modélisation.

## Conséquences

- Le front-end ne fait jamais confiance à une structure de contenu non validée, y compris les fixtures de démonstration.
- Le schéma Zod de `src/lib/content/schema.ts` est la seule source de vérité de validation, partagée entre seed, futurs formulaires d'édition et (plus tard) contraintes Postgres.
