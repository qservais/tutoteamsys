"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

const DEBOUNCE_MS = 350;

export function GlobalSearch({ className }: { className?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [value, setValue] = useState(urlQuery);
  // Réajuste l'état affiché pendant le rendu quand l'URL change en dehors de
  // cette saisie (navigation, retour arrière) — le pattern React recommandé
  // pour éviter un setState dans un effet (react-hooks/set-state-in-effect).
  const [trackedUrlQuery, setTrackedUrlQuery] = useState(urlQuery);
  if (urlQuery !== trackedUrlQuery) {
    setTrackedUrlQuery(urlQuery);
    setValue(urlQuery);
  }
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function handleChange(next: string) {
    setValue(next);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (next) {
        params.set("q", next);
      } else {
        params.delete("q");
      }
      router.push(`/recherche?${params.toString()}`);
    }, DEBOUNCE_MS);
  }

  return (
    <div className={cn("relative w-full max-w-xl", className)}>
      <Search
        className="text-text-muted pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="Rechercher une plateforme, un objectif, une erreur…"
        aria-label="Recherche globale dans la bibliothèque Tutoteamsys"
        className="border-border bg-surface text-text-strong placeholder:text-text-muted h-11 w-full rounded-lg border pr-4 pl-10 text-sm focus-visible:border-purple-500"
      />
    </div>
  );
}
