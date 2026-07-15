/**
 * Réexport ergonomique des types de contenu. Les schémas Zod dans
 * src/lib/content/schema.ts sont la source de vérité (docs/adr/0003).
 */
export type {
  Difficulty,
  TutorialType,
  Language,
  TutorialStatus,
  Certainty,
  SourceNature,
  Source,
  ValidationCheck,
  VariableDoc,
  Annotation,
  ChecklistItem,
  TroubleshootingCase,
  DecisionBranch,
  TutorialBlock,
  TutorialStep,
  TutorialMetadata,
  Tutorial,
} from "@/lib/content/schema";
