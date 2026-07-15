# Tutoteamsys — Cahier des charges produit, UX/UI et technique

> **Document de référence destiné à l’équipe produit, aux contributeurs et à Claude Code.**  
> Version initiale : 15 juillet 2026  
> Nom du dépôt GitHub recommandé : `tutoteamsys`

---

## 1. Résumé exécutif

**Tutoteamsys** est une bibliothèque opérationnelle de savoir dédiée au SEA, à l’analytics, au consentement et au tracking.

Le produit doit servir simultanément :

- à un spécialiste avancé qui cherche un rappel fiable en quelques secondes ;
- à un stagiaire ou junior qui doit être accompagné sans connaissance implicite ;
- à un responsable qui veut vérifier qu’une procédure a été exécutée et validée ;
- à une équipe qui souhaite capitaliser ses expériences terrain ;
- à une IA qui aide à rechercher, structurer, maintenir et traduire ce savoir sans publier seule une information non vérifiée.

Tutoteamsys ne doit pas être conçu comme un simple blog. Il doit fonctionner comme un **système de procédures versionnées et vérifiables**.

### Promesse produit

> **Savoir quoi faire, dans quel ordre, pourquoi, comment le vérifier et quand la procédure a été validée pour la dernière fois.**

---

## 2. Contexte et problèmes à résoudre

Les connaissances SEA et tracking sont souvent dispersées entre :

- les documentations officielles des plateformes ;
- des articles et vidéos dont la date de validité est incertaine ;
- des procédures internes non structurées ;
- les habitudes de chaque expert ;
- des messages Slack, e-mails, captures d’écran et notes personnelles ;
- des interfaces qui changent régulièrement ;
- des connaissances mémorisées, mais jamais formalisées.

Cette situation génère plusieurs risques :

1. oublier une liaison ou un réglage obligatoire au lancement d’un compte ;
2. appliquer une procédure devenue obsolète ;
3. configurer un événement sans vérifier sa remontée réelle ;
4. doubler des conversions entre navigateur et serveur ;
5. activer une collecte sans documenter les conditions de consentement ;
6. expliquer une procédure à un junior sans expliciter les prérequis ;
7. dépendre d’une seule personne pour une connaissance critique ;
8. ne pas savoir qui a validé une procédure ni à quelle date ;
9. obtenir une réponse IA convaincante, mais non fondée sur une source approuvée.

Tutoteamsys doit transformer ce savoir dispersé en contenus :

- structurés ;
- recherchables ;
- versionnés ;
- attribués ;
- testables ;
- révisables ;
- citables par l’IA.

---

## 3. Objectifs

### 3.1 Objectifs prioritaires

1. Centraliser les procédures SEA, analytics, consentement et tracking.
2. Retrouver rapidement une procédure par plateforme, objectif, problème, outil ou étape.
3. Proposer deux profondeurs de lecture à partir d’un même contenu :
   - **Rappel express** ;
   - **Mode guidé**.
4. Ajouter à chaque procédure des contrôles de réussite concrets.
5. Distinguer clairement :
   - les obligations ;
   - les recommandations ;
   - les options ;
   - les retours d’expérience ;
   - les informations provenant de sources officielles.
6. Versionner chaque tutoriel et chaque publication.
7. Signaler les contenus qui doivent être revérifiés.
8. Permettre à l’IA de répondre uniquement à partir de contenus approuvés et identifiables.
9. Faciliter les contributions d’experts sans sacrifier le contrôle éditorial.
10. Préparer une évolution multilingue français, néerlandais et anglais.

### 3.2 Indicateurs de réussite

- temps médian pour trouver une procédure pertinente ;
- taux de recherche sans résultat ;
- taux de tutoriels commencés et terminés ;
- taux de validation des checklists ;
- pourcentage de contenus vérifiés dans leur intervalle de révision ;
- nombre de corrections demandées après publication ;
- nombre de contributions internes transformées en tutoriels ;
- taux de réponses IA contenant des références vers les étapes exactes ;
- taux de réponses IA refusées faute de source suffisante ;
- taux de reprise d’une procédure commencée ;
- utilisation respective des modes Rappel express et Guidé.

---

## 4. Publics cibles

### 4.1 Stagiaire ou junior

Il doit pouvoir :

- comprendre le vocabulaire ;
- connaître les prérequis avant de commencer ;
- suivre un ordre exact ;
- savoir ce qu’il doit observer dans l’interface ;
- savoir quoi tester après chaque action importante ;
- reconnaître les erreurs fréquentes ;
- comprendre les impacts d’un mauvais réglage ;
- savoir quand interrompre la procédure et demander une validation.

### 4.2 Expert SEA, analytics ou tracking

Il doit pouvoir :

- retrouver un chemin d’interface très rapidement ;
- lire uniquement la checklist condensée ;
- copier une convention, un objet `dataLayer`, une requête ou un exemple de code ;
- filtrer les procédures par plateforme et niveau ;
- consulter les changements récents ;
- ajouter une note terrain ;
- proposer une correction ou une nouvelle version ;
- comparer la procédure actuelle à la précédente.

### 4.3 Responsable, reviewer ou team lead

Il doit pouvoir :

- assigner ou recommander des tutoriels ;
- voir l’état d’avancement ;
- vérifier les contrôles réalisés ;
- approuver ou refuser une publication ;
- connaître l’auteur, le reviewer et la dernière date de vérification ;
- identifier les tutoriels à réviser ;
- consulter l’historique des modifications.

### 4.4 Administrateur éditorial

Il doit pouvoir :

- créer les catégories et plateformes ;
- gérer les rôles ;
- créer et modifier les tutoriels ;
- insérer des blocs structurés ;
- gérer les sources ;
- demander une relecture ;
- publier une version approuvée ;
- archiver un contenu sans casser les liens existants ;
- superviser les suggestions IA.

---

## 5. Périmètre éditorial initial

### 5.1 Plateformes et domaines

- Google Ads
- Meta Ads
- TikTok Ads
- Microsoft Advertising
- Google Analytics 4
- Google Tag Manager Web
- Google Tag Manager Server
- Consent Mode
- CMP et gestion du consentement
- Server-side tracking
- Merchant Center et flux
- Looker Studio et reporting
- Audit, debugging et contrôle qualité
- Conventions de nommage et gouvernance
- E-commerce et événements transactionnels

### 5.2 Collections initiales

1. **Lancer un compte publicitaire**
2. **Mettre en place la mesure**
3. **Consentement et conformité technique**
4. **Implémenter des événements**
5. **Passer au server-side**
6. **Auditer et déboguer**
7. **Structurer un compte et ses conventions**
8. **Mesurer l’e-commerce**
9. **Reporting et exploitation des données**

### 5.3 Tutoriels fondateurs

Les premiers tutoriels à produire sont :

1. Lancer un compte Google Ads : checklist impérative.
2. Lancer un compte Meta Ads : checklist impérative.
3. Lancer un compte TikTok Ads : checklist impérative.
4. Relier Google Ads, GA4 et Google Tag Manager.
5. Configurer les paramètres de collecte utiles dans GA4.
6. Installer et contrôler le Consent Mode v2.
7. Préparer un `dataLayer` propre et documenté.
8. Installer des événements issus du `dataLayer`.
9. Déboguer un événement dans GTM et GA4.
10. Mettre en place un conteneur server-side.
11. Éviter les doublons entre tracking client et serveur.
12. Auditer une implémentation avant mise en production.
13. Mettre en place une convention de nommage SEA.
14. Contrôler les accès, la facturation et les rôles.
15. Vérifier un flux Merchant Center avant activation.

Le contenu initial peut être ajouté comme **brouillon de démonstration**. Aucun contenu sensible aux changements de plateforme ne doit être marqué « vérifié » sans relecture humaine.

---

## 6. Principes fonctionnels

### 6.1 Un seul contenu, deux modes de lecture

Le mode Rappel express et le mode Guidé ne doivent pas être deux articles dupliqués.

Le tutoriel possède une structure canonique. L’interface choisit ensuite les blocs à montrer.

#### Mode Rappel express

Afficher prioritairement :

- les prérequis ;
- les actions impératives ;
- les étapes numérotées ;
- les valeurs ou réglages à retenir ;
- les contrôles de validation ;
- les erreurs bloquantes ;
- la checklist finale.

#### Mode Guidé

Afficher en plus :

- le contexte ;
- le « pourquoi » ;
- les définitions ;
- les captures et annotations ;
- les exemples détaillés ;
- les variantes ;
- les erreurs fréquentes ;
- les conseils terrain ;
- les procédures de dépannage ;
- les liens vers les sources.

Le changement de mode ne doit pas recharger la page ni perdre la progression.

### 6.2 Chaque étape doit être vérifiable

Une étape importante contient au minimum :

- un objectif ;
- une action ;
- un résultat attendu ;
- une méthode de contrôle.

Une instruction comme « relier GA4 » est insuffisante. La procédure doit expliquer comment confirmer que la liaison existe et que les données attendues sont réellement disponibles.

### 6.3 Distinguer le niveau de certitude

Chaque recommandation peut être marquée comme :

- **Obligatoire**
- **Recommandé**
- **Optionnel**
- **Selon le contexte**
- **Retour d’expérience**
- **À faire valider**

### 6.4 Distinguer la nature des sources

- Documentation officielle
- Documentation légale ou réglementaire
- Procédure interne Tutoteamsys
- Expérience terrain
- Source communautaire
- Hypothèse ou point à confirmer

---

## 7. Architecture de l’information

### 7.1 Navigation principale

La barre latérale persistante reprend l’esprit des références fournies :

- Accueil
- Tous les tutoriels
- Collections
- Google Ads
- Meta Ads
- TikTok Ads
- Analytics & GA4
- Google Tag Manager
- Tracking
- Consentement
- Server-side
- Merchant Center
- Audit & debugging
- Glossaire
- Assistant IA
- Mon espace

Pour les rôles autorisés :

- Administration
- File de relecture
- Contenus à revérifier
- Sources surveillées
- Utilisateurs et rôles

### 7.2 Routes proposées

```text
/
├── /tutoriels
├── /tutoriels/[slug]
├── /plateformes/[slug]
├── /collections/[slug]
├── /recherche
├── /glossaire
├── /assistant
├── /mon-espace
│   ├── /progression
│   ├── /favoris
│   └── /assignations
└── /admin
    ├── /tutoriels
    ├── /tutoriels/nouveau
    ├── /tutoriels/[id]/modifier
    ├── /relectures
    ├── /sources
    ├── /fraicheur
    ├── /taxonomie
    └── /utilisateurs
```

### 7.3 Recherche

La recherche doit fonctionner sur :

- le titre ;
- le résumé ;
- les plateformes ;
- les outils ;
- les objectifs ;
- les étapes ;
- les erreurs fréquentes ;
- les termes du glossaire ;
- le code documenté ;
- les synonymes ;
- les questions en langage naturel.

Filtres :

- plateforme ;
- domaine ;
- niveau ;
- durée ;
- statut de vérification ;
- type de tutoriel ;
- langue ;
- contenu obligatoire ou avancé ;
- date de dernière vérification.

Les filtres doivent être reflétés dans l’URL pour permettre le partage et le retour arrière.

---

## 8. UX/UI de référence

Les cinq visuels transmis définissent la direction esthétique et les principales interactions.

### 8.1 Direction générale

- application de connaissance premium et professionnelle ;
- barre latérale bleu nuit permanente sur desktop ;
- grande zone de contenu claire ;
- violet comme couleur d’action et d’identité ;
- gradients violets réservés aux zones de mise en avant ;
- cartes blanches très lisibles ;
- bordures fines et ombres légères ;
- coins arrondis maîtrisés ;
- pictogrammes simples ;
- densité intermédiaire : riche sans être surchargée ;
- hiérarchie typographique très nette ;
- code affiché sur fond sombre ;
- blocs pédagogiques colorés selon leur fonction.

Le produit doit sembler :

- fiable ;
- expert ;
- pédagogique ;
- moderne ;
- calme ;
- jamais « gadget IA ».

### 8.2 Page d’accueil

Reproduire l’organisation générale observée :

1. sidebar sombre avec le logo Tutoteamsys ;
2. recherche globale très visible ;
3. hero violet présentant la bibliothèque ;
4. cartes de raccourcis ou collections ;
5. grille de tutoriels ;
6. badges plateforme, niveau et statut ;
7. durée et nombre d’étapes ;
8. bloc « reprendre » pour l’utilisateur connecté ;
9. contenus récemment mis à jour ;
10. bouton ou accès discret à l’assistant IA.

Chaque carte de tutoriel doit contenir :

- icône ou logo de plateforme ;
- plateforme ;
- titre ;
- courte description ;
- niveau ;
- durée ;
- nombre d’étapes ;
- état : nouveau, mis à jour, à revérifier ;
- progression éventuelle ;
- favori.

### 8.3 Page tutoriel

La page reprend l’organisation des références :

- breadcrumb ;
- titre principal ;
- résumé ;
- badges ;
- auteur ou équipe responsable ;
- dernière vérification ;
- durée estimée ;
- bascule Rappel express / Mode guidé ;
- progression globale ;
- contenu principal centré ;
- sommaire contextuel sticky à droite sur grand écran ;
- étapes numérotées ;
- contrôles et checklist ;
- bouton précédent / suivant ;
- action « marquer comme terminé » ;
- tutoriels liés.

Largeur de lecture recommandée : environ 720 à 820 px pour le corps principal.

### 8.4 Typologie des blocs pédagogiques

Prévoir les composants suivants :

- `StepHeader`
- `WhyBlock`
- `PrerequisiteBlock`
- `MandatoryBlock`
- `RecommendationBlock`
- `FieldExperienceBlock`
- `WarningBlock`
- `CommonMistakeBlock`
- `ValidationBlock`
- `ChecklistBlock`
- `CodeBlock`
- `DataLayerExample`
- `ScreenshotBlock`
- `AnnotatedImageBlock`
- `TableBlock`
- `GlossaryTerm`
- `DecisionBlock`
- `TroubleshootingBlock`
- `SourceBlock`
- `RelatedTutorials`
- `CompletionPanel`

Codes visuels :

- violet : action ou concept principal ;
- bleu : information ;
- vert : validation ;
- ambre : vigilance ;
- rouge : erreur ou blocage ;
- gris teinté : contexte secondaire.

Ne pas enfermer chaque paragraphe dans une carte. Les cartes sont réservées aux unités qui méritent une séparation fonctionnelle.

### 8.5 Blocs de code

Les exemples de code doivent proposer :

- coloration syntaxique ;
- langage affiché ;
- bouton copier ;
- retour visuel après copie ;
- retour à la ligne configurable ;
- défilement horizontal accessible ;
- numéros de ligne optionnels ;
- légende expliquant les variables ;
- avertissement si une valeur doit être remplacée ;
- rendu correct sur mobile.

### 8.6 Design tokens initiaux

Les valeurs exactes pourront être affinées après implémentation, mais le système doit partir de cette famille :

```css
--navy-950: #10172a;
--navy-900: #151e34;
--surface: #ffffff;
--canvas: #f6f7fb;
--text-strong: #172033;
--text: #344054;
--text-muted: #667085;
--border: #e5e7ef;

--purple-700: #6d28d9;
--purple-600: #7c3aed;
--purple-500: #8b5cf6;
--purple-100: #ede9fe;
--purple-50: #f6f3ff;

--success: #15803d;
--success-bg: #ecfdf3;
--warning: #b45309;
--warning-bg: #fff7e6;
--danger: #b42318;
--danger-bg: #fef3f2;
--info: #2563eb;
--info-bg: #eff6ff;
```

Gradient hero proposé :

```css
background:
  radial-gradient(circle at 82% 20%, rgba(196, 181, 253, 0.55), transparent 34%),
  linear-gradient(120deg, #6d28d9 0%, #7c3aed 48%, #9f67f8 100%);
```

### 8.7 Typographie

- interface et lecture : **Manrope** ou une alternative géométrique lisible ;
- code : **JetBrains Mono** ;
- éviter l’usage systématique d’Inter par défaut ;
- tailles confortables ;
- interlignage généreux pour les tutoriels ;
- titres courts et fortement hiérarchisés.

### 8.8 Logo provisoire

En l’absence d’un logo final :

- créer un symbole SVG original ;
- utiliser un `T` stylisé dans une forme hexagonale ou un carré arrondi ;
- ne pas copier un logo existant ;
- prévoir une version complète et une version icône ;
- conserver le mot « Tutoteamsys » avec cette casse.

### 8.9 Responsive

#### Desktop

- sidebar ouverte de 248 à 280 px ;
- sommaire sticky à droite ;
- grille de 3 cartes selon la largeur ;
- zone de lecture centrée.

#### Tablette

- sidebar réductible ;
- sommaire transformé en panneau repliable ;
- grille de 2 cartes.

#### Mobile

- menu dans un drawer ;
- recherche accessible en haut ;
- une colonne ;
- bascule de mode sticky ou très visible ;
- progression compacte ;
- sommaire sous forme d’accordéon ;
- code scrollable ;
- boutons pleine largeur lorsque nécessaire ;
- aucune information importante uniquement au survol.

Tester au minimum :

- 320 px
- 360 px
- 390 px
- 430 px
- 768 px
- 1024 px
- 1280 px
- 1440 px

### 8.10 Accessibilité

Objectif : WCAG 2.2 AA.

Exigences :

- navigation complète au clavier ;
- focus visible ;
- structure de titres cohérente ;
- labels explicites ;
- contraste suffisant ;
- zones cliquables adaptées ;
- annonces ARIA pour copie, sauvegarde et progression ;
- support de `prefers-reduced-motion` ;
- pas de couleur comme unique porteur d’information ;
- alternatives textuelles pour toutes les captures ;
- composants testés avec axe.

---

## 9. Fonctionnalités

### 9.1 Bibliothèque publique ou authentifiée

- grille et liste de tutoriels ;
- catégories ;
- collections ;
- filtres ;
- recherche ;
- favoris ;
- tutoriels liés ;
- historique récent ;
- contenus mis à jour ;
- badge de fraîcheur.

### 9.2 Lecteur de tutoriel

- mode Rappel express ;
- mode Guidé ;
- progression par étape ;
- checklist interactive ;
- mémorisation de la dernière étape ;
- sommaire ;
- ancres partageables ;
- copie de code ;
- liens vers le glossaire ;
- signalement d’un problème ;
- retour utile / pas utile ;
- export ou impression propre ;
- version et changelog ;
- source officielle associée.

### 9.3 Espace personnel

- progression ;
- tutoriels terminés ;
- favoris ;
- assignations ;
- historique ;
- reprise ;
- préférences de mode ;
- langue.

### 9.4 Contribution

- proposer une correction ;
- proposer un tutoriel ;
- ajouter une note terrain ;
- joindre une capture ;
- créer un brouillon depuis une note ;
- visualiser le diff ;
- demander une relecture.

### 9.5 Administration éditoriale

- éditeur structuré par blocs ;
- prévisualisation desktop et mobile ;
- gestion des métadonnées ;
- gestion des sources ;
- workflow de relecture ;
- commentaire de reviewer ;
- historique ;
- restauration d’une version ;
- publication programmée facultative ;
- dépublication ;
- archivage ;
- redirection d’un slug ;
- détection des liens morts ;
- tableau des contenus à revérifier.

---

## 10. Workflow éditorial

### 10.1 Statuts

```text
draft
→ in_review
→ changes_requested
→ approved
→ published
→ needs_review
→ archived
```

### 10.2 Règles

- un auteur ne peut pas auto-approuver son propre contenu, sauf rôle administrateur explicitement configuré ;
- une version publiée devient immuable ;
- toute modification crée une nouvelle version ;
- l’ancien lien doit rester fonctionnel ;
- la version publiée doit indiquer son reviewer ;
- la publication doit avoir une date de prochaine révision ;
- un contenu arrivé à échéance passe en `needs_review` sans être automatiquement supprimé ;
- un changement IA n’est jamais publié automatiquement.

### 10.3 Fraîcheur

Chaque tutoriel contient :

- `last_verified_at`
- `review_due_at`
- `review_interval_days`
- `verified_by`
- `platform_version_note`
- `source_last_checked_at`

Badges :

- Vérifié récemment
- À revérifier bientôt
- Vérification échue
- Interface potentiellement modifiée
- Archivé

---

## 11. Modèle de contenu d’un tutoriel

### 11.1 Métadonnées

```ts
type TutorialMetadata = {
  title: string;
  slug: string;
  summary: string;
  platformIds: string[];
  categoryIds: string[];
  collectionIds: string[];
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  tutorialType:
    | "launch-checklist"
    | "implementation"
    | "audit"
    | "debugging"
    | "migration"
    | "reference"
    | "incident";
  estimatedMinutes: number;
  prerequisites: string[];
  learningObjectives: string[];
  status: string;
  language: "fr" | "nl" | "en";
  ownerId: string;
  reviewerId?: string;
  lastVerifiedAt?: string;
  reviewDueAt?: string;
  version: number;
};
```

### 11.2 Étape

```ts
type TutorialStep = {
  id: string;
  order: number;
  title: string;
  objective: string;
  required: boolean;
  quickSummary: string;
  estimatedMinutes?: number;
  prerequisites?: string[];
  blocks: TutorialBlock[];
  expectedResult: string;
  validationChecks: ValidationCheck[];
  stopConditions?: string[];
};
```

### 11.3 Blocs

```ts
type TutorialBlock =
  | { type: "rich-text"; content: unknown }
  | { type: "why"; content: unknown }
  | { type: "prerequisite"; items: string[] }
  | { type: "mandatory"; content: unknown }
  | { type: "recommendation"; content: unknown }
  | { type: "field-experience"; content: unknown }
  | { type: "warning"; content: unknown }
  | { type: "common-mistake"; content: unknown }
  | { type: "code"; language: string; code: string; caption?: string }
  | { type: "data-layer"; code: string; variables: VariableDoc[] }
  | { type: "image"; assetId: string; alt: string; caption?: string }
  | { type: "annotated-image"; assetId: string; annotations: Annotation[] }
  | { type: "checklist"; items: ChecklistItem[] }
  | { type: "validation"; checks: ValidationCheck[] }
  | { type: "troubleshooting"; cases: TroubleshootingCase[] }
  | { type: "decision"; branches: DecisionBranch[] }
  | { type: "table"; columns: string[]; rows: unknown[][] }
  | { type: "source"; sourceIds: string[] };
```

### 11.4 Contrôle de validation

```ts
type ValidationCheck = {
  id: string;
  label: string;
  method: string;
  expectedResult: string;
  required: boolean;
  evidenceType?: "checkbox" | "text" | "url" | "image";
};
```

---

## 12. Architecture des données

Base recommandée : PostgreSQL avec authentification, stockage d’assets, recherche plein texte et extension vectorielle.

### 12.1 Tables principales

- `profiles`
- `roles`
- `user_roles`
- `platforms`
- `categories`
- `collections`
- `tags`
- `tutorials`
- `tutorial_versions`
- `tutorial_sources`
- `sources`
- `reviews`
- `review_comments`
- `user_tutorial_progress`
- `user_step_progress`
- `bookmarks`
- `assignments`
- `contributions`
- `glossary_terms`
- `knowledge_chunks`
- `ai_threads`
- `ai_messages`
- `ai_feedback`
- `audit_logs`
- `redirects`

### 12.2 Choix de modélisation

- métadonnées de tutoriel en colonnes relationnelles ;
- contenu complet d’une version en JSONB validé par Zod ;
- version publiée immuable ;
- embeddings calculés uniquement sur les versions publiées ;
- progression séparée du contenu ;
- sources reliées aux tutoriels et éventuellement à une étape précise ;
- journal d’audit pour chaque action éditoriale importante.

### 12.3 Rôles

- `reader`
- `member`
- `contributor`
- `reviewer`
- `editor`
- `admin`

Mettre en place des politiques RLS explicites.

---

## 13. Intelligence artificielle

### 13.1 Principes

L’IA aide, mais ne devient pas la source d’autorité.

Elle doit :

- citer le tutoriel et l’étape utilisés ;
- se limiter aux contenus publiés pour les réponses destinées aux lecteurs ;
- signaler quand l’information disponible est insuffisante ;
- distinguer la documentation officielle de l’expérience terrain ;
- afficher la date de vérification des références ;
- ne jamais inventer une procédure ;
- créer des brouillons, jamais des publications automatiques.

### 13.2 Assistant « Demander à Tutoteamsys »

Fonctions :

- question en langage naturel ;
- recherche hybride plein texte + sémantique ;
- réponse avec références cliquables ;
- liens vers les étapes exactes ;
- suggestions de tutoriels ;
- proposition de passer en mode guidé ;
- historique de conversation ;
- feedback utile / incorrect ;
- refus explicite quand aucune source suffisante n’existe.

Format de réponse recommandé :

1. réponse directe ;
2. étapes recommandées ;
3. points à vérifier ;
4. limites ou conditions ;
5. sources Tutoteamsys utilisées.

### 13.3 Fonctions IA éditoriales

- convertir des notes en brouillon structuré ;
- proposer un résumé Rappel express ;
- suggérer des tags ;
- détecter les prérequis manquants ;
- générer une checklist à faire relire ;
- détecter des incohérences entre étapes ;
- comparer une source officielle à une version publiée ;
- suggérer qu’un tutoriel semble obsolète ;
- proposer un changelog ;
- préparer une traduction en brouillon ;
- générer un quiz de validation ;
- suggérer des termes de glossaire.

### 13.4 Garde-fous

- pas d’ingestion automatique de secrets ou données clients ;
- détection et masquage des tokens, identifiants et clés ;
- contenu externe traité comme non fiable ;
- protection contre les instructions malveillantes présentes dans une source ;
- journalisation du modèle, du prompt système, des références et de la version produite ;
- quotas et rate limiting ;
- possibilité de désactiver l’IA sans casser la bibliothèque ;
- abstraction du fournisseur IA ;
- mode mock local sans clé API.

### 13.5 Mise à jour assistée

Un système de surveillance peut :

1. enregistrer les URL officielles associées ;
2. vérifier périodiquement leur accessibilité et leur empreinte ;
3. produire un résumé de changement ;
4. ouvrir une tâche de relecture ;
5. proposer un diff ;
6. laisser le reviewer décider.

Aucune modification ne doit être publiée automatiquement.

---

## 14. Stack technique recommandée

### 14.1 Application

- Next.js App Router
- React
- TypeScript strict
- Tailwind CSS
- shadcn/ui comme base de composants, personnalisée
- Lucide pour les icônes
- Zod pour les schémas
- TipTap pour l’éditeur structuré
- rendu serveur lorsque pertinent
- composants client limités aux interactions nécessaires

Utiliser les versions stables disponibles lors du bootstrap et verrouiller le fichier de dépendances.

### 14.2 Données et authentification

- Supabase
  - PostgreSQL
  - Auth
  - Storage
  - Row Level Security
  - recherche plein texte
  - `pgvector`

### 14.3 IA

- couche d’abstraction indépendante du fournisseur ;
- support initial possible pour Anthropic et OpenAI ;
- streaming ;
- retrieval hybride ;
- citations obligatoires ;
- modèle mock pour le développement.

### 14.4 Tests

- Vitest
- Testing Library
- Playwright
- axe ou équivalent pour l’accessibilité
- tests SQL/RLS
- tests de schéma de contenu
- tests de non-régression visuelle sur les pages critiques

### 14.5 Qualité

- ESLint
- Prettier
- TypeScript strict
- Husky ou lefthook facultatif
- Conventional Commits
- GitHub Actions
- Dependabot
- vérification des migrations
- audit de dépendances

### 14.6 Déploiement

- Vercel pour l’application ;
- Supabase pour la base et le stockage ;
- environnements local, preview et production ;
- variables documentées dans `.env.example` ;
- aucune clé dans Git ;
- migrations reproductibles.

---

## 15. Architecture du dépôt

```text
tutoteamsys/
├── .claude/
├── .github/
│   ├── workflows/
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── docs/
│   ├── product-spec.md
│   ├── architecture.md
│   ├── content-model.md
│   ├── design-reference.md
│   ├── ai-safety.md
│   └── adr/
├── public/
├── src/
│   ├── app/
│   │   ├── (library)/
│   │   ├── (authenticated)/
│   │   ├── admin/
│   │   └── api/
│   ├── components/
│   │   ├── layout/
│   │   ├── library/
│   │   ├── tutorial/
│   │   ├── editor/
│   │   ├── ai/
│   │   └── ui/
│   ├── features/
│   ├── lib/
│   ├── server/
│   ├── styles/
│   └── types/
├── supabase/
│   ├── migrations/
│   ├── seed.sql
│   └── tests/
├── tests/
│   ├── e2e/
│   ├── fixtures/
│   └── visual/
├── CLAUDE.md
├── AGENTS.md
├── PRODUCT.md
├── DESIGN.md
├── README.md
├── CONTRIBUTING.md
└── .env.example
```

---

## 16. Sécurité et conformité technique

- authentification sécurisée ;
- RLS sur toutes les données non publiques ;
- validation serveur des permissions ;
- sanitisation du contenu riche ;
- CSP adaptée ;
- rate limiting des routes IA ;
- protection CSRF lorsque nécessaire ;
- journal d’audit ;
- gestion explicite des suppressions ;
- sauvegardes ;
- règles de conservation ;
- masquage de secrets dans les logs ;
- validation des fichiers envoyés ;
- limites de taille ;
- aucune exécution de code fourni dans les tutoriels ;
- liens externes sécurisés ;
- revue des plugins et dépendances avant installation.

Tutoteamsys explique des configurations de consentement, mais le produit lui-même doit également posséder une gestion du consentement adaptée aux services réellement utilisés.

---

## 17. Performance et SEO

Même si l’usage initial est interne, prévoir :

- métadonnées propres ;
- sitemap pour les contenus publics ;
- données structurées `HowTo` uniquement lorsque pertinentes et conformes au contenu visible ;
- URLs stables ;
- redirections ;
- chargement d’images optimisé ;
- pas de JavaScript inutile ;
- recherche debouncée ;
- pagination ou chargement progressif ;
- cache des pages publiques ;
- objectifs Lighthouse élevés sans sacrifier la fonctionnalité.

Objectifs de qualité indicatifs :

- aucune erreur TypeScript ;
- aucune erreur critique axe ;
- aucun débordement horizontal aux largeurs testées ;
- interaction principale rapide ;
- navigation clavier complète ;
- build reproductible.

---

## 18. Analytics de Tutoteamsys

Événements internes à prévoir :

- `search_submitted`
- `search_result_clicked`
- `search_no_result`
- `tutorial_opened`
- `tutorial_mode_changed`
- `tutorial_step_completed`
- `tutorial_completed`
- `code_copied`
- `source_opened`
- `tutorial_bookmarked`
- `tutorial_issue_reported`
- `ai_question_submitted`
- `ai_answer_feedback`
- `contribution_submitted`

Ne jamais envoyer le contenu privé d’une question IA vers l’analytics.

---

## 19. Roadmap d’implémentation

### Phase 0 — Fondation

- initialiser Git et GitHub ;
- installer les skills Claude Code ;
- produire `PRODUCT.md`, `DESIGN.md`, `CLAUDE.md` et les ADR ;
- définir les tokens ;
- configurer TypeScript, lint, tests et CI ;
- préparer Supabase et les migrations ;
- créer les données de démonstration.

### Phase 1 — Bibliothèque et lecteur

- shell applicatif ;
- sidebar ;
- home ;
- grille et filtres ;
- recherche locale ou PostgreSQL ;
- page tutoriel ;
- modes Rappel express et Guidé ;
- composants pédagogiques ;
- code copiable ;
- responsive ;
- accessibilité.

### Phase 2 — Authentification et progression

- connexion ;
- profils ;
- favoris ;
- progression ;
- reprise ;
- assignations ;
- permissions de base.

### Phase 3 — Administration éditoriale

- éditeur structuré ;
- versions ;
- sources ;
- workflow de review ;
- publication ;
- changelog ;
- fraîcheur ;
- audit log.

### Phase 4 — Assistant IA

- chunking ;
- embeddings ;
- recherche hybride ;
- réponses avec citations ;
- feedback ;
- rate limiting ;
- mock local ;
- garde-fous.

### Phase 5 — IA éditoriale et surveillance

- création de brouillons ;
- détection de contenu obsolète ;
- comparaison de sources ;
- traduction ;
- quiz ;
- monitoring des URL ;
- tableau de relecture.

---

## 20. Découpage GitHub recommandé

### PR 1 — Foundation

- scaffold ;
- CI ;
- design system ;
- shell ;
- documentation ;
- fixtures.

### PR 2 — Library

- accueil ;
- listes ;
- cartes ;
- catégories ;
- filtres ;
- recherche.

### PR 3 — Tutorial reader

- structure des étapes ;
- modes de lecture ;
- composants pédagogiques ;
- progression locale ;
- responsive ;
- tests e2e.

### PR 4 — Auth and progress

- Supabase Auth ;
- profils ;
- progression persistante ;
- favoris ;
- RLS.

### PR 5 — Editorial workflow

- admin ;
- éditeur ;
- versions ;
- reviews ;
- publication ;
- fraîcheur.

### PR 6 — AI assistant

- indexation ;
- retrieval ;
- citations ;
- UI assistant ;
- sécurité ;
- tests.

Chaque PR doit être petite, testable et accompagnée de captures desktop/mobile dans sa description.

---

## 21. Critères d’acceptation du MVP

### Navigation et recherche

- la navigation principale est utilisable au clavier ;
- une recherche renvoie des résultats cohérents ;
- les filtres sont partageables via l’URL ;
- l’état vide propose une action utile ;
- les cartes correspondent à la direction des références.

### Tutoriel

- le lecteur peut changer de mode sans perdre sa progression ;
- chaque étape possède une ancre ;
- le sommaire suit l’étape active ;
- le code peut être copié ;
- les validations obligatoires sont distinctes ;
- la progression est sauvegardée ;
- la page fonctionne de 320 à 1440 px ;
- l’impression reste lisible.

### Contenu et review

- une nouvelle modification crée une version ;
- une publication identifie auteur et reviewer ;
- un contenu IA reste en brouillon ;
- une version publiée ne peut pas être modifiée en place ;
- un contenu arrivé à échéance est signalé.

### IA

- chaque réponse factuelle contient des références ;
- les références ouvrent l’étape exacte ;
- l’assistant refuse de conclure sans base suffisante ;
- un utilisateur peut signaler une réponse incorrecte ;
- aucune clé ni secret n’est loggé ;
- le produit fonctionne sans fournisseur IA grâce au mode mock.

### Qualité

- lint, typecheck, tests unitaires, tests e2e et build passent ;
- aucune erreur d’accessibilité critique ;
- aucune dépendance secrète à un compte local ;
- `.env.example` est complet ;
- le README permet de lancer le projet localement.

---

## 22. Hors périmètre initial

- marketplace publique de contributeurs anonymes ;
- certification payante ;
- exécution automatique de modifications dans les comptes publicitaires ;
- connexion directe aux comptes clients ;
- stockage de secrets publicitaires ;
- scraping massif non encadré de documentations tierces ;
- publication automatique par IA ;
- application mobile native ;
- système LMS complet avec facturation.

---

## 23. Décisions à conserver

1. Le nom officiel est **Tutoteamsys**.
2. Le dépôt recommandé est `tutoteamsys`.
3. Le produit est d’abord une bibliothèque de procédures, pas un blog.
4. Le mode Rappel express et le mode Guidé utilisent la même source de contenu.
5. Une étape doit toujours être vérifiable.
6. Les réponses IA doivent citer leurs références.
7. L’IA ne publie jamais seule.
8. Les versions publiées sont immuables.
9. La direction UI suit les références : sidebar bleu nuit, contenu clair, identité violette, cartes lisibles, code sombre et blocs pédagogiques.
10. L’architecture doit rester testable, accessible et exploitable sans clé IA.

---

## 24. Définition de « terminé »

Une fonctionnalité n’est pas terminée parce que le code existe. Elle est terminée lorsque :

- le besoin utilisateur est couvert ;
- les états loading, vide, erreur et succès existent ;
- desktop et mobile sont testés ;
- clavier et accessibilité sont contrôlés ;
- les permissions serveur sont testées ;
- le code est typé ;
- les tests pertinents passent ;
- la documentation est mise à jour ;
- aucune valeur sensible n’est committée ;
- une capture ou preuve visuelle est jointe à la PR ;
- la fonctionnalité respecte `PRODUCT.md` et `DESIGN.md`.
