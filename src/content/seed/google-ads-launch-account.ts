import type { Tutorial } from "@/types/content";

export const googleAdsLaunchAccount: Tutorial = {
  metadata: {
    title: "Lancer un compte Google Ads : checklist complète",
    slug: "lancer-compte-google-ads",
    summary:
      "Ouvrir un compte Google Ads prêt à diffuser : accès, paramètres irréversibles, facturation, liaison GA4/GTM, conversions et vérification réelle avant la première campagne.",
    platformIds: ["plat-google-ads", "plat-ga4", "plat-gtm-web"],
    categoryIds: ["cat-tracking", "cat-governance"],
    collectionIds: ["col-launch-account", "col-measurement-setup"],
    tags: ["google-ads", "compte", "facturation", "conversions", "ga4", "lancement"],
    difficulty: "beginner",
    tutorialType: "launch-checklist",
    estimatedMinutes: 45,
    prerequisites: [
      "Accès administrateur au futur compte Google Ads (ou au Google Ads Manager de l'agence)",
      "Accès administrateur à la propriété Google Analytics 4 concernée",
      "Accès Google Tag Manager (au moins niveau 'Publier') si un conteneur GTM existe déjà",
      "Coordonnées de facturation valides du client (pays, mode de paiement)",
    ],
    learningObjectives: [
      "Créer un compte Google Ads sans erreur sur des paramètres irréversibles",
      "Relier correctement Google Ads, GA4 et Google Tag Manager",
      "Configurer un suivi de conversion fiable et vérifiable",
      "Vérifier que les données remontent réellement avant la mise en ligne",
    ],
    status: "draft",
    language: "fr",
    ownerId: "seed-owner-sea-lead",
    reviewerId: undefined,
    lastVerifiedAt: "2026-06-02",
    reviewDueAt: "2026-09-02",
    reviewIntervalDays: 90,
    verifiedBy: undefined,
    platformVersionNote:
      "Interface Google Ads en évolution continue : les libellés de menu peuvent différer légèrement de ceux décrits ici.",
    sourceLastCheckedAt: "2026-06-02",
    version: 1,
    isDemoContent: true,
  },
  relatedSlugs: [
    "lancer-compte-meta-ads",
    "configurer-collecte-ga4",
    "installer-consent-mode-v2",
    "installer-evenements-datalayer",
  ],
  sources: [
    {
      id: "src-google-ads-help",
      label: "Centre d'aide Google Ads — Créer un compte",
      nature: "official",
      url: "https://support.google.com/google-ads",
      lastCheckedAt: "2026-06-02",
      note: "À remplacer par le lien exact de l'article une fois la procédure relue par un expert Google Ads.",
    },
    {
      id: "src-internal-onboarding",
      label: "Procédure interne d'onboarding client Tutoteamsys",
      nature: "internal-procedure",
      note: "Brouillon de démonstration — à valider par l'équipe SEA avant usage opérationnel.",
    },
  ],
  steps: [
    {
      id: "step-access",
      order: 1,
      title: "Vérifier les accès et prérequis",
      objective:
        "S'assurer que toutes les personnes et tous les outils nécessaires sont accessibles avant de créer quoi que ce soit.",
      required: true,
      quickSummary:
        "Accès Google Ads Manager, GA4 admin, GTM publish, coordonnées de facturation prêtes.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-access-prereq",
          type: "prerequisite",
          items: [
            "Un compte Google (idéalement une adresse professionnelle, pas personnelle) pour l'administrateur du compte",
            "Accès administrateur à la propriété GA4 cible",
            "Accès 'Publier' minimum au conteneur GTM si un conteneur existe déjà",
            "Nom légal de l'entreprise et coordonnées de facturation exactes",
          ],
        },
        {
          id: "b-access-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Créer le compte Google Ads sous un Google Ads Manager (MCC) plutôt qu'un compte autonome, dès que plusieurs personnes ou plusieurs comptes clients sont concernés. Cela centralise les accès et évite le partage direct d'identifiants.",
        },
        {
          id: "b-access-warning",
          type: "warning",
          content:
            "Ne jamais partager un identifiant Google Ads personnel avec un client ou un prestataire. Utiliser systématiquement l'invitation d'accès par e-mail depuis les paramètres du compte.",
        },
      ],
      expectedResult:
        "Chaque personne impliquée dispose de son propre accès nommé, au niveau de droit approprié (administrateur, standard ou lecture seule).",
      validationChecks: [
        {
          id: "v-access-list",
          label: "La liste des accès requis a été confirmée avec le client",
          method: "Vérifier dans Google Ads > Outils > Accès et sécurité une fois le compte créé",
          expectedResult: "Chaque personne apparaît avec son propre e-mail, aucun compte partagé",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-create-account",
      order: 2,
      title: "Créer le compte et régler les paramètres irréversibles",
      objective:
        "Définir correctement, dès la création, les paramètres qui ne pourront plus être modifiés ensuite.",
      required: true,
      quickSummary:
        "Fuseau horaire et devise de facturation sont définitifs : les confirmer avec le client avant validation.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-create-why",
          type: "why",
          content:
            "Le fuseau horaire et la devise de facturation d'un compte Google Ads sont figés à vie une fois le compte créé. Une erreur ici impose de recréer un compte entier — avec perte de l'historique de diffusion et des données de conversion.",
        },
        {
          id: "b-create-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Renseigner le fuseau horaire du siège social du client (pas celui de l'agence) et la devise de facturation officielle de l'entité qui paie les factures Google Ads.",
        },
        {
          id: "b-create-warning",
          type: "warning",
          content:
            "Faire confirmer explicitement par écrit (e-mail ou ticket) le fuseau horaire et la devise avant de cliquer sur 'Envoyer'. Ce sont les deux seuls paramètres non modifiables du compte.",
        },
        {
          id: "b-create-mistake",
          type: "common-mistake",
          content:
            "Créer le compte avec le fuseau horaire de l'agence plutôt que celui du client, ce qui décale ensuite tous les rapports et rend la comparaison avec GA4 (qui suit le fuseau de la propriété) plus complexe.",
        },
      ],
      expectedResult:
        "Le compte existe avec le fuseau horaire et la devise validés par écrit par le client, et le nom du compte suit la convention de nommage interne.",
      validationChecks: [
        {
          id: "v-create-timezone",
          label: "Fuseau horaire et devise confirmés par écrit",
          method: "Relire l'e-mail ou le ticket de confirmation du client",
          expectedResult: "Les valeurs saisies correspondent exactement à la confirmation écrite",
          required: true,
          evidenceType: "text",
        },
      ],
    },
    {
      id: "step-billing",
      order: 3,
      title: "Configurer la facturation",
      objective: "Mettre en place un mode de paiement valide et des garde-fous budgétaires.",
      required: true,
      quickSummary: "Mode de paiement validé, seuil de facturation et alerte budget en place.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-billing-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Renseigner un mode de paiement valide (carte ou prélèvement automatique selon l'éligibilité du pays) dans Outils > Facturation, avant toute mise en ligne de campagne.",
        },
        {
          id: "b-billing-recommendation",
          type: "recommendation",
          certainty: "recommande",
          content:
            "Activer une alerte de dépense inhabituelle et documenter le budget mensuel convenu avec le client dans les notes internes du compte.",
        },
      ],
      expectedResult: "Le statut de facturation du compte passe à 'Actif', sans action requise.",
      validationChecks: [
        {
          id: "v-billing-status",
          label: "Statut de facturation actif",
          method: "Outils et paramètres > Facturation > Résumé",
          expectedResult: "Le statut affiché est 'Actif', aucune action en attente",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-linking",
      order: 4,
      title: "Relier Google Ads à GA4 et Google Tag Manager",
      objective:
        "Établir une liaison bidirectionnelle fiable entre Google Ads, GA4 et le conteneur GTM utilisé pour le tracking.",
      required: true,
      quickSummary:
        "Liaison créée côté GA4 (Admin > Liens produits > Google Ads), importation des audiences et conversions activée.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-link-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Dans GA4, aller dans Admin > Liens produits > Liens Google Ads, créer la liaison avec l'ID client Google Ads, puis activer l'importation des données de conversion et le partage d'audiences.",
        },
        {
          id: "b-link-mistake",
          type: "common-mistake",
          content:
            "Créer la liaison depuis un compte Google Ads secondaire ou un mauvais flux de données GA4, ce qui produit une liaison techniquement active mais sans donnée exploitable.",
        },
        {
          id: "b-link-code",
          type: "code",
          language: "html",
          caption: "Extrait de conteneur GTM — balise Google Ads (Configuration) à vérifier",
          code: `<!-- Balise GTM : Google tag (Configuration) -->\n<!-- ID à remplacer par l'ID de conversion réel du compte -->\ngtag('config', 'AW-{{ID_CONVERSION_GOOGLE_ADS}}');`,
          variables: [
            {
              name: "{{ID_CONVERSION_GOOGLE_ADS}}",
              description: "Identifiant de conversion Google Ads (format AW-XXXXXXXXX)",
              mustReplace: true,
            },
          ],
        },
      ],
      expectedResult:
        "La liaison apparaît 'Active' côté GA4 et côté Google Ads (Outils > Comptes liés), avec importation des conversions activée.",
      validationChecks: [
        {
          id: "v-link-active",
          label: "Liaison active des deux côtés",
          method: "Vérifier GA4 Admin > Liens produits ET Google Ads > Outils > Comptes liés",
          expectedResult: "Statut 'Actif' affiché dans les deux interfaces",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-conversions",
      order: 5,
      title: "Configurer le suivi des conversions",
      objective:
        "Définir les actions de conversion pertinentes et s'assurer qu'elles ne comptent chaque conversion qu'une seule fois.",
      required: true,
      quickSummary:
        "Importer les conversions clés depuis GA4 plutôt que dupliquer un tracking natif Google Ads.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-conv-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Importer les événements de conversion pertinents depuis GA4 (Outils > Conversions > Importer > Google Analytics 4) plutôt que de créer un second suivi natif Google Ads sur le même événement.",
        },
        {
          id: "b-conv-decision",
          type: "decision",
          branches: [
            {
              id: "d-conv-existing-ga4",
              condition: "GA4 est déjà correctement configuré avec des événements de conversion",
              outcome: "Importer ces événements dans Google Ads (recommandé, évite les doublons)",
            },
            {
              id: "d-conv-no-ga4",
              condition: "GA4 n'est pas encore fiable ou pas encore en place",
              outcome:
                "Mettre en place le tracking GA4 (voir tutoriel 'Configurer la collecte GA4') avant de configurer les conversions Google Ads",
            },
          ],
        },
        {
          id: "b-conv-mistake",
          type: "common-mistake",
          content:
            "Compter la même conversion deux fois : une fois via un tag Google Ads natif posé directement sur la page de confirmation, une fois via l'import GA4. Choisir une seule source de vérité par conversion.",
        },
      ],
      expectedResult:
        "Chaque action de conversion importante a une seule source de comptage identifiée et documentée dans les notes du compte.",
      validationChecks: [
        {
          id: "v-conv-single-source",
          label: "Une seule source de comptage par conversion",
          method: "Lister les actions de conversion actives et vérifier l'origine de chacune",
          expectedResult: "Aucune conversion n'a deux sources actives simultanément",
          required: true,
          evidenceType: "text",
        },
      ],
    },
    {
      id: "step-verification",
      order: 6,
      title: "Vérifier que les données remontent réellement",
      objective:
        "Confirmer par l'observation, pas par supposition, que les conversions et le tracking fonctionnent avant la mise en ligne.",
      required: true,
      quickSummary:
        "Déclencher une conversion de test, la retrouver dans GA4 DebugView puis dans les diagnostics Google Ads.",
      estimatedMinutes: 10,
      blocks: [
        {
          id: "b-verif-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Réaliser une conversion de test réelle (mode debug), et confirmer sa présence dans GA4 DebugView en temps réel, puis dans Google Ads > Outils > Conversions (délai possible de plusieurs heures pour l'affichage définitif côté Ads).",
        },
        {
          id: "b-verif-validation",
          type: "validation",
          checks: [
            {
              id: "v-verif-ga4-debug",
              label: "Événement visible dans GA4 DebugView",
              method: "GA4 > Admin > DebugView, avec l'extension GA Debugger activée",
              expectedResult:
                "L'événement de conversion apparaît en temps réel avec les bons paramètres",
              required: true,
              evidenceType: "checkbox",
            },
            {
              id: "v-verif-ads-diag",
              label: "Statut de la conversion dans les diagnostics Google Ads",
              method: "Google Ads > Outils > Conversions > colonne Statut",
              expectedResult: "Statut 'Enregistrement des conversions' sans erreur signalée",
              required: true,
              evidenceType: "checkbox",
            },
          ],
        },
      ],
      expectedResult:
        "La conversion de test est visible dans GA4 et dans Google Ads, sans erreur de diagnostic.",
      validationChecks: [
        {
          id: "v-verif-final",
          label: "Test de conversion confirmé de bout en bout",
          method: "Suivre le bloc de validation ci-dessus",
          expectedResult: "Les deux contrôles GA4 et Google Ads sont au vert",
          required: true,
          evidenceType: "checkbox",
        },
      ],
    },
    {
      id: "step-common-mistakes",
      order: 7,
      title: "Erreurs fréquentes et points de vigilance",
      objective: "Reconnaître les erreurs qui reviennent le plus souvent au lancement d'un compte.",
      required: false,
      quickSummary:
        "Doublons de conversion, fuseau horaire erroné, consentement manquant, liaison GA4 orpheline.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-mistake-timezone",
          type: "common-mistake",
          content:
            "Fuseau horaire du compte incohérent avec celui de GA4 : les comparaisons de performance entre les deux outils deviennent trompeuses sur les journées à cheval sur le changement de fuseau.",
        },
        {
          id: "b-mistake-consent",
          type: "common-mistake",
          content:
            "Activer le suivi des conversions sans Consent Mode correctement configuré : les conversions sans consentement analytics/ads sont modélisées, pas mesurées directement, ce qui peut fausser l'optimisation des campagnes dans les premières semaines.",
        },
        {
          id: "b-mistake-orphan-link",
          type: "common-mistake",
          content:
            "Laisser une ancienne liaison GA4 ↔ Google Ads active sur un compte Google Ads précédent après une migration, ce qui duplique le partage d'audiences et de conversions.",
        },
        {
          id: "b-mistake-field-experience",
          type: "field-experience",
          certainty: "retour-experience",
          content:
            "Dans plusieurs lancements, la cause la plus fréquente de 'conversions à zéro' pendant 48h n'était pas un problème de tracking mais le délai normal de traitement de Google Ads après l'import d'une conversion GA4 — vérifier le délai avant de suspecter une erreur technique.",
        },
      ],
      expectedResult:
        "L'équipe connaît les pièges les plus fréquents et sait où regarder avant de conclure à un bug.",
      validationChecks: [],
    },
    {
      id: "step-final-checklist",
      order: 8,
      title: "Checklist finale avant mise en ligne",
      objective: "Confirmer que toutes les conditions de lancement sont réunies.",
      required: true,
      quickSummary: "Tous les contrôles précédents sont au vert avant la première campagne.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-final-checklist",
          type: "checklist",
          items: [
            { id: "cl-1", label: "Accès nommés créés pour chaque intervenant", required: true },
            { id: "cl-2", label: "Fuseau horaire et devise confirmés par écrit", required: true },
            { id: "cl-3", label: "Facturation active, sans action en attente", required: true },
            { id: "cl-4", label: "Liaison GA4 ↔ Google Ads active des deux côtés", required: true },
            { id: "cl-5", label: "Conversions importées depuis une source unique", required: true },
            {
              id: "cl-6",
              label: "Conversion de test confirmée dans GA4 DebugView et Google Ads",
              required: true,
            },
            { id: "cl-7", label: "Consent Mode v2 vérifié (voir tutoriel dédié)", required: false },
          ],
        },
        {
          id: "b-final-source",
          type: "source",
          sourceIds: ["src-google-ads-help", "src-internal-onboarding"],
        },
      ],
      expectedResult:
        "Chaque élément obligatoire de la checklist est coché avant la première campagne active.",
      validationChecks: [
        {
          id: "v-final-signoff",
          label: "Validation finale par un second membre de l'équipe",
          method: "Relecture croisée de la checklist par une personne autre que l'exécutant",
          expectedResult: "Signature ou commentaire de validation ajouté au ticket de lancement",
          required: true,
          evidenceType: "text",
        },
      ],
    },
  ],
};
