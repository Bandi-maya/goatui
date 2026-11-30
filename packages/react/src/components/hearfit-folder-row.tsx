"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The new-fitting folder. */
export interface HearfitFolderRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const HearfitFolderRow = React.forwardRef<HTMLDivElement, HearfitFolderRowProps>(
  function HearfitFolderRow(
    {
      className,
      options = ["The full guide","The quick sheet","The large-print one"],
      initialOption = "The large-print one",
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
          <p className="text-sm font-medium text-foreground">The new-fitting folder</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            under the counter
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Every new fitting leaves with a folder; the desk keeps three kinds under the counter.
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
            ? option + ": " + (({ "The full guide":"forty pages; for the keen readers.","The quick sheet":"one page; the essentials and the phone number.","The large-print one":"the default; nobody squints at the instructions." } as Record<string, string>)[option] ?? "")
            : 'Pick the folder for today; the first fitting is at nine.'}
        </p>
      </div>
    );
  }
);

export default HearfitFolderRow;
