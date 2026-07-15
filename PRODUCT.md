# Tutoteamsys — Product

Tutoteamsys est une bibliothèque opérationnelle de procédures SEA, analytics, consentement et tracking. Ce n'est pas un blog : c'est un système de procédures versionnées et vérifiables.

Spécification complète : [`docs/product-spec.md`](docs/product-spec.md). Ce document résume ce qu'un contributeur ou une IA doit garder en tête au quotidien.

## Promesse

> Savoir quoi faire, dans quel ordre, pourquoi, comment le vérifier, et quand la procédure a été validée pour la dernière fois.

## Publics

- **Stagiaire/junior** : a besoin du mode Guidé — contexte, définitions, erreurs fréquentes, dépannage.
- **Expert SEA/analytics/tracking** : a besoin du mode Rappel express — checklist condensée, valeurs à copier.
- **Reviewer/team lead** : suit l'avancement, approuve les publications, consulte l'historique.
- **Administrateur éditorial** : gère taxonomie, sources, workflow de relecture.
- **IA** : aide à rechercher/structurer, cite ses sources, ne publie jamais seule.

## Règles produit non négociables

1. Un seul contenu, deux modes de lecture (Rappel express / Guidé) — jamais deux articles dupliqués.
2. Toute étape importante a : objectif, action, résultat attendu, méthode de contrôle.
3. Chaque recommandation est étiquetée : Obligatoire / Recommandé / Optionnel / Selon le contexte / Retour d'expérience / À faire valider.
4. Chaque affirmation a une nature de source explicite (officielle, légale, interne, terrain, communautaire, hypothèse).
5. Les versions publiées sont **immuables** ; toute modification crée une nouvelle version.
6. Un auteur ne peut pas auto-approuver son propre contenu (sauf rôle admin explicitement configuré).
7. L'IA ne publie jamais automatiquement ; ses réponses aux lecteurs citent toujours le tutoriel et l'étape utilisés.
8. Tout contenu SEA sensible aux changements de plateforme reste `draft`/démo tant qu'il n'a pas été relu par un humain.

## Portée MVP de cette itération

Voir `docs/adr/0004-scope-iteration-1.md` pour le détail de ce qui est livré vs. reporté dans cette itération (bibliothèque, lecteur de tutoriel, contenu de démonstration, schéma de données documenté) par rapport à la roadmap complète (auth, admin éditorial, assistant IA) décrite dans `docs/product-spec.md` section 19.

## Indicateurs de réussite (rappel)

Voir `docs/product-spec.md` section 3.2 pour la liste complète (temps médian de recherche, taux de complétion, fraîcheur des contenus, qualité des citations IA, etc.).
