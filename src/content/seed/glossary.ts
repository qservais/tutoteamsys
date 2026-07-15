import type { GlossaryTerm } from "@/types/glossary";

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: "gl-datalayer",
    term: "dataLayer",
    definition:
      "Objet JavaScript qui sert d'interface entre le site et Google Tag Manager : le site y pousse des événements et des données, GTM les lit pour déclencher des tags.",
    relatedSlugs: ["installer-evenements-datalayer"],
  },
  {
    id: "gl-consent-mode",
    term: "Consent Mode",
    definition:
      "Mécanisme Google qui ajuste le comportement des tags (mesure, publicité) selon l'état de consentement transmis par une CMP, avec modélisation des conversions en l'absence de consentement.",
    relatedSlugs: ["installer-consent-mode-v2"],
  },
  {
    id: "gl-cmp",
    term: "CMP (Consent Management Platform)",
    definition:
      "Outil qui affiche la bannière de consentement, enregistre les choix de l'utilisateur et les transmet aux scripts tiers du site.",
    relatedSlugs: ["installer-consent-mode-v2"],
  },
  {
    id: "gl-server-side",
    term: "Server-side tracking",
    definition:
      "Architecture de mesure où les événements transitent par un serveur (souvent un conteneur GTM serveur) avant d'être envoyés aux plateformes, plutôt que directement depuis le navigateur.",
    relatedSlugs: ["mettre-en-place-conteneur-server-side"],
  },
  {
    id: "gl-conversion",
    term: "Conversion",
    definition:
      "Action mesurée considérée comme un objectif métier atteint (achat, formulaire rempli, appel déclenché), suivie par les plateformes publicitaires pour l'optimisation des campagnes.",
    relatedSlugs: ["lancer-compte-google-ads"],
  },
  {
    id: "gl-pixel",
    term: "Pixel",
    definition:
      "Script de mesure fourni par une plateforme publicitaire (Meta, TikTok…) posé sur le site pour suivre les visites et actions des utilisateurs.",
    relatedSlugs: ["lancer-compte-meta-ads", "lancer-compte-tiktok-ads"],
  },
  {
    id: "gl-capi",
    term: "API de conversions (CAPI)",
    definition:
      "Envoi des événements de conversion directement depuis un serveur vers une plateforme publicitaire, en complément du pixel, pour réduire la perte de données liée au blocage des cookies.",
    relatedSlugs: ["lancer-compte-meta-ads"],
  },
  {
    id: "gl-event-id",
    term: "event_id",
    definition:
      "Identifiant unique partagé entre deux canaux de mesure du même événement (ex. pixel et API de conversions) permettant à la plateforme réceptrice de dédupliquer plutôt que de compter deux fois.",
    relatedSlugs: ["mettre-en-place-conteneur-server-side"],
  },
  {
    id: "gl-debugview",
    term: "GA4 DebugView",
    definition:
      "Vue de débogage en temps réel de Google Analytics 4 qui affiche les événements reçus d'un appareil marqué en mode debug, avant tout délai de traitement standard.",
    relatedSlugs: ["configurer-collecte-ga4", "lancer-compte-google-ads"],
  },
  {
    id: "gl-mcc",
    term: "MCC / Google Ads Manager",
    definition:
      "Compte Google Ads de niveau supérieur permettant de gérer plusieurs comptes clients avec des accès centralisés, sans partage direct d'identifiants.",
    relatedSlugs: ["lancer-compte-google-ads"],
  },
];
