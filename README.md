# Tutoteamsys

Bibliothèque opérationnelle de procédures SEA, analytics, consentement et tracking — un système de procédures versionnées et vérifiables, pas un blog.

> Savoir quoi faire, dans quel ordre, pourquoi, comment le vérifier, et quand la procédure a été validée pour la dernière fois.

Documentation produit : [`PRODUCT.md`](PRODUCT.md) · Design : [`DESIGN.md`](DESIGN.md) · Spécification complète : [`docs/product-spec.md`](docs/product-spec.md) · Instructions agents : [`AGENTS.md`](AGENTS.md).

## État de ce dépôt

Cette itération livre la Phase A (fondation) et la Phase B (bibliothèque + lecteur de tutoriel, contenu de démonstration). L'authentification, l'administration éditoriale et l'assistant IA branché sont documentés (schéma, ADR, abstractions) mais pas encore implémentés — voir [`docs/adr/0004-scope-iteration-1.md`](docs/adr/0004-scope-iteration-1.md).

## Démarrer en local

Prérequis : Node.js ≥ 20.9, npm.

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Aucune variable d'environnement n'est requise pour développer : l'application utilise un adapter de contenu en mémoire (`src/content/seed`) et un fournisseur IA mocké tant que Supabase/une clé IA ne sont pas configurés.

## Scripts

```bash
npm run dev         # serveur de développement
npm run build        # build production
npm run start         # démarrer le build de production
npm run lint          # ESLint
npm run typecheck    # vérification TypeScript
npm run test          # tests unitaires (Vitest)
npm run test:watch  # Vitest en mode watch
npm run test:e2e     # tests end-to-end (Playwright)
```

## Variables d'environnement

Voir [`.env.example`](.env.example). Toutes sont optionnelles pour le développement local ; sans elles, l'application tourne avec les adapters mockés.

## Supabase local (préparation Phase C)

Le schéma cible est déjà écrit dans [`supabase/migrations/`](supabase/migrations) mais n'est pas encore branché à l'application. Pour l'explorer :

```bash
npx supabase init      # si non déjà fait
npx supabase start      # nécessite Docker
npx supabase db reset   # applique les migrations + supabase/seed.sql
```

## Déploiement

Cible : Vercel (application) + Supabase (base et stockage), avec environnements local/preview/production et variables gérées via le tableau de bord Vercel — jamais de clé committée.

## Stack

Next.js (App Router) · React · TypeScript strict · Tailwind CSS · shadcn/ui personnalisé · Lucide · Zod · Vitest/Testing Library · Playwright. Détail et justification : [`docs/adr/0002-stack-choice.md`](docs/adr/0002-stack-choice.md).

## Contribuer

Voir [`CONTRIBUTING.md`](CONTRIBUTING.md).
