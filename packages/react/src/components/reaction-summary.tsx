"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { formatCount } from "./social-utils";

export interface ReactionCount {
  emoji: string;
  count: number;
  /** True when the signed-in user has added this reaction. */
  mine?: boolean;
  label?: string;
}

export interface ReactionSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onToggle"> {
  reactions: readonly ReactionCount[];
  /** Called with the emoji when a chip is pressed. Counts are controlled by the caller. */
  onToggle?: (emoji: string) => void;
}

/** Row of reaction chips with counts. Chips with a zero count are hidden. */
const ReactionSummary = React.forwardRef<HTMLDivElement, ReactionSummaryProps>(({ reactions, onToggle, className, ...props }, ref) => (
  <div ref={ref} role="group" aria-label="Reactions" className={cn("flex flex-wrap gap-1.5", className)} {...props}>
    {reactions
      .filter((r) => r.count > 0)
      .map((r) => (
        <button
          key={r.emoji}
          type="button"
          aria-pressed={!!r.mine}
          aria-label={`${r.label ?? r.emoji}, ${r.count}`}
          onClick={() => onToggle?.(r.emoji)}
          className={cn(
            "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            r.mine ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"
          )}
        >
          <span aria-hidden>{r.emoji}</span>
          <span aria-hidden className="tabular-nums">{formatCount(r.count)}</span>
        </button>
      ))}
  </div>
));
ReactionSummary.displayName = "ReactionSummary";

export { ReactionSummary };
