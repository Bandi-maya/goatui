"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The referral book. */
export interface DentalfrontReferralRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const DentalfrontReferralRow = React.forwardRef<HTMLDivElement, DentalfrontReferralRowProps>(
  function DentalfrontReferralRow(
    {
      className,
      options = ["The hospital lot","The orthodontist lot","The specialist lot"],
      initialOption = "The hospital lot",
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
          <p className="text-sm font-medium text-foreground">The referral book</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            by the fax
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The referral book holds the letters the dentists ask the desk to send; each lot has its own envelope pile.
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
            ? option + ": " + (({ "The hospital lot":"the formal ones; they go recorded on a Thursday.","The orthodontist lot":"the braces ones; mostly half-term starters.","The specialist lot":"the rare ones; the desk double-checks the address twice." } as Record<string, string>)[option] ?? "")
            : 'Pick the lot to send; the book is ruled one line per letter.'}
        </p>
      </div>
    );
  }
);

export default DentalfrontReferralRow;
