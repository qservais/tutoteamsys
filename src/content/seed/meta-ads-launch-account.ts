import type { Tutorial } from "@/types/content";

export const metaAdsLaunchAccount: Tutorial = {
  metadata: {
    title: "Lancer un compte Meta Ads : checklist impérative",
    slug: "lancer-compte-meta-ads",
    summary:
      "Créer un compte publicitaire Meta dans le Business Manager, configurer le pixel et l'API de conversions, et vérifier la remontée des événements avant diffusion.",
    platformIds: ["plat-meta-ads"],
    categoryIds: ["cat-tracking", "cat-governance"],
    collectionIds: ["col-launch-account"],
    tags: ["meta-ads", "facebook", "pixel", "capi", "lancement"],
    difficulty: "beginner",
    tutorialType: "launch-checklist",
    estimatedMinutes: 30,
    prerequisites: [
      "Accès administrateur au Business Manager Meta du client",
      "Accès au site web pour poser le pixel ou déclencher l'API de conversions côté serveur",
    ],
    learningObjectives: [
      "Créer un compte publicitaire correctement structuré dans le Business Manager",
      "Configurer le pixel Meta et, si possible, l'API de conversions",
      "Vérifier la remontée des événements avant la première campagne",
    ],
    status: "draft",
    language: "fr",
    ownerId: "seed-owner-sea-lead",
    lastVerifiedAt: "2026-05-20",
    reviewDueAt: "2026-08-20",
    reviewIntervalDays: 90,
    platformVersionNote:
      "L'interface Meta Business Manager et Events Manager évolue fréquemment ; vérifier les libellés de menu actuels.",
    sourceLastCheckedAt: "2026-05-20",
    version: 1,
    isDemoContent: true,
  },
  relatedSlugs: ["lancer-compte-google-ads", "installer-consent-mode-v2"],
  sources: [
    {
      id: "src-meta-business-help",
      label: "Centre d'aide Meta Business",
      nature: "official",
      url: "https://www.facebook.com/business/help",
      note: "Lien générique — à remplacer par l'article précis une fois relu.",
    },
  ],
  steps: [
    {
      id: "step-meta-access",
      order: 1,
      title: "Structurer le Business Manager et les accès",
      objective: "Créer le compte publicitaire au bon endroit avec les bons accès nommés.",
      required: true,
      quickSummary: "Compte publicitaire créé dans le Business Manager du client, accès nommés.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-meta-prereq",
          type: "prerequisite",
          items: [
            "Business Manager du client existant (ou à créer avec l'entité légale exacte)",
            "Accès administrateur du côté client pour valider les invitations",
          ],
        },
        {
          id: "b-meta-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Créer le compte publicitaire dans le Business Manager du client, jamais dans un Business Manager personnel ou d'agence, pour garantir que le client reste propriétaire de ses données.",
        },
        {
          id: "b-meta-warning",
          type: "warning",
          content:
            "Vérifier le fuseau horaire et la devise du compte publicitaire avant la première dépense : comme sur Google Ads, ces paramètres ne sont pas modifiables après coup.",
        },
      ],
      expectedResult:
        "Le compte publicitaire existe dans le bon Business Manager avec des accès nommés.",
      validationChecks: [
        {
          id: "v-meta-access",
          label: "Accès nommés confirmés",
          method: "Paramètres du Business Manager > Personnes",
          expectedResult: "Chaque intervenant apparaît individuellement, aucun compte partagé",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-meta-pixel",
      order: 2,
      title: "Installer le pixel et, si possible, l'API de conversions",
      objective: "Mettre en place une mesure fiable, résiliente au blocage des cookies tiers.",
      required: true,
      quickSummary: "Pixel posé via GTM, API de conversions recommandée en complément.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-meta-pixel-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Poser le pixel Meta via Google Tag Manager plutôt qu'en dur dans le code du site, pour garder le contrôle du déclenchement et du consentement au même endroit que les autres tags.",
        },
        {
          id: "b-meta-capi-recommendation",
          type: "recommendation",
          certainty: "recommande",
          content:
            "Mettre en place l'API de conversions (server-side) en complément du pixel dès que possible : elle réduit la perte de données liée au blocage des cookies tiers et aux bloqueurs de publicité.",
        },
        {
          id: "b-meta-code",
          type: "code",
          language: "javascript",
          caption: "Événement standard Meta déclenché depuis le dataLayer (exemple)",
          code: `// Écouteur GTM déclenché sur l'événement dataLayer 'purchase_completed'\nfbq('track', 'Purchase', {\n  value: {{DATALAYER_VALUE}},\n  currency: '{{DATALAYER_CURRENCY}}',\n});`,
          variables: [
            {
              name: "{{DATALAYER_VALUE}}",
              description: "Montant de la commande depuis le dataLayer",
              mustReplace: true,
            },
            {
              name: "{{DATALAYER_CURRENCY}}",
              description: "Devise ISO de la commande",
              mustReplace: true,
            },
          ],
        },
      ],
      expectedResult:
        "Le pixel se déclenche sur les pages attendues, sans doublon avec l'API de conversions.",
      validationChecks: [
        {
          id: "v-meta-pixel-helper",
          label: "Événements détectés par Meta Pixel Helper",
          method: "Extension navigateur Meta Pixel Helper sur les pages clés",
          expectedResult: "Chaque événement attendu apparaît une seule fois, sans erreur",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-meta-verify",
      order: 3,
      title: "Vérifier dans Events Manager",
      objective: "Confirmer la remontée des événements avant la première campagne.",
      required: true,
      quickSummary: "Events Manager > Test Events confirme la réception en temps réel.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-meta-verify-validation",
          type: "validation",
          checks: [
            {
              id: "v-meta-test-events",
              label: "Événements visibles dans Test Events",
              method: "Events Manager > Test Events, avec le navigateur de test",
              expectedResult:
                "Les événements de conversion clés apparaissent avec les bons paramètres",
              required: true,
              evidenceType: "checkbox",
            },
          ],
        },
        {
          id: "b-meta-mistake",
          type: "common-mistake",
          content:
            "Confondre un événement 'reçu deux fois' dans Events Manager (normal lorsque pixel et API de conversions sont tous les deux actifs, Meta les déduplique via un event_id partagé) avec un vrai doublon de mesure. Vérifier la déduplication plutôt que désactiver l'un des deux canaux.",
        },
      ],
      expectedResult: "Les événements clés sont confirmés reçus et correctement dédupliqués.",
      validationChecks: [],
    },
    {
      id: "step-meta-checklist",
      order: 4,
      title: "Checklist finale",
      objective: "Confirmer que le compte est prêt avant la première campagne.",
      required: true,
      quickSummary: "Tous les contrôles précédents validés.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-meta-checklist",
          type: "checklist",
          items: [
            { id: "mcl-1", label: "Compte créé dans le bon Business Manager", required: true },
            { id: "mcl-2", label: "Accès nommés confirmés", required: true },
            { id: "mcl-3", label: "Pixel posé via GTM", required: true },
            { id: "mcl-4", label: "API de conversions en place", required: false },
            { id: "mcl-5", label: "Événements confirmés dans Test Events", required: true },
          ],
        },
      ],
      expectedResult: "La checklist est entièrement cochée avant la première campagne active.",
      validationChecks: [
        {
          id: "v-meta-final",
          label: "Validation croisée par un second membre de l'équipe",
          method: "Relecture de la checklist",
          expectedResult: "Commentaire de validation ajouté au ticket de lancement",
          required: true,
          evidenceType: "text",
        },
      ],
    },
  ],
};
