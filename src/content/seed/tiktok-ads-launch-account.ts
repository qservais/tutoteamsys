import type { Tutorial } from "@/types/content";

export const tiktokAdsLaunchAccount: Tutorial = {
  metadata: {
    title: "Lancer un compte TikTok Ads : checklist impérative",
    slug: "lancer-compte-tiktok-ads",
    summary:
      "Créer un compte TikTok for Business, installer le pixel TikTok et vérifier la remontée des événements avant la première campagne.",
    platformIds: ["plat-tiktok-ads"],
    categoryIds: ["cat-tracking", "cat-governance"],
    collectionIds: ["col-launch-account"],
    tags: ["tiktok-ads", "pixel", "lancement"],
    difficulty: "beginner",
    tutorialType: "launch-checklist",
    estimatedMinutes: 25,
    prerequisites: [
      "Accès administrateur au TikTok Ads Manager du client",
      "Accès au site web pour poser le pixel via GTM",
    ],
    learningObjectives: [
      "Créer un compte TikTok Ads correctement structuré",
      "Installer le pixel TikTok via Google Tag Manager",
      "Vérifier la remontée des événements avant diffusion",
    ],
    status: "draft",
    language: "fr",
    ownerId: "seed-owner-sea-lead",
    lastVerifiedAt: "2026-05-10",
    reviewDueAt: "2026-08-10",
    reviewIntervalDays: 90,
    platformVersionNote:
      "TikTok Ads Manager change régulièrement de nomenclature ; vérifier les libellés actuels.",
    sourceLastCheckedAt: "2026-05-10",
    version: 1,
    isDemoContent: true,
  },
  relatedSlugs: ["lancer-compte-meta-ads", "installer-consent-mode-v2"],
  sources: [
    {
      id: "src-tiktok-help",
      label: "TikTok for Business Help Center",
      nature: "official",
      url: "https://ads.tiktok.com/help",
      note: "Lien générique — à remplacer par l'article précis une fois relu.",
    },
  ],
  steps: [
    {
      id: "step-tiktok-access",
      order: 1,
      title: "Créer le compte et les accès",
      objective: "Ouvrir le compte publicitaire avec la structure et les accès corrects.",
      required: true,
      quickSummary: "Compte TikTok Ads créé sous l'entité légale du client, accès nommés.",
      estimatedMinutes: 8,
      blocks: [
        {
          id: "b-tiktok-prereq",
          type: "prerequisite",
          items: [
            "Entité légale exacte du client (nom, pays de facturation)",
            "Accès administrateur côté client pour valider les invitations",
          ],
        },
        {
          id: "b-tiktok-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Créer le compte au nom de l'entité légale du client, avec le fuseau horaire et la devise confirmés par écrit avant validation — non modifiables après création.",
        },
      ],
      expectedResult: "Le compte existe avec les bons accès nommés et paramètres confirmés.",
      validationChecks: [
        {
          id: "v-tiktok-access",
          label: "Accès nommés confirmés",
          method: "TikTok Ads Manager > Paramètres > Membres de l'entreprise",
          expectedResult: "Chaque intervenant apparaît individuellement",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-tiktok-pixel",
      order: 2,
      title: "Installer le pixel TikTok",
      objective: "Poser le pixel de façon centralisée et vérifiable.",
      required: true,
      quickSummary:
        "Pixel posé via GTM, événements standards mappés sur les événements du dataLayer.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-tiktok-pixel-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Poser le pixel TikTok via Google Tag Manager, déclenché à partir des mêmes événements dataLayer que les autres plateformes publicitaires, pour garder une seule source de vérité événementielle.",
        },
        {
          id: "b-tiktok-code",
          type: "code",
          language: "javascript",
          caption: "Événement standard TikTok déclenché depuis le dataLayer (exemple)",
          code: `ttq.track('CompletePayment', {\n  value: {{DATALAYER_VALUE}},\n  currency: '{{DATALAYER_CURRENCY}}',\n});`,
          variables: [
            {
              name: "{{DATALAYER_VALUE}}",
              description: "Montant de la commande",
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
      expectedResult: "Le pixel se déclenche sur les pages attendues sans doublon.",
      validationChecks: [
        {
          id: "v-tiktok-helper",
          label: "Événements détectés par TikTok Pixel Helper",
          method: "Extension navigateur TikTok Pixel Helper",
          expectedResult: "Chaque événement attendu apparaît une seule fois",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-tiktok-checklist",
      order: 3,
      title: "Vérifier et checklist finale",
      objective: "Confirmer la remontée réelle des événements avant la première campagne.",
      required: true,
      quickSummary: "Événements confirmés dans Events Manager TikTok, checklist cochée.",
      estimatedMinutes: 7,
      blocks: [
        {
          id: "b-tiktok-validation",
          type: "validation",
          checks: [
            {
              id: "v-tiktok-events-manager",
              label: "Événements visibles dans Events Manager TikTok",
              method: "TikTok Ads Manager > Ressources > Events > Test Events",
              expectedResult: "Les événements clés apparaissent avec les bons paramètres",
              required: true,
              evidenceType: "checkbox",
            },
          ],
        },
        {
          id: "b-tiktok-checklist",
          type: "checklist",
          items: [
            { id: "tcl-1", label: "Compte créé sous la bonne entité légale", required: true },
            { id: "tcl-2", label: "Accès nommés confirmés", required: true },
            { id: "tcl-3", label: "Pixel posé via GTM", required: true },
            { id: "tcl-4", label: "Événements confirmés dans Test Events", required: true },
          ],
        },
      ],
      expectedResult: "La checklist est entièrement cochée avant la première campagne active.",
      validationChecks: [
        {
          id: "v-tiktok-final",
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
