import { seedTutorials } from "@/content/seed";
import type { Tutorial, TutorialStep } from "@/types/content";

/**
 * Abstraction fournisseur IA — voir docs/ai-safety.md. `mockAiProvider` est
 * l'implémentation par défaut : aucune clé requise, réponses construites
 * uniquement à partir du contenu local, avec citations obligatoires ou refus
 * explicite. Un fournisseur réel (Anthropic/OpenAI) implémentera la même
 * interface derrière cette abstraction (Phase E, non connectée ici).
 *
 * Simplification assumée de cette itération : le contenu de démonstration
 * est volontairement laissé `draft` (aucun tutoriel n'est encore passé par
 * un vrai workflow de publication, Phase D non implémentée). Un fournisseur
 * branché sur de vraies données devra filtrer sur `status === "published"`
 * avant indexation — voir le TODO ci-dessous.
 */

export type AiCitation = {
  tutorialSlug: string;
  tutorialTitle: string;
  stepId: string;
  stepTitle: string;
  lastVerifiedAt?: string;
};

export type AiAnswer = {
  refused: boolean;
  directAnswer: string;
  recommendedSteps: string[];
  pointsToVerify: string[];
  limitations: string;
  citations: AiCitation[];
};

export interface AiProvider {
  answer(question: string): Promise<AiAnswer>;
}

function score(haystack: string, terms: string[]): number {
  const normalized = haystack.toLowerCase();
  return terms.reduce((total, term) => (normalized.includes(term) ? total + 1 : total), 0);
}

function findBestMatch(question: string, tutorials: Tutorial[]) {
  const terms = question
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term.length > 2);

  let best: { tutorial: Tutorial; step: TutorialStep; score: number } | null = null;

  for (const tutorial of tutorials) {
    for (const step of tutorial.steps) {
      const haystack = [
        tutorial.metadata.title,
        tutorial.metadata.summary,
        step.title,
        step.objective,
        step.quickSummary,
      ].join(" ");
      const stepScore = score(haystack, terms);
      if (stepScore > 0 && (!best || stepScore > best.score)) {
        best = { tutorial, step, score: stepScore };
      }
    }
  }

  return best;
}

export const mockAiProvider: AiProvider = {
  async answer(question) {
    // TODO(Phase E, fournisseur réel) : filtrer `seedTutorials` sur
    // `metadata.status === "published"` avant indexation.
    const match = findBestMatch(question, seedTutorials);

    if (!match) {
      return {
        refused: true,
        directAnswer:
          "Je n'ai pas trouvé de contenu suffisamment pertinent dans la bibliothèque pour répondre avec certitude à cette question.",
        recommendedSteps: [],
        pointsToVerify: [],
        limitations:
          "Reformulez votre question avec le nom de la plateforme ou de l'action recherchée, ou consultez la recherche.",
        citations: [],
      };
    }

    const { tutorial, step } = match;

    return {
      refused: false,
      directAnswer: step.quickSummary,
      recommendedSteps: [step.objective, step.expectedResult],
      pointsToVerify: step.validationChecks.map((check) => check.label),
      limitations: tutorial.metadata.isDemoContent
        ? "Ce tutoriel est un contenu de démonstration en brouillon : à faire valider par un expert avant usage opérationnel."
        : "",
      citations: [
        {
          tutorialSlug: tutorial.metadata.slug,
          tutorialTitle: tutorial.metadata.title,
          stepId: step.id,
          stepTitle: step.title,
          lastVerifiedAt: tutorial.metadata.lastVerifiedAt,
        },
      ],
    };
  },
};
