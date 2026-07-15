# ADR 0004 — Portée de cette itération : Phase A + Phase B, Supabase documenté mais non connecté

- Statut : accepté
- Date : 2026-07-15

## Contexte

Le prompt maître décrit 6 phases (Fondation, Bibliothèque/lecteur, Auth/progression, Administration éditoriale, Assistant IA, Durcissement) et demande explicitement de ne pas tout faire dans une seule PR, de ne jamais inventer de clé API, et d'utiliser des adapters mockés propres en l'absence de credentials.

Cet environnement de build ne dispose d'aucun projet Supabase ni d'aucune clé de fournisseur IA.

## Décision

Cette itération livre :

- Phase A complète : documentation, design tokens, structure de dépôt, CI, gabarits GitHub.
- Phase B (MVP visuel + bibliothèque) : shell, accueil, recherche/filtres reflétés dans l'URL, lecteur de tutoriel avec bascule Rappel express/Guidé, blocs pédagogiques, progression **locale** (stockage navigateur, pas de compte), contenu de démonstration réaliste (dont le tutoriel complet "Lancer un compte Google Ads").
- Le schéma SQL cible (Phase C, §12.1) est rédigé sous forme de migrations dans `supabase/migrations/`. Elles ont été validées syntaxiquement (appliquées avec succès, y compris `pgvector` et le trigger anti-auto-approbation, contre un PostgreSQL local jetable avec un schéma `auth` minimal simulé) mais **jamais contre une instance Supabase réelle** (Auth/Storage/RLS en conditions réelles) et sont **non branchées à l'application** — `tutorialRepository` reste sur l'adapter "seed" en mémoire.

Cette itération ne livre pas (reporté aux PR suivantes, voir §20 de `docs/product-spec.md`) :

- Authentification réelle, comptes, RLS en vigueur, favoris/assignations persistants (Phase C).
- Éditeur structuré, workflow de relecture opérant, publication (Phase D).
- Assistant IA branché à un fournisseur réel, indexation/embeddings (Phase E — seule l'abstraction + mock existent).

## Conséquences

- Aucune fonctionnalité de cette itération ne prétend être "terminée" au sens de `docs/product-spec.md` §24 si elle dépend d'une donnée serveur : la progression et les favoris sont explicitement documentés comme locaux/non persistants côté serveur dans l'UI et le code.
- Les PR suivantes qui activent Supabase doivent d'abord faire tourner les migrations contre une instance locale et écrire les tests RLS avant de basculer l'adapter de données de "seed" vers "supabase".
