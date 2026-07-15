import type {
  Certainty,
  Difficulty,
  SourceNature,
  TutorialStatus,
  TutorialType,
} from "@/types/content";

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: "Débutant",
  intermediate: "Intermédiaire",
  advanced: "Avancé",
};

export const TUTORIAL_TYPE_LABELS: Record<TutorialType, string> = {
  "launch-checklist": "Checklist de lancement",
  implementation: "Implémentation",
  audit: "Audit",
  debugging: "Débogage",
  migration: "Migration",
  reference: "Référence",
  incident: "Incident",
};

export const STATUS_LABELS: Record<TutorialStatus, string> = {
  draft: "Brouillon",
  in_review: "En relecture",
  changes_requested: "Modifications demandées",
  approved: "Approuvé",
  published: "Publié",
  needs_review: "À revérifier",
  archived: "Archivé",
};

export const CERTAINTY_LABELS: Record<Certainty, string> = {
  obligatoire: "Obligatoire",
  recommande: "Recommandé",
  optionnel: "Optionnel",
  "selon-contexte": "Selon le contexte",
  "retour-experience": "Retour d'expérience",
  "a-faire-valider": "À faire valider",
};

export const SOURCE_NATURE_LABELS: Record<SourceNature, string> = {
  official: "Documentation officielle",
  legal: "Documentation légale/réglementaire",
  "internal-procedure": "Procédure interne",
  "field-experience": "Expérience terrain",
  community: "Source communautaire",
  hypothesis: "Hypothèse à confirmer",
};
