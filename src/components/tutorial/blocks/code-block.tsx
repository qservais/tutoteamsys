"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import type { TutorialBlock } from "@/types/content";

type CodeLikeBlock = Extract<TutorialBlock, { type: "code" | "data-layer" }>;

export function CodeBlock({ block }: { block: CodeLikeBlock }) {
  const [copied, setCopied] = useState(false);
  const language = block.type === "code" ? block.language : "javascript";
  const caption = block.type === "code" ? block.caption : "Exemple dataLayer";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Presse-papiers indisponible (contexte non sécurisé / permission refusée) : pas d'action silencieuse à masquer, l'utilisateur peut copier manuellement.
    }
  }

  return (
    <div className="border-navy-900 bg-navy-950 overflow-hidden rounded-lg border">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2">
        <span className="text-xs font-medium tracking-wide text-white/50 uppercase">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white"
          aria-live="polite"
        >
          {copied ? (
            <Check className="size-3.5" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
          {copied ? "Copié" : "Copier"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-sm break-words whitespace-pre-wrap text-white/90 sm:whitespace-pre">
        <code>{block.code}</code>
      </pre>
      {caption && (
        <p className="border-t border-white/10 px-4 py-2 text-xs text-white/50">{caption}</p>
      )}
      {block.variables && block.variables.length > 0 && (
        <ul className="border-t border-white/10 px-4 py-3 text-xs text-white/70">
          {block.variables.map((variable) => (
            <li key={variable.name} className="flex flex-wrap items-baseline gap-1.5 py-0.5">
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-purple-200">
                {variable.name}
              </code>
              <span>— {variable.description}</span>
              {variable.mustReplace && (
                <span className="font-semibold text-amber-300">(à remplacer)</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
