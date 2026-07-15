# Référence design détaillée

Complète `DESIGN.md`. Reprend la direction visuelle décrite dans `docs/product-spec.md` §8, telle qu'exigée par les visuels de référence transmis par le client (non inclus dans ce dépôt).

## Layout global

- **Desktop (≥1024px)** : sidebar fixe `--navy-950`, largeur 248–280px, logo en haut, navigation par icônes Lucide + libellés, sections "Administration" visibles seulement pour les rôles autorisés. Contenu principal sur fond `--canvas`, cartes sur `--surface`.
- **Tablette (768–1023px)** : sidebar réductible (icônes seules ou drawer), sommaire de tutoriel devient un panneau repliable, grille de cartes à 2 colonnes.
- **Mobile (<768px)** : sidebar en drawer (bouton menu dans le header), une colonne, recherche accessible en haut, bascule de mode Rappel express/Guidé visible en permanence (barre sticky non intrusive), sommaire en accordéon, aucune action seulement au survol, aucune information cachée par un élément sticky.

## Page d'accueil

Ordre des sections : sidebar → recherche globale → hero gradient violet ("Bibliothèque de savoir SEA") → raccourcis plateformes → grille de tutoriels → section "Reprendre" (si progression locale) → section "Récemment mis à jour" → collections.

Carte de tutoriel : icône/logo plateforme, plateforme, titre, résumé court, niveau, durée, nombre d'étapes, badge d'état (nouveau / mis à jour / à revérifier), progression éventuelle, favori.

## Page tutoriel

Breadcrumb → titre → résumé → badges (plateforme, niveau, statut, fraîcheur) → auteur/équipe → dernière vérification → bascule Rappel express/Guidé → progression globale → corps (720–820px) → sommaire sticky à droite (desktop) → étapes numérotées avec ancres → bouton précédent/suivant → checklist finale → panneau de complétion → tutoriels liés.

## Système de blocs pédagogiques

| Bloc                                 | Couleur                 | Usage                                |
| ------------------------------------ | ----------------------- | ------------------------------------ |
| `WhyBlock`                           | bleu (`--info`)         | Contexte, justification              |
| `PrerequisiteBlock`                  | gris                    | Prérequis avant de commencer         |
| `MandatoryBlock`                     | violet (`--purple-600`) | Action impérative                    |
| `RecommendationBlock`                | bleu                    | Recommandation non bloquante         |
| `FieldExperienceBlock`               | gris teinté             | Retour terrain, non garanti officiel |
| `WarningBlock`                       | ambre (`--warning`)     | Vigilance                            |
| `CommonMistakeBlock`                 | rouge (`--danger`)      | Erreur fréquente                     |
| `ValidationBlock` / `ChecklistBlock` | vert (`--success`)      | Contrôle de réussite                 |
| `CodeBlock` / `DataLayerExample`     | fond sombre dédié       | Exemples copiables                   |
| `SourceBlock`                        | gris                    | Nature de la source, lien externe    |
| `CompletionPanel`                    | violet                  | Fin de tutoriel                      |

Règle : ne pas encapsuler chaque paragraphe dans une carte ; réserver les cartes aux unités qui méritent une séparation fonctionnelle (un bloc = une carte, pas un paragraphe = une carte).

## Bloc de code

Coloration syntaxique, langage affiché, bouton copier avec retour visuel (icône + toast/aria-live), retour à la ligne configurable, défilement horizontal accessible au clavier, numéros de ligne optionnels, légende des variables, avertissement explicite quand une valeur doit être remplacée (`{{À_REMPLACER}}`), rendu correct sur mobile (scroll interne, jamais de débordement de page).

## Accessibilité — check-list d'implémentation

- Chaque interaction reproductible au clavier (tab order logique, `Enter`/`Espace` sur les actions).
- Focus visible (`:focus-visible`, jamais `outline: none` sans remplacement).
- Un seul `h1` par page, hiérarchie de titres sans saut.
- Labels explicites sur tous les champs et boutons icône (`aria-label`).
- Contrastes AA vérifiés pour le texte sur fond navy et sur fond violet.
- `prefers-reduced-motion: reduce` désactive les transitions non essentielles.
- Alternatives textuelles pour toute capture/illustration.
- Aucune information transmise uniquement par la couleur (badges = couleur + icône + texte).
