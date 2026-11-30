"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The campervans. */
export interface CamperhireCampervanRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const CamperhireCampervanRow = React.forwardRef<HTMLDivElement, CamperhireCampervanRowProps>(
  function CamperhireCampervanRow(
    {
      className,
      options = ["The pop-top one","The long one","The dog-friendly one"],
      initialOption = "The pop-top one",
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
          <p className="text-sm font-medium text-foreground">The campervans</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            going out
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The fleet sheet sits on the desk; the desk picks which campervan goes out.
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
            ? option + ": " + (({ "The pop-top one":"the favourite; the roof bed thrills every child.","The long one":"the roomy one; six belts and a proper table.","The dog-friendly one":"the hardy one; wipe-clean seats and a tailgate gate." } as Record<string, string>)[option] ?? "")
            : 'Pick the campervan; the fleet sheet turns.'}
        </p>
      </div>
    );
  }
);

export default CamperhireCampervanRow;
