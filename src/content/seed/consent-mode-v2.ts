import type { Tutorial } from "@/types/content";

export const consentModeV2: Tutorial = {
  metadata: {
    title: "Installer et contrôler le Consent Mode v2",
    slug: "installer-consent-mode-v2",
    summary:
      "Mettre en place le Consent Mode v2 avec une CMP, envoyer les états de consentement par défaut et mis à jour, et vérifier que le comportement observé correspond au choix de l'utilisateur.",
    platformIds: ["plat-ga4", "plat-gtm-web", "plat-google-ads"],
    categoryIds: ["cat-consent", "cat-tracking"],
    collectionIds: ["col-consent"],
    tags: ["consent-mode", "rgpd", "cmp", "consentement"],
    difficulty: "intermediate",
    tutorialType: "implementation",
    estimatedMinutes: 35,
    prerequisites: [
      "Une CMP (Consent Management Platform) installée et configurée sur le site",
      "Accès administrateur au conteneur GTM",
    ],
    learningObjectives: [
      "Comprendre les deux temps du Consent Mode v2 : consentement par défaut et mise à jour",
      "Configurer les paramètres de consentement dans GTM",
      "Vérifier que le comportement observé correspond réellement au choix de l'utilisateur",
    ],
    status: "draft",
    language: "fr",
    ownerId: "seed-owner-privacy-lead",
    lastVerifiedAt: "2026-04-28",
    reviewDueAt: "2026-07-28",
    reviewIntervalDays: 90,
    platformVersionNote:
      "Les exigences de Consent Mode évoluent avec la réglementation locale ; faire valider par un juriste avant usage opérationnel.",
    sourceLastCheckedAt: "2026-04-28",
    version: 1,
    isDemoContent: true,
  },
  relatedSlugs: [
    "lancer-compte-google-ads",
    "configurer-collecte-ga4",
    "installer-evenements-datalayer",
  ],
  sources: [
    {
      id: "src-consent-mode-help",
      label: "Documentation Google — Consent Mode",
      nature: "official",
      url: "https://support.google.com/analytics/answer/9976101",
      note: "À vérifier avec la dernière version de la documentation officielle avant publication.",
    },
    {
      id: "src-legal-note",
      label: "Note juridique interne sur le consentement",
      nature: "legal",
      note: "Hypothèse de travail — à faire valider par un juriste spécialisé RGPD/ePrivacy.",
    },
  ],
  steps: [
    {
      id: "step-consent-default",
      order: 1,
      title: "Configurer le consentement par défaut",
      objective:
        "Définir l'état de consentement appliqué avant toute interaction de l'utilisateur avec la bannière.",
      required: true,
      quickSummary:
        "`gtag('consent', 'default', ...)` envoyé avant le chargement des tags de mesure.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-consent-why",
          type: "why",
          content:
            "Sans état de consentement par défaut, les navigateurs et les plateformes considèrent que rien n'est autorisé jusqu'à preuve du contraire, ou pire, que tout est autorisé — les deux cas sont problématiques. Le Consent Mode impose un état explicite avant même l'affichage de la bannière.",
        },
        {
          id: "b-consent-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Envoyer la commande `consent default` avec tous les types de consentement concernés (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`) réglés sur `denied`, avant le chargement de GTM et de tout tag de mesure.",
        },
        {
          id: "b-consent-code",
          type: "data-layer",
          code: `gtag('consent', 'default', {\n  'ad_storage': 'denied',\n  'ad_user_data': 'denied',\n  'ad_personalization': 'denied',\n  'analytics_storage': 'denied',\n  'wait_for_update': 500\n});`,
          variables: [
            {
              name: "wait_for_update",
              description:
                "Délai (ms) laissé à la CMP pour mettre à jour le consentement avant l'envoi des premiers tags",
            },
          ],
        },
        {
          id: "b-consent-mistake",
          type: "common-mistake",
          content:
            "Placer la commande `consent default` après le tag GTM au lieu d'avant : les premiers appels de mesure partent alors sans aucun état de consentement défini.",
        },
      ],
      expectedResult:
        "L'état par défaut 'denied' est envoyé avant le chargement de GTM, pour toute page.",
      validationChecks: [
        {
          id: "v-consent-default-order",
          label: "Ordre de chargement correct",
          method: "Inspecter le code source : la commande consent default précède le script GTM",
          expectedResult: "La commande apparaît avant `<script>` GTM dans le HTML livré",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-consent-update",
      order: 2,
      title: "Relier la CMP à la mise à jour du consentement",
      objective: "Transmettre le choix réel de l'utilisateur dès qu'il interagit avec la bannière.",
      required: true,
      quickSummary:
        "La CMP déclenche `gtag('consent', 'update', ...)` avec les choix réels de l'utilisateur.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-consent-update-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Configurer la CMP pour qu'elle appelle `consent update` avec les valeurs exactes choisies par l'utilisateur, immédiatement après validation de la bannière, et pousser un événement dataLayer dédié pour déclencher les tags concernés dans GTM.",
        },
        {
          id: "b-consent-update-code",
          type: "code",
          language: "javascript",
          caption: "Mise à jour envoyée par la CMP (exemple)",
          code: `gtag('consent', 'update', {\n  'ad_storage': '{{CHOIX_UTILISATEUR_ADS}}',\n  'analytics_storage': '{{CHOIX_UTILISATEUR_ANALYTICS}}'\n});`,
          variables: [
            {
              name: "{{CHOIX_UTILISATEUR_ADS}}",
              description: "'granted' ou 'denied' selon le choix réel",
              mustReplace: true,
            },
            {
              name: "{{CHOIX_UTILISATEUR_ANALYTICS}}",
              description: "'granted' ou 'denied' selon le choix réel",
              mustReplace: true,
            },
          ],
        },
      ],
      expectedResult:
        "Le choix de l'utilisateur dans la bannière se reflète dans l'état de consentement transmis.",
      validationChecks: [
        {
          id: "v-consent-update-check",
          label: "Mise à jour observée après choix utilisateur",
          method: "Google Tag Assistant, onglet Consent, avant/après clic sur la bannière",
          expectedResult:
            "L'état passe de 'denied' à 'granted' uniquement pour les catégories acceptées",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-consent-verify",
      order: 3,
      title: "Vérifier le comportement réel, pas seulement la configuration",
      objective:
        "Confirmer que le comportement observé dans le navigateur correspond au choix affiché.",
      required: true,
      quickSummary:
        "Tester les 3 scénarios : refus total, acceptation partielle, acceptation totale.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-consent-troubleshooting",
          type: "troubleshooting",
          cases: [
            {
              id: "tc-consent-cookie-present",
              symptom:
                "Un cookie tiers publicitaire est posé alors que le consentement affiché est refusé",
              cause:
                "Un tag n'est pas correctement rattaché aux paramètres de consentement dans GTM",
              fix: "Vérifier dans GTM que le tag a bien un déclencheur de consentement additionnel configuré, pas seulement le déclencheur d'événement",
            },
            {
              id: "tc-consent-no-modeled-data",
              symptom: "Aucune donnée modélisée n'apparaît dans GA4 malgré un taux de refus élevé",
              cause:
                "Le Consent Mode de base est en place mais le mode avancé/la modélisation n'est pas activée",
              fix: "Vérifier l'activation de la modélisation du comportement dans les paramètres de la propriété GA4",
            },
          ],
        },
        {
          id: "b-consent-validation",
          type: "validation",
          checks: [
            {
              id: "v-consent-refuse-all",
              label: "Scénario 'tout refuser' vérifié",
              method: "Naviguer en navigation privée, refuser tout, inspecter les cookies posés",
              expectedResult: "Aucun cookie de mesure ou publicitaire non essentiel n'est posé",
              required: true,
              evidenceType: "checkbox",
            },
            {
              id: "v-consent-accept-all",
              label: "Scénario 'tout accepter' vérifié",
              method: "Naviguer en navigation privée, accepter tout, inspecter les cookies posés",
              expectedResult: "Les cookies de mesure et publicitaires attendus sont posés",
              required: true,
              evidenceType: "checkbox",
            },
          ],
        },
      ],
      expectedResult:
        "Le comportement observé dans les 3 scénarios correspond exactement au choix affiché.",
      validationChecks: [],
    },
  ],
};
