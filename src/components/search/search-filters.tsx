"use client";

import { useRouter, useSearchParams } from "next/navigation";

import { DIFFICULTY_LABELS } from "@/lib/content/labels";
import { difficultyLevels, languages } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import type { Platform } from "@/types/taxonomy";

const LANGUAGE_LABELS: Record<string, string> = {
  fr: "Français",
  nl: "Néerlandais",
  en: "Anglais",
};

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-purple-600 bg-purple-600 text-white"
          : "border-border bg-surface text-text hover:border-purple-300",
      )}
    >
      {label}
    </button>
  );
}

export function SearchFilters({ platforms }: { platforms: Platform[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function setParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/recherche?${params.toString()}`);
  }

  const activePlatform = searchParams.get("plateforme");
  const activeDifficulty = searchParams.get("niveau");
  const activeLanguage = searchParams.get("langue");
  const hasActiveFilters = Boolean(activePlatform || activeDifficulty || activeLanguage);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-text-muted mb-2 text-xs font-semibold tracking-wide uppercase">
          Plateforme
        </p>
        <div className="flex flex-wrap gap-2">
          {platforms.map((platform) => (
            <FilterChip
              key={platform.id}
              label={platform.name}
              active={activePlatform === platform.slug}
              onClick={() =>
                setParam("plateforme", activePlatform === platform.slug ? null : platform.slug)
              }
            />
          ))}
        </div>
      </div>

      <div>
        <p className="text-text-muted mb-2 text-xs font-semibold tracking-wide uppercase">Niveau</p>
        <div className="flex flex-wrap gap-2">
          {difficultyLevels.map((level) => (
            <FilterChip
              key={level}
              label={DIFFICULTY_LABELS[level]}
              active={activeDifficulty === level}
              onClick={() => setParam("niveau", activeDifficulty === level ? null : level)}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="text-text-muted mb-2 text-xs font-semibold tracking-wide uppercase">Langue</p>
        <div className="flex flex-wrap gap-2">
          {languages.map((language) => (
            <FilterChip
              key={language}
              label={LANGUAGE_LABELS[language]}
              active={activeLanguage === language}
              onClick={() => setParam("langue", activeLanguage === language ? null : language)}
            />
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={() => {
            const params = new URLSearchParams(searchParams.toString());
            params.delete("plateforme");
            params.delete("niveau");
            params.delete("langue");
            router.push(`/recherche?${params.toString()}`);
          }}
          className="self-start text-sm font-semibold text-purple-600 hover:text-purple-700"
        >
          Réinitialiser les filtres
        </button>
      )}
    </div>
  );
}
