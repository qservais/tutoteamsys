"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { AiAnswer } from "@/lib/ai/provider";

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<AiAnswer | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<"useful" | "incorrect" | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setFeedback(null);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = (await response.json()) as AiAnswer;
      setAnswer(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 lg:px-8">
      <div className="flex items-center gap-2">
        <Sparkles className="size-5 text-purple-600" aria-hidden="true" />
        <h1 className="text-text-strong text-2xl font-bold">Demander à Tutoteamsys</h1>
      </div>
      <p className="text-text-muted mt-2">
        Assistant en mode démonstration (aucun fournisseur IA externe connecté). Les réponses sont
        construites uniquement à partir des tutoriels de cette bibliothèque et citent toujours leur
        source, ou refusent explicitement si rien de pertinent n&apos;est trouvé.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
        <label htmlFor="assistant-question" className="sr-only">
          Votre question
        </label>
        <input
          id="assistant-question"
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ex. Comment relier Google Ads à GA4 ?"
          className="border-border bg-surface h-11 flex-1 rounded-lg border px-3.5 text-sm focus-visible:border-purple-500"
        />
        <Button type="submit" disabled={loading || !question.trim()}>
          {loading ? "Recherche…" : "Envoyer"}
        </Button>
      </form>

      {answer && (
        <div className="border-border bg-surface mt-6 rounded-lg border p-5" aria-live="polite">
          <p className="text-text-strong text-sm font-semibold">Réponse directe</p>
          <p className="text-text mt-1 text-sm">{answer.directAnswer}</p>

          {answer.recommendedSteps.length > 0 && (
            <>
              <p className="text-text-strong mt-4 text-sm font-semibold">Étapes recommandées</p>
              <ul className="text-text mt-1 list-disc pl-5 text-sm">
                {answer.recommendedSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </>
          )}

          {answer.pointsToVerify.length > 0 && (
            <>
              <p className="text-text-strong mt-4 text-sm font-semibold">Points à vérifier</p>
              <ul className="text-text mt-1 list-disc pl-5 text-sm">
                {answer.pointsToVerify.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </>
          )}

          {answer.limitations && (
            <p className="bg-warning-bg text-warning mt-4 rounded-md px-3 py-2 text-sm">
              {answer.limitations}
            </p>
          )}

          {answer.citations.length > 0 && (
            <>
              <p className="text-text-strong mt-4 text-sm font-semibold">Sources Tutoteamsys</p>
              <ul className="mt-1 flex flex-col gap-1">
                {answer.citations.map((citation) => (
                  <li key={`${citation.tutorialSlug}-${citation.stepId}`}>
                    <Link
                      href={`/tutoriels/${citation.tutorialSlug}#${citation.stepId}`}
                      className="text-sm font-medium text-purple-600 hover:text-purple-700"
                    >
                      {citation.tutorialTitle} — {citation.stepTitle}
                    </Link>
                    {citation.lastVerifiedAt && (
                      <span className="text-text-muted ml-2 text-xs">
                        vérifié le {citation.lastVerifiedAt}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="border-border mt-5 flex items-center gap-2 border-t pt-4">
            <span className="text-text-muted text-xs">Cette réponse est-elle utile ?</span>
            <button
              type="button"
              onClick={() => setFeedback("useful")}
              aria-pressed={feedback === "useful"}
              className="text-text-muted hover:bg-success-bg hover:text-success rounded-md p-1.5"
            >
              <ThumbsUp className="size-4" aria-hidden="true" />
              <span className="sr-only">Utile</span>
            </button>
            <button
              type="button"
              onClick={() => setFeedback("incorrect")}
              aria-pressed={feedback === "incorrect"}
              className="text-text-muted hover:bg-danger-bg hover:text-danger rounded-md p-1.5"
            >
              <ThumbsDown className="size-4" aria-hidden="true" />
              <span className="sr-only">Incorrect</span>
            </button>
            {feedback && <span className="text-text-muted text-xs">Merci pour votre retour.</span>}
          </div>
        </div>
      )}
    </div>
  );
}
