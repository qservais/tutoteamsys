import type { Tutorial } from "@/types/content";

export const ga4CollectionSettings: Tutorial = {
  metadata: {
    title: "Configurer les paramètres de collecte utiles dans GA4",
    slug: "configurer-collecte-ga4",
    summary:
      "Régler la rétention des données, les signaux Google, la définition des sessions et les paramètres de collecte souvent oubliés dans une propriété GA4.",
    platformIds: ["plat-ga4"],
    categoryIds: ["cat-tracking", "cat-governance"],
    collectionIds: ["col-measurement-setup"],
    tags: ["ga4", "collecte", "configuration"],
    difficulty: "intermediate",
    tutorialType: "implementation",
    estimatedMinutes: 25,
    prerequisites: ["Accès administrateur à la propriété GA4"],
    learningObjectives: [
      "Régler la rétention des données et les signaux Google en connaissance de cause",
      "Configurer une définition de session cohérente avec le métier du client",
      "Éviter les pièges de collecte les plus fréquents en début de projet",
    ],
    status: "draft",
    language: "fr",
    ownerId: "seed-owner-analytics-lead",
    lastVerifiedAt: "2026-05-15",
    reviewDueAt: "2026-08-15",
    reviewIntervalDays: 90,
    sourceLastCheckedAt: "2026-05-15",
    version: 1,
    isDemoContent: true,
  },
  relatedSlugs: [
    "lancer-compte-google-ads",
    "installer-consent-mode-v2",
    "installer-evenements-datalayer",
  ],
  sources: [
    {
      id: "src-ga4-help",
      label: "Centre d'aide Google Analytics",
      nature: "official",
      url: "https://support.google.com/analytics",
      note: "Lien générique — à remplacer par l'article précis une fois relu.",
    },
  ],
  steps: [
    {
      id: "step-ga4-retention",
      order: 1,
      title: "Régler la rétention des données",
      objective: "Choisir une durée de rétention adaptée aux besoins d'analyse rétrospective.",
      required: true,
      quickSummary: "Rétention à 14 mois (maximum) plutôt que la valeur par défaut de 2 mois.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-ga4-why",
          type: "why",
          content:
            "GA4 conserve par défaut les données d'événements utilisateur pendant seulement 2 mois pour les rapports d'exploration personnalisés. Au-delà, elles restent disponibles dans les rapports standards mais pas en exploration libre.",
        },
        {
          id: "b-ga4-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Régler la rétention sur 14 mois (valeur maximale disponible) dans Admin > Paramètres de données > Conservation des données, dès la création de la propriété.",
        },
      ],
      expectedResult: "La rétention est réglée sur 14 mois pour les rapports d'exploration.",
      validationChecks: [
        {
          id: "v-ga4-retention",
          label: "Rétention confirmée à 14 mois",
          method: "Admin > Paramètres de données > Conservation des données",
          expectedResult: "Valeur affichée : 14 mois",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-ga4-signals",
      order: 2,
      title: "Configurer les signaux Google",
      objective:
        "Activer les rapports démographiques et publicitaires en cohérence avec le consentement.",
      required: true,
      quickSummary: "Signaux Google activés uniquement si le Consent Mode est en place.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-ga4-signals-recommendation",
          type: "recommendation",
          certainty: "recommande",
          content:
            "Activer les signaux Google (Admin > Collecte de données > Signaux Google) pour obtenir les rapports démographiques et le remarketing intégré, uniquement une fois le Consent Mode v2 vérifié fonctionnel.",
        },
        {
          id: "b-ga4-signals-warning",
          type: "warning",
          content:
            "Activer les signaux Google avant d'avoir vérifié le Consent Mode peut collecter des données publicitaires sans base de consentement valide selon la juridiction du client.",
        },
      ],
      expectedResult:
        "Les signaux Google sont activés uniquement après vérification du Consent Mode.",
      validationChecks: [
        {
          id: "v-ga4-signals-order",
          label: "Ordre de configuration respecté",
          method: "Vérifier la date d'activation du Consent Mode avant celle des signaux Google",
          expectedResult: "Consent Mode vérifié fonctionnel avant activation des signaux",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-ga4-sessions",
      order: 3,
      title: "Ajuster la définition de session si nécessaire",
      objective: "Adapter le timeout de session au comportement réel des utilisateurs du site.",
      required: false,
      quickSummary:
        "Timeout de session par défaut (30 min) rarement à modifier, sauf cas métier particulier.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-ga4-session-recommendation",
          type: "recommendation",
          certainty: "selon-contexte",
          content:
            "Le timeout de session par défaut de 30 minutes convient à la majorité des sites. L'ajuster (Admin > Paramètres de données > Ajustement de session) seulement si le parcours métier justifie explicitement une durée différente (ex. configurateur long, contenu vidéo long format).",
        },
        {
          id: "b-ga4-field-experience",
          type: "field-experience",
          certainty: "retour-experience",
          content:
            "Sur un site e-commerce classique, modifier le timeout par défaut sans raison métier documentée a surtout compliqué la comparaison avec les benchmarks sectoriels, sans bénéfice mesurable.",
        },
      ],
      expectedResult:
        "La décision de garder ou modifier le timeout par défaut est documentée avec sa justification.",
      validationChecks: [],
    },
    {
      id: "step-ga4-checklist",
      order: 4,
      title: "Checklist de configuration",
      objective: "Confirmer que les paramètres de collecte essentiels sont réglés.",
      required: true,
      quickSummary: "Rétention, signaux Google et flux de données vérifiés.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-ga4-checklist",
          type: "checklist",
          items: [
            { id: "gcl-1", label: "Rétention réglée sur 14 mois", required: true },
            {
              id: "gcl-2",
              label: "Signaux Google activés après vérification du consentement",
              required: false,
            },
            {
              id: "gcl-3",
              label: "Flux de données correctement nommé et associé au bon domaine",
              required: true,
            },
          ],
        },
      ],
      expectedResult:
        "La checklist est cochée avant de considérer la propriété GA4 prête pour la production.",
      validationChecks: [
        {
          id: "v-ga4-final",
          label: "Validation croisée",
          method: "Relecture par un second membre de l'équipe analytics",
          expectedResult: "Commentaire de validation ajouté au ticket",
          required: true,
          evidenceType: "text",
        },
      ],
    },
  ],
};
