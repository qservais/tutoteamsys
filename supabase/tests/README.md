# Tests RLS

Ce dossier accueillera les tests des politiques RLS (`pgTAP` ou requêtes SQL directes exécutées avec différents rôles simulés) une fois Supabase réellement connecté.

Aucune instance Supabase n'est disponible dans cet environnement de build (voir `docs/adr/0004-scope-iteration-1.md`) : les migrations de `supabase/migrations/` n'ont donc pas été exécutées ni testées contre une base réelle. Avant d'activer l'adapter Supabase (`src/lib/data`), une PR dédiée doit :

1. faire tourner les migrations contre une instance locale (`npx supabase start && npx supabase db reset`) ;
2. écrire ici des tests couvrant au minimum :
   - un `reader` ne voit que les tutoriels/versions `published` ;
   - un auteur voit ses propres brouillons mais pas ceux des autres contributeurs ;
   - un auteur ne peut pas s'auto-approuver (`reviews`) ;
   - la progression et les favoris d'un utilisateur sont invisibles pour un autre utilisateur non admin ;
   - un `reviewer`/`editor`/`admin` voit les contenus en attente de relecture.
