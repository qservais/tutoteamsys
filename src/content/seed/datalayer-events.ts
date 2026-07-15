import type { Tutorial } from "@/types/content";

export const datalayerEvents: Tutorial = {
  metadata: {
    title: "Préparer un dataLayer propre et installer des événements",
    slug: "installer-evenements-datalayer",
    summary:
      "Structurer un dataLayer documenté et fiable, puis installer des tags GTM qui consomment ces événements sans dépendre du DOM.",
    platformIds: ["plat-gtm-web", "plat-ga4"],
    categoryIds: ["cat-tracking", "cat-ecommerce"],
    collectionIds: ["col-events"],
    tags: ["datalayer", "gtm", "evenements", "ecommerce"],
    difficulty: "intermediate",
    tutorialType: "implementation",
    estimatedMinutes: 30,
    prerequisites: [
      "Accès au code front-end du site (ou à l'équipe qui le maintient)",
      "Accès administrateur au conteneur GTM",
    ],
    learningObjectives: [
      "Concevoir une convention de nommage dataLayer stable et documentée",
      "Pousser les événements au bon moment du cycle de vie de la page",
      "Configurer des déclencheurs GTM basés sur le dataLayer plutôt que sur le DOM",
    ],
    status: "draft",
    language: "fr",
    ownerId: "seed-owner-analytics-lead",
    lastVerifiedAt: "2026-05-01",
    reviewDueAt: "2026-08-01",
    reviewIntervalDays: 90,
    sourceLastCheckedAt: "2026-05-01",
    version: 1,
    isDemoContent: true,
  },
  relatedSlugs: [
    "configurer-collecte-ga4",
    "installer-consent-mode-v2",
    "mettre-en-place-conteneur-server-side",
  ],
  sources: [
    {
      id: "src-gtm-datalayer-help",
      label: "Documentation Google Tag Manager — dataLayer",
      nature: "official",
      url: "https://developers.google.com/tag-platform/tag-manager/datalayer",
      note: "À vérifier avec la dernière version de la documentation avant publication.",
    },
  ],
  steps: [
    {
      id: "step-dl-convention",
      order: 1,
      title: "Définir la convention de nommage",
      objective: "Éviter les événements ad hoc incohérents entre les pages et les développeurs.",
      required: true,
      quickSummary:
        "Événements en snake_case, préfixés par domaine fonctionnel, documentés dans un tableau partagé.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-dl-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Documenter chaque événement dataLayer avant implémentation dans un tableau partagé (nom, déclencheur métier, paramètres attendus, exemple de payload), et le faire valider par l'équipe technique avant de coder.",
        },
        {
          id: "b-dl-table",
          type: "table",
          columns: ["Événement", "Déclenché quand", "Paramètres clés"],
          rows: [
            ["view_item", "Affichage d'une fiche produit", "item_id, item_name, price, currency"],
            ["add_to_cart", "Ajout au panier confirmé", "item_id, quantity, value, currency"],
            [
              "purchase_completed",
              "Page de confirmation de commande affichée",
              "transaction_id, value, currency, items[]",
            ],
          ],
        },
        {
          id: "b-dl-mistake",
          type: "common-mistake",
          content:
            "Laisser chaque développeur nommer les événements à sa convenance ('achatValide', 'purchase-ok', 'commande_ok' pour le même événement selon la page) : cela casse silencieusement le tracking à chaque nouvelle page.",
        },
      ],
      expectedResult:
        "Un tableau de convention est validé par l'équipe technique avant tout développement.",
      validationChecks: [
        {
          id: "v-dl-convention-approved",
          label: "Convention validée par l'équipe technique",
          method: "Relecture croisée du tableau d'événements",
          expectedResult: "Commentaire d'approbation ajouté au document partagé",
          required: true,
          evidenceType: "text",
        },
      ],
    },
    {
      id: "step-dl-push",
      order: 2,
      title: "Pousser les événements au bon moment",
      objective: "Garantir que le dataLayer est rempli avant que GTM ne tente de le lire.",
      required: true,
      quickSummary:
        "`dataLayer.push()` juste avant l'événement métier réel, jamais en avance ni en doublon.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-dl-push-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Pousser l'événement dataLayer au moment exact où l'action métier est confirmée côté serveur ou côté état applicatif (ex. réponse API 200 sur l'ajout au panier), jamais au simple clic sur un bouton.",
        },
        {
          id: "b-dl-push-code",
          type: "data-layer",
          code: `window.dataLayer = window.dataLayer || [];\ndataLayer.push({\n  event: 'add_to_cart',\n  item_id: '{{ID_PRODUIT}}',\n  item_name: '{{NOM_PRODUIT}}',\n  price: {{PRIX_UNITAIRE}},\n  quantity: {{QUANTITE}},\n  currency: '{{DEVISE}}'\n});`,
          variables: [
            {
              name: "{{ID_PRODUIT}}",
              description: "Identifiant produit interne",
              mustReplace: true,
            },
            { name: "{{NOM_PRODUIT}}", description: "Nom affiché du produit", mustReplace: true },
            {
              name: "{{PRIX_UNITAIRE}}",
              description: "Prix unitaire numérique, sans symbole de devise",
              mustReplace: true,
            },
            { name: "{{QUANTITE}}", description: "Quantité ajoutée au panier", mustReplace: true },
            { name: "{{DEVISE}}", description: "Code devise ISO 4217", mustReplace: true },
          ],
        },
        {
          id: "b-dl-warning",
          type: "warning",
          content:
            "Ne jamais réinitialiser `dataLayer = []` après le chargement initial : cela efface les événements déjà traités par GTM et peut casser des variables de contexte encore utiles.",
        },
      ],
      expectedResult:
        "L'événement apparaît dans le dataLayer une seule fois, au bon moment, avec tous les paramètres attendus.",
      validationChecks: [
        {
          id: "v-dl-preview",
          label: "Événement visible dans l'aperçu GTM",
          method: "Mode Aperçu de GTM, onglet Data Layer",
          expectedResult:
            "L'événement apparaît une seule fois par action métier réelle, avec les bons paramètres",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-dl-triggers",
      order: 3,
      title: "Configurer les déclencheurs GTM",
      objective:
        "Consommer les événements dataLayer plutôt que de dépendre du DOM ou des clics génériques.",
      required: true,
      quickSummary:
        "Déclencheur 'Événement personnalisé' GTM basé sur le nom exact de l'événement dataLayer.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-dl-trigger-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Créer un déclencheur GTM de type 'Événement personnalisé' correspondant exactement au nom d'événement documenté, et l'utiliser plutôt qu'un déclencheur générique de clic sur bouton, plus fragile aux changements de mise en page.",
        },
        {
          id: "b-dl-checklist",
          type: "checklist",
          items: [
            { id: "dcl-1", label: "Convention d'événements documentée et validée", required: true },
            {
              id: "dcl-2",
              label: "Événements poussés au bon moment, sans doublon",
              required: true,
            },
            {
              id: "dcl-3",
              label: "Déclencheurs GTM basés sur les événements dataLayer",
              required: true,
            },
            { id: "dcl-4", label: "Aperçu GTM vérifié sur le parcours complet", required: true },
          ],
        },
      ],
      expectedResult:
        "Chaque tag consommant un événement métier se déclenche uniquement via le dataLayer documenté.",
      validationChecks: [
        {
          id: "v-dl-no-dom-trigger",
          label:
            "Aucun déclencheur basé sur un sélecteur CSS fragile pour les événements métier clés",
          method: "Revue des déclencheurs dans GTM pour les tags de conversion",
          expectedResult: "Tous les déclencheurs de conversion sont de type événement personnalisé",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
  ],
};
