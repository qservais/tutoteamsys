import type { Tutorial } from "@/types/content";

export const serverSideTracking: Tutorial = {
  metadata: {
    title: "Mettre en place un conteneur server-side sans doublonner les conversions",
    slug: "mettre-en-place-conteneur-server-side",
    summary:
      "Déployer un conteneur Google Tag Manager côté serveur, router les événements vers les bonnes plateformes, et éviter le double comptage entre client et serveur.",
    platformIds: ["plat-gtm-server", "plat-ga4"],
    categoryIds: ["cat-server-side", "cat-tracking"],
    collectionIds: ["col-server-side"],
    tags: ["server-side", "gtm-server", "deduplication"],
    difficulty: "advanced",
    tutorialType: "implementation",
    estimatedMinutes: 40,
    prerequisites: [
      "Conteneur GTM web déjà en place avec un dataLayer documenté",
      "Accès pour configurer un sous-domaine de premier niveau (ex. mesure.example.com)",
      "Budget/validation pour l'hébergement du conteneur serveur (Cloud Run ou équivalent)",
    ],
    learningObjectives: [
      "Comprendre le rôle du conteneur server-side dans l'architecture de mesure",
      "Router les événements sans dupliquer les conversions déjà comptées côté client",
      "Vérifier que le serveur reçoit et retransmet correctement les événements",
    ],
    status: "draft",
    language: "fr",
    ownerId: "seed-owner-analytics-lead",
    lastVerifiedAt: "2026-04-10",
    reviewDueAt: "2026-07-10",
    reviewIntervalDays: 90,
    platformVersionNote:
      "L'écosystème server-side évolue vite ; faire relire par un expert avant mise en production.",
    sourceLastCheckedAt: "2026-04-10",
    version: 1,
    isDemoContent: true,
  },
  relatedSlugs: ["installer-evenements-datalayer", "lancer-compte-google-ads"],
  sources: [
    {
      id: "src-gtm-server-help",
      label: "Documentation Google Tag Manager — conteneur serveur",
      nature: "official",
      url: "https://developers.google.com/tag-platform/tag-manager/server-side",
      note: "À vérifier avec la dernière version de la documentation avant publication.",
    },
  ],
  steps: [
    {
      id: "step-ss-why",
      order: 1,
      title: "Comprendre pourquoi passer au server-side",
      objective: "Décider si le server-side est justifié pour ce projet avant de l'implémenter.",
      required: true,
      quickSummary:
        "Server-side utile contre le blocage de scripts tiers, pas une obligation systématique.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-ss-why-block",
          type: "why",
          content:
            "Un conteneur server-side reçoit les événements sur un domaine de première partie, ce qui réduit l'impact des bloqueurs de publicité et des restrictions navigateur sur les cookies tiers. Il permet aussi de centraliser la transformation et le routage des données avant envoi aux plateformes.",
        },
        {
          id: "b-ss-decision",
          type: "decision",
          branches: [
            {
              id: "d-ss-high-blocking",
              condition: "Taux de blocage de scripts tiers élevé observé (ad blockers, ITP/ETP)",
              outcome: "Le server-side est probablement justifié",
            },
            {
              id: "d-ss-low-traffic",
              condition:
                "Trafic faible et équipe technique limitée pour maintenir l'infrastructure",
              outcome: "Rester en client-side et optimiser d'abord le dataLayer et le Consent Mode",
            },
          ],
        },
      ],
      expectedResult:
        "La décision de passer au server-side est documentée avec sa justification métier.",
      validationChecks: [],
    },
    {
      id: "step-ss-deploy",
      order: 2,
      title: "Déployer le conteneur sur un sous-domaine de première partie",
      objective: "Héberger le conteneur serveur de façon à bénéficier du contexte first-party.",
      required: true,
      quickSummary:
        "Conteneur déployé sur un sous-domaine du site (ex. mesure.example.com), pas un domaine générique.",
      estimatedMinutes: 15,
      blocks: [
        {
          id: "b-ss-deploy-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Déployer le conteneur serveur sur un sous-domaine appartenant au domaine principal du client, jamais sur le domaine générique fourni par défaut par l'hébergeur, pour conserver le bénéfice first-party.",
        },
        {
          id: "b-ss-deploy-warning",
          type: "warning",
          content:
            "Vérifier le coût d'infrastructure prévisible (facturation à la requête) avant la mise en production, en particulier sur un site à fort trafic.",
        },
      ],
      expectedResult:
        "Le conteneur répond sur le sous-domaine dédié avec un certificat TLS valide.",
      validationChecks: [
        {
          id: "v-ss-domain",
          label: "Conteneur accessible sur le sous-domaine first-party",
          method: "Requête de test vers le endpoint /healthz ou équivalent du conteneur serveur",
          expectedResult: "Réponse HTTP 200 sur le sous-domaine dédié",
          required: true,
          evidenceType: "url",
        },
      ],
    },
    {
      id: "step-ss-dedup",
      order: 3,
      title: "Éviter le double comptage entre client et serveur",
      objective:
        "Garantir qu'un même événement n'est jamais compté deux fois entre tag client et tag serveur.",
      required: true,
      quickSummary:
        "Identifiant d'événement partagé (event_id) entre le tag client et le tag serveur.",
      estimatedMinutes: 15,
      blocks: [
        {
          id: "b-ss-dedup-mandatory",
          type: "mandatory",
          certainty: "obligatoire",
          content:
            "Générer un identifiant d'événement unique côté client et le transmettre au conteneur serveur, pour que les plateformes qui reçoivent l'événement des deux canaux (ex. Meta pixel + API de conversions) puissent dédupliquer correctement.",
        },
        {
          id: "b-ss-dedup-mistake",
          type: "common-mistake",
          content:
            "Envoyer le même événement de conversion à la fois par un tag client classique et par le conteneur serveur sans identifiant partagé : la plateforme réceptrice comptera deux conversions distinctes.",
        },
        {
          id: "b-ss-dedup-troubleshooting",
          type: "troubleshooting",
          cases: [
            {
              id: "tc-ss-double-count",
              symptom:
                "Le nombre de conversions signalé par une plateforme publicitaire double après le passage au server-side",
              cause:
                "Absence d'event_id partagé entre le tag client et le tag serveur pour le même événement",
              fix: "Ajouter un event_id généré côté client et le propager dans le payload envoyé au conteneur serveur",
            },
          ],
        },
      ],
      expectedResult:
        "Aucune plateforme réceptrice ne signale de doublon après la mise en place du server-side.",
      validationChecks: [
        {
          id: "v-ss-dedup-check",
          label: "Comparaison du volume de conversions avant/après activation server-side",
          method:
            "Comparer le nombre de conversions sur 7 jours avant et après activation, à trafic comparable",
          expectedResult:
            "Pas de hausse artificielle du volume de conversions imputable à un doublon",
          required: true,
          evidenceType: "text",
        },
      ],
    },
    {
      id: "step-ss-checklist",
      order: 4,
      title: "Checklist finale server-side",
      objective: "Confirmer que le conteneur serveur est prêt pour la production.",
      required: true,
      quickSummary: "Domaine first-party, déduplication vérifiée, coûts anticipés.",
      estimatedMinutes: 5,
      blocks: [
        {
          id: "b-ss-checklist",
          type: "checklist",
          items: [
            { id: "scl-1", label: "Décision server-side documentée et justifiée", required: true },
            {
              id: "scl-2",
              label: "Conteneur déployé sur un sous-domaine first-party",
              required: true,
            },
            { id: "scl-3", label: "event_id partagé entre client et serveur", required: true },
            { id: "scl-4", label: "Absence de doublon vérifiée sur 7 jours", required: true },
          ],
        },
      ],
      expectedResult:
        "La checklist est cochée avant de considérer le conteneur serveur prêt pour la production.",
      validationChecks: [
        {
          id: "v-ss-final",
          label: "Validation croisée par un second membre de l'équipe technique",
          method: "Relecture de la checklist et des logs de déduplication",
          expectedResult: "Commentaire de validation ajouté au ticket",
          required: true,
          evidenceType: "text",
        },
      ],
    },
  ],
};
