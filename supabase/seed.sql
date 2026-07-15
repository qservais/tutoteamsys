-- seed.sql — données de démonstration pour une instance Supabase locale.
--
-- L'application de cette itération ne lit PAS cette base : elle utilise
-- l'adapter "seed" en mémoire (src/content/seed/), voir docs/architecture.md
-- et docs/adr/0004-scope-iteration-1.md. Ce fichier sert à vérifier que le
-- schéma des migrations est exploitable, et prépare la Phase C.

insert into platforms (slug, name, color_accent) values
  ('google-ads', 'Google Ads', '#4285F4'),
  ('meta-ads', 'Meta Ads', '#0866FF'),
  ('tiktok-ads', 'TikTok Ads', '#111827'),
  ('microsoft-advertising', 'Microsoft Advertising', '#00A4EF'),
  ('ga4', 'Google Analytics 4', '#F9AB00'),
  ('gtm-web', 'Google Tag Manager Web', '#4285F4'),
  ('gtm-server', 'Google Tag Manager Server', '#34A853'),
  ('merchant-center', 'Merchant Center', '#4285F4')
on conflict (slug) do nothing;

insert into categories (slug, name, description) values
  ('consentement', 'Consentement', 'Consent Mode, CMP et gestion du consentement.'),
  ('tracking', 'Tracking', 'dataLayer, événements, mesure client et serveur.'),
  ('server-side', 'Server-side', 'Conteneurs et tracking côté serveur.'),
  ('audit-debugging', 'Audit & debugging', 'Contrôle qualité et débogage d''implémentation.'),
  ('gouvernance', 'Gouvernance', 'Conventions de nommage, accès, rôles.'),
  ('ecommerce', 'E-commerce', 'Événements transactionnels et flux produits.')
on conflict (slug) do nothing;

insert into collections (slug, name, description) values
  ('lancer-un-compte-publicitaire', 'Lancer un compte publicitaire', 'Checklists impératives pour ouvrir un compte prêt à diffuser.'),
  ('mettre-en-place-la-mesure', 'Mettre en place la mesure', 'Relier les plateformes publicitaires à la mesure et configurer la collecte.'),
  ('consentement-et-conformite-technique', 'Consentement et conformité technique', 'Consent Mode v2 et gestion technique du consentement.'),
  ('implementer-des-evenements', 'Implémenter des événements', 'dataLayer propre et événements fiables.'),
  ('passer-au-server-side', 'Passer au server-side', 'Mettre en place un conteneur server-side sans doublonner les conversions.')
on conflict (slug) do nothing;
