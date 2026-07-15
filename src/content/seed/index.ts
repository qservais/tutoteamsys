import { TutorialSchema } from "@/lib/content/schema";
import type { Tutorial } from "@/types/content";

import { googleAdsLaunchAccount } from "./google-ads-launch-account";
import { metaAdsLaunchAccount } from "./meta-ads-launch-account";
import { tiktokAdsLaunchAccount } from "./tiktok-ads-launch-account";
import { ga4CollectionSettings } from "./ga4-collection-settings";
import { consentModeV2 } from "./consent-mode-v2";
import { datalayerEvents } from "./datalayer-events";
import { serverSideTracking } from "./server-side-tracking";

const rawTutorials: Tutorial[] = [
  googleAdsLaunchAccount,
  metaAdsLaunchAccount,
  tiktokAdsLaunchAccount,
  ga4CollectionSettings,
  consentModeV2,
  datalayerEvents,
  serverSideTracking,
];

/**
 * Chaque fixture est validée par le schéma Zod au chargement du module :
 * un contenu de démonstration malformé doit échouer tôt (build/test),
 * jamais silencieusement en production. Voir docs/adr/0003.
 */
export const seedTutorials: Tutorial[] = rawTutorials.map((tutorial) =>
  TutorialSchema.parse(tutorial),
);

export { platforms, categories, collections } from "./taxonomy";
