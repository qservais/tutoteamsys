import type { Category, Collection, Platform } from "@/types/taxonomy";

export const platforms: Platform[] = [
  { id: "plat-google-ads", slug: "google-ads", name: "Google Ads", colorAccent: "#4285F4" },
  { id: "plat-meta-ads", slug: "meta-ads", name: "Meta Ads", colorAccent: "#0866FF" },
  { id: "plat-tiktok-ads", slug: "tiktok-ads", name: "TikTok Ads", colorAccent: "#111827" },
  {
    id: "plat-microsoft-ads",
    slug: "microsoft-advertising",
    name: "Microsoft Advertising",
    colorAccent: "#00A4EF",
  },
  { id: "plat-ga4", slug: "ga4", name: "Google Analytics 4", colorAccent: "#F9AB00" },
  { id: "plat-gtm-web", slug: "gtm-web", name: "Google Tag Manager Web", colorAccent: "#4285F4" },
  {
    id: "plat-gtm-server",
    slug: "gtm-server",
    name: "Google Tag Manager Server",
    colorAccent: "#34A853",
  },
  {
    id: "plat-merchant-center",
    slug: "merchant-center",
    name: "Merchant Center",
    colorAccent: "#4285F4",
  },
];

export const categories: Category[] = [
  {
    id: "cat-consent",
    slug: "consentement",
    name: "Consentement",
    description: "Consent Mode, CMP et gestion du consentement.",
  },
  {
    id: "cat-tracking",
    slug: "tracking",
    name: "Tracking",
    description: "dataLayer, événements, mesure client et serveur.",
  },
  {
    id: "cat-server-side",
    slug: "server-side",
    name: "Server-side",
    description: "Conteneurs et tracking côté serveur.",
  },
  {
    id: "cat-audit",
    slug: "audit-debugging",
    name: "Audit & debugging",
    description: "Contrôle qualité et débogage d'implémentation.",
  },
  {
    id: "cat-governance",
    slug: "gouvernance",
    name: "Gouvernance",
    description: "Conventions de nommage, accès, rôles.",
  },
  {
    id: "cat-ecommerce",
    slug: "ecommerce",
    name: "E-commerce",
    description: "Événements transactionnels et flux produits.",
  },
];

export const collections: Collection[] = [
  {
    id: "col-launch-account",
    slug: "lancer-un-compte-publicitaire",
    name: "Lancer un compte publicitaire",
    description: "Checklists impératives pour ouvrir un compte prêt à diffuser.",
    tutorialSlugs: [
      "lancer-compte-google-ads",
      "lancer-compte-meta-ads",
      "lancer-compte-tiktok-ads",
    ],
  },
  {
    id: "col-measurement-setup",
    slug: "mettre-en-place-la-mesure",
    name: "Mettre en place la mesure",
    description: "Relier les plateformes publicitaires à la mesure et configurer la collecte.",
    tutorialSlugs: ["lancer-compte-google-ads", "configurer-collecte-ga4"],
  },
  {
    id: "col-consent",
    slug: "consentement-et-conformite-technique",
    name: "Consentement et conformité technique",
    description: "Consent Mode v2 et gestion technique du consentement.",
    tutorialSlugs: ["installer-consent-mode-v2"],
  },
  {
    id: "col-events",
    slug: "implementer-des-evenements",
    name: "Implémenter des événements",
    description: "dataLayer propre et événements fiables.",
    tutorialSlugs: ["installer-evenements-datalayer"],
  },
  {
    id: "col-server-side",
    slug: "passer-au-server-side",
    name: "Passer au server-side",
    description: "Mettre en place un conteneur server-side sans doublonner les conversions.",
    tutorialSlugs: ["mettre-en-place-conteneur-server-side"],
  },
];
