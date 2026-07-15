# Modèle de contenu

Source de vérité en code : `src/types/content.ts` (types) et `src/lib/content/schema.ts` (schémas Zod). Ce document explique les intentions ; en cas de divergence, le code fait foi.

## Principes

1. **Un contenu, deux modes.** Un tutoriel est une arborescence unique d'étapes et de blocs. Le mode d'affichage (Rappel express / Guidé) est une projection côté UI qui choisit quels blocs afficher — jamais deux documents séparés. Voir `src/lib/content/mode.ts::pickBlocksForMode`.
2. **Étape vérifiable.** Toute `TutorialStep` porte `objective`, `expectedResult` et au moins un `ValidationCheck` lorsque `required: true`.
3. **Niveau de certitude explicite.** Les blocs `mandatory` / `recommendation` / `field-experience` portent un `certainty` (`obligatoire`, `recommandé`, `optionnel`, `selon-contexte`, `retour-experience`, `a-faire-valider`).
4. **Nature de la source explicite.** `SourceBlock` référence des `Source` typées (`official`, `legal`, `internal-procedure`, `field-experience`, `community`, `hypothesis`).
5. **Version immuable.** `TutorialVersion` publié n'est jamais modifié en place ; une édition crée une nouvelle version en `draft`.

## Métadonnées (`TutorialMetadata`)

Reprend fidèlement `docs/product-spec.md` §11.1 : `title`, `slug`, `summary`, `platformIds`, `categoryIds`, `collectionIds`, `tags`, `difficulty`, `tutorialType`, `estimatedMinutes`, `prerequisites`, `learningObjectives`, `status`, `language`, `ownerId`, `reviewerId?`, `lastVerifiedAt?`, `reviewDueAt?`, `version`.

## Étape (`TutorialStep`)

`id`, `order`, `title`, `objective`, `required`, `quickSummary` (affiché en Rappel express), `estimatedMinutes?`, `prerequisites?`, `blocks: TutorialBlock[]`, `expectedResult`, `validationChecks: ValidationCheck[]`, `stopConditions?`.

`quickSummary` + les blocs marqués `showInQuickMode: true` (mandatory, validation, checklist, code, data-layer, warning) sont ce que le mode Rappel express affiche. Le mode Guidé affiche tous les blocs dans l'ordre.

## Blocs (`TutorialBlock`)

Union discriminée par `type` : `rich-text`, `why`, `prerequisite`, `mandatory`, `recommendation`, `field-experience`, `warning`, `common-mistake`, `code`, `data-layer`, `image`, `annotated-image`, `checklist`, `validation`, `troubleshooting`, `decision`, `table`, `source`. Chaque bloc est validé par un schéma Zod discriminé pour rejeter le contenu malformé avant tout rendu.

## Contrôle de validation (`ValidationCheck`)

`id`, `label`, `method`, `expectedResult`, `required`, `evidenceType?` (`checkbox` | `text` | `url` | `image`). Le lecteur enregistre l'état coché/rempli dans la progression utilisateur — jamais dans le contenu versionné.

## Statuts éditoriaux

```text
draft → in_review → changes_requested → approved → published → needs_review → archived
```

Voir `src/types/content.ts::TutorialStatus`. Le workflow complet (transition, approbation, audit log) est prévu pour l'itération éditoriale (Phase D) ; cette itération expose le statut en lecture seule sur les fixtures de démonstration (toutes en `draft`/`demo`, jamais `published` sans relecture humaine réelle).

## Fraîcheur

`lastVerifiedAt`, `reviewDueAt`, `reviewIntervalDays`, `verifiedBy`, `platformVersionNote`, `sourceLastCheckedAt` pilotent les badges "Vérifié récemment / À revérifier bientôt / Vérification échue / Interface potentiellement modifiée / Archivé" (`src/lib/content/freshness.ts`).
