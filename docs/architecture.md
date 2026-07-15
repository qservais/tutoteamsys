# Architecture

## Vue d'ensemble

Tutoteamsys est une application Next.js (App Router, TypeScript strict) qui sert une bibliothèque de tutoriels structurés. La donnée métier cible est PostgreSQL via Supabase (Auth, Storage, RLS, recherche plein texte, `pgvector`), mais **cette itération n'a pas de projet Supabase connecté** (aucune credential n'est disponible dans l'environnement de build) : voir `docs/adr/0004-scope-iteration-1.md`.

```text
Navigateur
  └─ Next.js App Router (RSC par défaut, composants client ciblés)
       ├─ src/features/tutorials  → lecture bibliothèque + lecteur
       ├─ src/features/content    → modèle de contenu, validation Zod
       ├─ src/lib/data            → couche d'accès aux données (adapter)
       │     ├─ adapter "seed"    → JSON en mémoire (utilisé aujourd'hui)
       │     └─ adapter "supabase"→ à implémenter en Phase C (voir supabase/)
       └─ src/components/ui       → primitives shadcn/ui personnalisées
```

## Couche de données : pattern adapter

`src/lib/data/tutorial-repository.ts` expose une interface (`TutorialRepository`) indépendante de la source. L'implémentation active (`seedTutorialRepository`) lit les fixtures TypeScript de `src/content/seed`. Une implémentation Supabase pourra être ajoutée sans changer les composants UI, qui ne consomment que l'interface.

Ce choix permet à l'application de fonctionner intégralement **sans clé ni base de données** (règle produit : "utilisable sans IA" et adapters mockés propres en l'absence de credentials), tout en gardant le chemin d'évolution vers Supabase directement exploitable.

## Modèle de contenu

Voir `docs/content-model.md`. Résumé : métadonnées relationnelles, contenu complet d'une version en JSON validé par Zod, version publiée immuable, progression indépendante du contenu.

## Schéma de données cible (Phase C)

Le schéma SQL complet (tables de `docs/product-spec.md` §12.1, RLS par rôle) est rédigé sous forme de migrations dans `supabase/migrations/` pour préparer le raccordement. Elles ont été appliquées avec succès contre un PostgreSQL 16 local (avec `pgvector` et un schéma `auth` minimal simulant Supabase) pour valider leur syntaxe et le trigger anti-auto-approbation — mais **jamais contre une instance Supabase réelle** (Auth/Storage/RLS en conditions réelles), et l'application ne les lit pas (`tutorialRepository` utilise l'adapter "seed"). Toute PR qui active réellement Supabase doit faire tourner ces migrations contre une instance Supabase locale (`npx supabase start`) et ajouter les tests RLS de `supabase/tests/`.

## IA

`src/lib/ai/provider.ts` définit une interface `AiProvider` (question → réponse streaming + citations). L'implémentation par défaut est `mockAiProvider`, qui répond uniquement à partir des tutoriels publiés indexés localement et refuse explicitement si aucune source suffisante n'est trouvée. Aucun appel réseau vers un fournisseur IA n'est effectué tant qu'aucune clé n'est configurée (`docs/ai-safety.md`).

## Outillage Claude Code (skills et plugins)

Installés au niveau du projet (voir `.claude/`) :

- **superpowers** (`claude-plugins-official`) et **ui-ux-pro-max** (`ui-ux-pro-max-skill`) — installés au bootstrap, voir `bootstrap-claude-skills.sh` fourni par le client.
- **VibeSec-Skill** (`.claude/skills/vibesec-skill/`, source : github.com/BehiSecc/VibeSec-Skill) — checklist de sécurisation (XSS, CSRF, SSRF, SQLi, XXE, upload, JWT, mass assignment). Contenu audité avant installation (pas d'instruction cachée détectée) ; utilisé pour la revue de sécurité de cette itération (aucune vulnérabilité de ce type trouvée : pas de `dangerouslySetInnerHTML`/`eval`, seul `fetch` du code est un appel same-origin vers `/api/assistant`, entrée validée par Zod côté serveur).

Volontairement **non installés**, avec justification :

- **Impeccable** (`pbakaus/impeccable`) — le registre `npx impeccable install` a répondu HTTP 403 via le proxy réseau de cet environnement ; à retenter dans un environnement avec accès sortant complet.
- **gstack** (`garrytan/gstack`) — écarté après revue : son script d'installation demande `sudo` non interactif (paquets système) et réécrit `~/.claude/settings.json` **global** (hors du dépôt) pour enregistrer des hooks, en plus d'embarquer un navigateur "anti-bot stealth" hors sujet pour ce projet. Empreinte jugée disproportionnée pour les besoins de Tutoteamsys.
- **GSD Core** (`open-gsd/gsd-core`) — installé puis **désinstallé** après audit : son installateur ajoute silencieusement une douzaine de hooks (`PreToolUse`/`PostToolUse`/`SessionStart`...) dans `.claude/settings.local.json`, interceptant chaque appel d'outil. Recoupe le rôle déjà tenu par Superpowers pour ce projet (workflow plan/TDD/exécution/revue) ; faire tourner les deux en parallèle risquait des instructions de méta-workflow contradictoires.
- **firecrawl-cli** (`firecrawl/firecrawl`) — son installeur `setup skills` a été bloqué par le classificateur automatique de l'environnement (modification de la configuration de Claude Code aux effets non revus). Pertinent pour la Phase 5 du produit (§13.5 de `docs/product-spec.md` : surveillance périodique des URL sources officielles, résumé de changement) une fois une clé `FIRECRAWL_API_KEY` disponible — à réévaluer à ce moment-là plutôt qu'installé sans usage immédiat.
- **humanizr/humanizer** — bibliothèque .NET (formatage de chaînes/dates/nombres), sans rapport avec la stack Next.js/TypeScript de ce projet.
- **claude-seo.md** — site non vérifiable (403 lors de la tentative de consultation, pas un dépôt GitHub) ; non installé par prudence.

## Rendu et performance

- Server Components par défaut ; `"use client"` limité aux interactions (bascule de mode, checklist, copie de code, recherche debouncée, drawer mobile).
- Recherche/filtres reflétés dans l'URL (`searchParams`) pour permettre partage et retour arrière — voir `docs/product-spec.md` §7.3.
- Next.js 16 : `params`/`searchParams` sont asynchrones dans les Server Components (`await props.params`), Turbopack est utilisé par défaut, `next lint` est remplacé par l'ESLint CLI direct.

## Tests

- Vitest + Testing Library pour la logique et les composants unitaires (schémas de contenu, réducteurs de progression, helpers de recherche).
- Playwright pour les parcours bout en bout listés dans `docs/product-spec.md` §8 du prompt maître (voir `tests/e2e`).
- `supabase/tests/` contiendra les tests RLS lorsque Supabase sera connecté.

## Déploiement cible

- Vercel pour l'application, Supabase pour la base/stockage.
- Environnements local / preview / production, variables documentées dans `.env.example`, aucune clé committée.
