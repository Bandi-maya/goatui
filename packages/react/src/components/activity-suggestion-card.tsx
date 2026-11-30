"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ActivitySuggestionCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  name: string;
  /** e.g. "Old city walk". */
  kind?: string;
  duration?: string;
  price?: string;
  /** Small rating line, e.g. "4.7". */
  rating?: number;
  added?: boolean;
  onAdd?: () => void;
}

/** Activity suggestion: name, kind, duration and price with an add-to-plan action. */
const ActivitySuggestionCard = React.forwardRef<HTMLElement, ActivitySuggestionCardProps>(
  ({ className, "aria-label": ariaLabel, name, kind, duration, price, rating, added = false, onAdd, ...props }, ref) => {
    const [inner, setInner] = React.useState(added);
    const on = added || inner;
    const facts = [kind, duration, price, rating !== undefined ? `${rating.toFixed(1)} rating` : undefined].filter(Boolean).join(" · ");
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{name}</p>
              {facts && <p className="truncate text-xs tabular-nums text-muted-foreground">{facts}</p>}
            </div>
            {onAdd && (
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  if (!on) {
                    setInner(true);
                    onAdd();
                  }
                }}
                className={cn(
                  "inline-flex min-h-11 shrink-0 items-center rounded-xl px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  on ? "bg-success/10 text-success" : "bg-primary text-primary-foreground hover:opacity-90"
                )}
              >
                {on ? "Added" : "Add"}
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }
);
ActivitySuggestionCard.displayName = "ActivitySuggestionCard";

export { ActivitySuggestionCard };
