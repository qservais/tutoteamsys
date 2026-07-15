import type { ComponentType, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type InfoBlockVariant = "info" | "neutral" | "purple" | "warning" | "danger";

const VARIANT_STYLES: Record<InfoBlockVariant, string> = {
  info: "border-info bg-info-bg text-info",
  neutral: "border-border bg-canvas text-text-muted",
  purple: "border-purple-600 bg-purple-50 text-purple-700",
  warning: "border-warning bg-warning-bg text-warning",
  danger: "border-danger bg-danger-bg text-danger",
};

export function InfoBlock({
  variant,
  icon: Icon,
  title,
  badge,
  children,
}: {
  variant: InfoBlockVariant;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  badge?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={cn("rounded-lg border-l-4 p-4", VARIANT_STYLES[variant])}>
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Icon className="size-4 shrink-0" aria-hidden={true} />
          {title}
        </p>
        {badge}
      </div>
      <div className="text-text mt-1.5 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
