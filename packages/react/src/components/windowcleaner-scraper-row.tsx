"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The scrapers. */
export interface WindowcleanerScraperRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const WindowcleanerScraperRow = React.forwardRef<HTMLDivElement, WindowcleanerScraperRowProps>(
  function WindowcleanerScraperRow(
    {
      className,
      options = ["The four-inch","The six-inch","The long-handled"],
      initialOption = "The four-inch",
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
          <p className="text-sm font-medium text-foreground">The scrapers</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the tin
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The scrapers live in the tin on the counter; the desk picks one for the stubborn marks before the pole goes up.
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
            ? option + ": " + (({ "The four-inch":"the handy one; lives in the back pocket.","The six-inch":"the wide one; the conservatory roof panes take it.","The long-handled":"the reachy one; for the marks above the door glass." } as Record<string, string>)[option] ?? "")
            : 'Pick the scraper for the marks; fresh blades sit under the tin.'}
        </p>
      </div>
    );
  }
);

export default WindowcleanerScraperRow;
