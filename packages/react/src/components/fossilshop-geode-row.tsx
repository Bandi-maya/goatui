"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The crack-your-own geodes. */
export interface FossilshopGeodeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const FossilshopGeodeRow = React.forwardRef<HTMLDivElement, FossilshopGeodeRowProps>(
  function FossilshopGeodeRow(
    {
      className,
      options = ["Small geode","Coconut geode","The big one"],
      initialOption = "Coconut geode",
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
          <p className="text-sm font-medium text-foreground">Crack-your-own</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            with a hammer
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The plainest rock on the shelf keeps the best surprise.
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
            ? option + ": " + (({ "Small geode":"one tap with the shop hammer; a pocket of crystals.","Coconut geode":"two hands and a firm tap; the birthday favourite.","The big one":"staff crack it for you; everyone watches anyway." } as Record<string, string>)[option] ?? "")
            : 'Pick a geode; the safety glasses hang beside the till.'}
        </p>
      </div>
    );
  }
);

export default FossilshopGeodeRow;
