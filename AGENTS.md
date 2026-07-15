# Tutoteamsys — Instructions pour agents (Claude Code et autres)

Bibliothèque opérationnelle de procédures SEA, analytics, consentement et tracking. Système de procédures versionnées, pas un blog. Lire `PRODUCT.md` et `DESIGN.md` avant toute modification substantielle ; la spécification complète est `docs/product-spec.md`.

## Règles impératives (ne jamais enfreindre)

1. Ne jamais committer de secret, clé API ou donnée client. Pas de clé inventée.
2. Un contenu SEA sensible aux changements de plateforme reste `draft`/démo tant qu'il n'a pas été relu par un humain — ne jamais le marquer `published`/`vérifié` depuis du code ou une génération automatique.
3. Une version de tutoriel `published` est immuable : toute modification crée une nouvelle version.
4. Un auteur ne peut pas auto-approuver son propre contenu.
5. Toute réponse IA destinée à un lecteur cite le tutoriel et l'étape utilisés ; l'IA ne publie jamais automatiquement (voir `docs/ai-safety.md`).
6. TypeScript strict partout. Pas de fonctionnalité marquée terminée sans test ou preuve (capture, commande de validation).
7. Ne pas tout faire dans un fichier ou une PR unique — découper (voir `docs/product-spec.md` §20).
8. En l'absence de credentials Supabase/IA, utiliser l'adapter "seed" en mémoire (`src/lib/data`) — jamais bloquer l'app faute de clé.

## Commandes

```bash
npm run dev         # serveur de développement (Turbopack)
npm run build        # build production
npm run lint          # ESLint (flat config, remplace `next lint` retiré en Next 16)
npm run typecheck    # tsc --noEmit
npm run test          # Vitest
npm run test:e2e     # Playwright (npx playwright install --with-deps si nécessaire)
```

## Où se trouvent les choses

- `docs/product-spec.md` — cahier des charges complet (référence produit/UX/technique).
- `docs/architecture.md`, `docs/content-model.md`, `docs/design-reference.md`, `docs/ai-safety.md` — détail technique par sujet.
- `docs/adr/` — décisions prises sans bloquer sur des préférences mineures ; en ajouter une nouvelle pour tout choix structurant ou irréversible.
- `src/types/content.ts` + `src/lib/content/schema.ts` — modèle de contenu, source de vérité.
- `src/content/seed/` — contenu de démonstration typé/validé.
- `src/lib/data/tutorial-repository.ts` — interface d'accès aux données (adapter "seed" actif, "supabase" à implémenter en Phase C).
- `src/lib/ai/provider.ts` — abstraction IA, `mockAiProvider` par défaut.
- `supabase/migrations/` — schéma cible documenté, **non connecté** dans cette itération (voir `docs/adr/0004-scope-iteration-1.md`).
- `tests/e2e/` — parcours Playwright d'acceptation.

## Framework : Next.js 16 (breaking changes vs. entraînement)

<!-- BEGIN:nextjs-agent-rules -->

Cette version de Next.js a des changements cassants par rapport aux connaissances d'entraînement standard : `params`/`searchParams` sont désormais des Promises dans les Server Components (`const { slug } = await props.params`), Turbopack est utilisé par défaut, `next lint` a été retiré (utiliser l'ESLint CLI, déjà configuré), le fichier `middleware` est renommé `proxy`. Lire `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` avant d'introduire un pattern qui suppose l'ancien comportement.
<!-- END:nextjs-agent-rules -->

## Ne pas bloquer sur des préférences mineures

Prendre les décisions cohérentes avec `docs/product-spec.md`, les documenter dans un ADR si structurantes, et continuer. Demander une intervention humaine uniquement pour un accès, un secret, une autorisation GitHub ou un choix réellement irréversible.
