"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SocialProvider {
  id: string;
  label: string;
  /** Single-letter badge shown on a neutral disc, keeping brand assets out of the package. */
  badge?: string;
}

export interface SocialLoginStackProps {
  providers?: SocialProvider[];
  onProvider?: (id: string) => void;
  dividerLabel?: string;
  className?: string;
}

const DEFAULT_PROVIDERS: SocialProvider[] = [
  { id: "google", label: "Continue with Google", badge: "G" },
  { id: "github", label: "Continue with GitHub", badge: "GH" },
  { id: "apple", label: "Continue with Apple", badge: "A" },
];

const SocialLoginStack = React.forwardRef<HTMLDivElement, SocialLoginStackProps>(
  ({ providers = DEFAULT_PROVIDERS, onProvider, dividerLabel, className }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-2", className)}>
      {providers.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onProvider?.(p.id)}
          className="flex w-full items-center justify-center gap-2.5 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-accent"
        >
          <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-foreground">
            {p.badge ?? p.label.charAt(0)}
          </span>
          {p.label}
        </button>
      ))}
      {dividerLabel ? (
        <div className="mt-1 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{dividerLabel}</span>
          <span className="h-px flex-1 bg-border" />
        </div>
      ) : null}
    </div>
  ),
);
SocialLoginStack.displayName = "SocialLoginStack";
export { SocialLoginStack };
