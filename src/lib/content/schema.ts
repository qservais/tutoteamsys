import { z } from "zod";

/**
 * Schémas Zod — source de vérité du modèle de contenu (voir docs/content-model.md
 * et docs/adr/0003-content-versioning-jsonb.md). Les types TypeScript de
 * src/types/content.ts sont dérivés de ces schémas, jamais l'inverse.
 */

export const difficultyLevels = ["beginner", "intermediate", "advanced"] as const;
export const DifficultySchema = z.enum(difficultyLevels);

export const tutorialTypes = [
  "launch-checklist",
  "implementation",
  "audit",
  "debugging",
  "migration",
  "reference",
  "incident",
] as const;
export const TutorialTypeSchema = z.enum(tutorialTypes);

export const languages = ["fr", "nl", "en"] as const;
export const LanguageSchema = z.enum(languages);

export const tutorialStatuses = [
  "draft",
  "in_review",
  "changes_requested",
  "approved",
  "published",
  "needs_review",
  "archived",
] as const;
export const TutorialStatusSchema = z.enum(tutorialStatuses);

export const certaintyLevels = [
  "obligatoire",
  "recommande",
  "optionnel",
  "selon-contexte",
  "retour-experience",
  "a-faire-valider",
] as const;
export const CertaintySchema = z.enum(certaintyLevels);

export const sourceNatures = [
  "official",
  "legal",
  "internal-procedure",
  "field-experience",
  "community",
  "hypothesis",
] as const;
export const SourceNatureSchema = z.enum(sourceNatures);

export const SourceSchema = z.object({
  id: z.string(),
  label: z.string(),
  nature: SourceNatureSchema,
  url: z.url().optional(),
  lastCheckedAt: z.string().optional(),
  note: z.string().optional(),
});

export const ValidationCheckSchema = z.object({
  id: z.string(),
  label: z.string(),
  method: z.string(),
  expectedResult: z.string(),
  required: z.boolean(),
  evidenceType: z.enum(["checkbox", "text", "url", "image"]).optional(),
});

export const VariableDocSchema = z.object({
  name: z.string(),
  description: z.string(),
  mustReplace: z.boolean().optional(),
});

export const AnnotationSchema = z.object({
  id: z.string(),
  x: z.number(),
  y: z.number(),
  label: z.string(),
});

export const ChecklistItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  required: z.boolean().optional(),
});

export const TroubleshootingCaseSchema = z.object({
  id: z.string(),
  symptom: z.string(),
  cause: z.string(),
  fix: z.string(),
});

export const DecisionBranchSchema = z.object({
  id: z.string(),
  condition: z.string(),
  outcome: z.string(),
  nextStepId: z.string().optional(),
});

const BlockBaseSchema = z.object({
  id: z.string(),
  showInQuickMode: z.boolean().optional(),
});

export const TutorialBlockSchema = z.discriminatedUnion("type", [
  BlockBaseSchema.extend({ type: z.literal("rich-text"), content: z.string() }),
  BlockBaseSchema.extend({ type: z.literal("why"), content: z.string() }),
  BlockBaseSchema.extend({ type: z.literal("prerequisite"), items: z.array(z.string()) }),
  BlockBaseSchema.extend({
    type: z.literal("mandatory"),
    content: z.string(),
    certainty: CertaintySchema.default("obligatoire"),
  }),
  BlockBaseSchema.extend({
    type: z.literal("recommendation"),
    content: z.string(),
    certainty: CertaintySchema.default("recommande"),
  }),
  BlockBaseSchema.extend({
    type: z.literal("field-experience"),
    content: z.string(),
    certainty: CertaintySchema.default("retour-experience"),
  }),
  BlockBaseSchema.extend({ type: z.literal("warning"), content: z.string() }),
  BlockBaseSchema.extend({ type: z.literal("common-mistake"), content: z.string() }),
  BlockBaseSchema.extend({
    type: z.literal("code"),
    language: z.string(),
    code: z.string(),
    caption: z.string().optional(),
    variables: z.array(VariableDocSchema).optional(),
  }),
  BlockBaseSchema.extend({
    type: z.literal("data-layer"),
    code: z.string(),
    variables: z.array(VariableDocSchema),
  }),
  BlockBaseSchema.extend({
    type: z.literal("image"),
    assetId: z.string(),
    alt: z.string(),
    caption: z.string().optional(),
  }),
  BlockBaseSchema.extend({
    type: z.literal("annotated-image"),
    assetId: z.string(),
    alt: z.string(),
    annotations: z.array(AnnotationSchema),
  }),
  BlockBaseSchema.extend({ type: z.literal("checklist"), items: z.array(ChecklistItemSchema) }),
  BlockBaseSchema.extend({
    type: z.literal("validation"),
    checks: z.array(ValidationCheckSchema),
  }),
  BlockBaseSchema.extend({
    type: z.literal("troubleshooting"),
    cases: z.array(TroubleshootingCaseSchema),
  }),
  BlockBaseSchema.extend({ type: z.literal("decision"), branches: z.array(DecisionBranchSchema) }),
  BlockBaseSchema.extend({
    type: z.literal("table"),
    columns: z.array(z.string()),
    rows: z.array(z.array(z.string())),
  }),
  BlockBaseSchema.extend({ type: z.literal("source"), sourceIds: z.array(z.string()) }),
]);

export const TutorialStepSchema = z.object({
  id: z.string(),
  order: z.number().int().nonnegative(),
  title: z.string(),
  objective: z.string(),
  required: z.boolean(),
  quickSummary: z.string(),
  estimatedMinutes: z.number().positive().optional(),
  prerequisites: z.array(z.string()).optional(),
  blocks: z.array(TutorialBlockSchema),
  expectedResult: z.string(),
  validationChecks: z.array(ValidationCheckSchema),
  stopConditions: z.array(z.string()).optional(),
});

export const TutorialMetadataSchema = z.object({
  title: z.string(),
  slug: z.string(),
  summary: z.string(),
  platformIds: z.array(z.string()),
  categoryIds: z.array(z.string()),
  collectionIds: z.array(z.string()),
  tags: z.array(z.string()),
  difficulty: DifficultySchema,
  tutorialType: TutorialTypeSchema,
  estimatedMinutes: z.number().positive(),
  prerequisites: z.array(z.string()),
  learningObjectives: z.array(z.string()),
  status: TutorialStatusSchema,
  language: LanguageSchema,
  ownerId: z.string(),
  reviewerId: z.string().optional(),
  lastVerifiedAt: z.string().optional(),
  reviewDueAt: z.string().optional(),
  reviewIntervalDays: z.number().positive().optional(),
  verifiedBy: z.string().optional(),
  platformVersionNote: z.string().optional(),
  sourceLastCheckedAt: z.string().optional(),
  version: z.number().int().positive(),
  isDemoContent: z.boolean(),
});

export const TutorialSchema = z.object({
  metadata: TutorialMetadataSchema,
  steps: z.array(TutorialStepSchema),
  sources: z.array(SourceSchema),
  relatedSlugs: z.array(z.string()).optional(),
});

export type Difficulty = z.infer<typeof DifficultySchema>;
export type TutorialType = z.infer<typeof TutorialTypeSchema>;
export type Language = z.infer<typeof LanguageSchema>;
export type TutorialStatus = z.infer<typeof TutorialStatusSchema>;
export type Certainty = z.infer<typeof CertaintySchema>;
export type SourceNature = z.infer<typeof SourceNatureSchema>;
export type Source = z.infer<typeof SourceSchema>;
export type ValidationCheck = z.infer<typeof ValidationCheckSchema>;
export type VariableDoc = z.infer<typeof VariableDocSchema>;
export type Annotation = z.infer<typeof AnnotationSchema>;
export type ChecklistItem = z.infer<typeof ChecklistItemSchema>;
export type TroubleshootingCase = z.infer<typeof TroubleshootingCaseSchema>;
export type DecisionBranch = z.infer<typeof DecisionBranchSchema>;
export type TutorialBlock = z.infer<typeof TutorialBlockSchema>;
export type TutorialStep = z.infer<typeof TutorialStepSchema>;
export type TutorialMetadata = z.infer<typeof TutorialMetadataSchema>;
export type Tutorial = z.infer<typeof TutorialSchema>;
