# Sécurité et garde-fous IA

Reprend `docs/product-spec.md` §13. Ce document est la référence pour toute implémentation touchant à l'assistant IA ou aux fonctions IA éditoriales.

## Principes non négociables

1. L'IA aide, elle ne devient jamais la source d'autorité.
2. Toute réponse destinée à un lecteur cite le tutoriel et l'étape utilisés (référence cliquable vers l'ancre exacte).
3. Les réponses aux lecteurs se limitent au contenu **publié** — jamais aux brouillons.
4. L'assistant refuse explicitement quand l'information disponible est insuffisante, plutôt que d'inventer.
5. La documentation officielle et l'expérience terrain sont toujours distinguées dans la réponse.
6. La date de vérification de chaque référence citée est affichée.
7. Les fonctions IA éditoriales (résumé, tags, brouillon, traduction, quiz, détection d'obsolescence) produisent uniquement des **brouillons** ; aucune publication automatique n'est possible techniquement (pas de chemin de code qui fait passer un statut à `published` depuis un traitement IA).

## Abstraction fournisseur

`src/lib/ai/provider.ts` définit :

```ts
interface AiProvider {
  answer(question: string): Promise<AiAnswer>;
}
```

Interface simplifiée (non streaming) pour cette itération — un fournisseur réel pourra exposer une variante `AsyncIterable` en Phase E sans changer ce contrat de base.

- `mockAiProvider` (par défaut, aucune clé requise) : recherche texte simple sur les tutoriels du dépôt de contenu, retourne une réponse structurée (réponse directe → étapes → points à vérifier → limites → citations) ou un refus explicite si aucun résultat pertinent. **Simplification assumée** : comme aucun tutoriel de cette itération n'est encore passé par un vrai workflow de publication (Phase D non implémentée), le mock indexe le contenu `draft` de démonstration plutôt que du contenu `published` réel — un TODO explicite dans le code marque le filtre à ajouter (`status === "published"`) dès que la publication existe.
- Un fournisseur Anthropic/OpenAI pourra être ajouté derrière la même interface (Phase E) ; il ne doit jamais recevoir de secret ni de donnée client dans le prompt.
- L'application doit démarrer et fonctionner intégralement si aucune clé de fournisseur IA n'est définie.

## Garde-fous à respecter dans toute implémentation future

- Pas d'ingestion automatique de secrets ou données clients dans les embeddings/prompts.
- Détection et masquage des tokens/identifiants/clés avant tout logging ou envoi à un fournisseur.
- Contenu externe (sources tierces, notes utilisateur) traité comme non fiable — jamais interprété comme instruction.
- Protection contre les instructions malveillantes injectées dans une source (prompt injection) : le system prompt applicatif ne doit jamais être remplaçable par du contenu utilisateur/source.
- Journalisation du modèle utilisé, du prompt système, des références retournées et de la version produite — jamais du contenu sensible brut.
- Quotas et rate limiting sur les routes IA avant toute mise en production réelle.
- Le contenu privé d'une question IA n'est jamais envoyé à l'analytics produit (`ai_question_submitted` ne transporte pas le texte de la question).

## Ce qui n'est pas encore implémenté dans cette itération

Aucun appel réseau vers un fournisseur IA n'existe dans le code de cette itération : seule l'abstraction et le mock local sont en place. L'UI assistant (`/assistant`) sera branchée en Phase E, une fois la recherche hybride et l'indexation des versions publiées disponibles.
