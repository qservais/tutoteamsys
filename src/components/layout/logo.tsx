import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "full" | "icon";
  className?: string;
};

/**
 * Logo provisoire original : "T" stylisé dans un hexagone arrondi.
 * Voir DESIGN.md §Logo. Ne pas remplacer par une reproduction d'un logo existant.
 */
export function Logo({ variant = "full", className }: LogoProps) {
  const icon = (
    <svg viewBox="0 0 40 40" className="size-8 shrink-0" aria-hidden="true" focusable="false">
      <path
        d="M20 1.5 36 10v20L20 38.5 4 30V10Z"
        fill="url(#tutoteamsys-logo-gradient)"
        stroke="rgba(255,255,255,0.18)"
      />
      <path d="M12.5 14h15v3.4h-5.6V27h-3.8v-9.6h-5.6Z" fill="white" />
      <defs>
        <linearGradient id="tutoteamsys-logo-gradient" x1="4" y1="1.5" x2="36" y2="38.5">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
      </defs>
    </svg>
  );

  if (variant === "icon") {
    return <span className={cn("inline-flex", className)}>{icon}</span>;
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {icon}
      <span className="text-lg font-bold tracking-tight text-white">Tutoteamsys</span>
    </span>
  );
}
