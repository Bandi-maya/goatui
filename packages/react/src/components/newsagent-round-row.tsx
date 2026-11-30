"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The paper rounds. */
export interface NewsagentRoundRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const NewsagentRoundRow = React.forwardRef<HTMLDivElement, NewsagentRoundRowProps>(
  function NewsagentRoundRow(
    {
      className,
      options = ["The village loop","The estate","The top road"],
      initialOption = "The village loop",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">The paper rounds</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the round board
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The paper rounds hang on the round board by the back door; the desk checks who is in before the bags go out.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (({ "The village loop":"the long one; forty houses and a dog at every gate.","The estate":"the dense one; eighty letterboxes before breakfast.","The top road":"the hilly one; the weekend regulars swear by it." } as Record<string, string>)[option] ?? "")
            : 'Pick the round for the board front; the papers land at half five.'}
        </p>
      </div>
    );
  }
);

export default NewsagentRoundRow;
