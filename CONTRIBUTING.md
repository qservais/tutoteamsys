# Contribuer à Tutoteamsys

## Principes

- Tutoteamsys est un système de procédures versionnées, pas un blog : toute contribution de contenu doit rester vérifiable (objectif/action/résultat attendu/contrôle par étape).
- Tout contenu SEA sensible aux changements de plateforme reste `draft`/démo tant qu'il n'a pas été relu par un humain compétent sur la plateforme concernée.
- Aucun secret, clé API ou donnée client ne doit jamais être committé. Utilisez `.env.local` (ignoré par git) et documentez la variable dans `.env.example`.

## Workflow Git

- Branches de fonctionnalité depuis `main`, une PR par sujet cohérent (voir découpage `docs/product-spec.md` §20).
- Commits [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`).
- Ne pas pousser directement sur `main`.

## Avant d'ouvrir une PR

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e   # si Playwright est installé localement (npx playwright install)
```

Une PR n'est pas prête si un de ces contrôles échoue silencieusement. Documentez explicitement tout ce qui reste rouge ou hors périmètre dans la description de la PR — ne le masquez jamais.

## Contenu éditorial

- Un auteur ne peut pas auto-approuver son propre contenu (règle produit, appliquée dès que le workflow de relecture de la Phase D existe).
- Une modification de contenu publié crée toujours une nouvelle version ; ne jamais éditer une version `published` en place.
- Citez la nature de chaque source (officielle, légale, interne, terrain, communautaire, hypothèse) — voir `docs/content-model.md`.

## Style de code

- TypeScript strict, pas de `any` non justifié.
- Composants Server par défaut ; `"use client"` seulement pour l'interactivité réelle.
- Pas de sur-architecture : préférez la duplication simple à une abstraction prématurée pour 2–3 usages.
- Accessibilité non négociable : tout composant interactif doit être utilisable au clavier avant d'être considéré terminé.

## Definition of Done

Voir `docs/product-spec.md` §24 : besoin couvert, états loading/vide/erreur/succès gérés, desktop+mobile testés, clavier/a11y contrôlés, code typé, tests pertinents verts, documentation à jour, aucune valeur sensible committée, preuve visuelle jointe à la PR.
