# ADR 0001 — Consigner les décisions d'architecture

- Statut : accepté
- Date : 2026-07-15

## Contexte

Le prompt maître impose de documenter les choix structurants sous forme d'ADR plutôt que de bloquer sur des préférences mineures.

## Décision

Chaque décision irréversible ou structurante (choix de librairie, pattern d'accès aux données, découpage de version) est consignée dans `docs/adr/NNNN-titre.md` avec Statut / Contexte / Décision / Conséquences. Numérotation séquentielle, jamais renumérotée après coup.

## Conséquences

Les futures sessions (humaines ou IA) retrouvent le "pourquoi" sans avoir à demander à nouveau.
