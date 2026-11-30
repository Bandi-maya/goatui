"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The librarian's pick of the week, in their own words. */
export interface LibrarianPickRowProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  author?: string;
  librarian?: string;
  reason?: string;
}

export const LibrarianPickRow = React.forwardRef<HTMLDivElement, LibrarianPickRowProps>(
  function LibrarianPickRow(
    {
      className,
      title = "The Lighthouse Ledger",
      author = "Fenella Marsh",
      librarian = "Priya",
      reason = "A mystery where every clue is a recipe. I read it in one sitting and cooked chapter four.",
      ...props
    },
    ref
  ) {
    const [kept, setKept] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {librarian}'s pick of the week
        </p>
        <p className="mt-1 text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{author}</p>
        <p className="mt-2 rounded-md bg-muted px-3 py-2 text-xs text-foreground">"{reason}"</p>
        <button
          type="button"
          aria-pressed={kept}
          onClick={() => setKept((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            kept ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {kept ? "On your reading note" : "Keep this pick"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {kept ? "Kept. Ask at the desk and we will find you a copy." : "A new pick lands every Monday."}
        </p>
      </div>
    );
  }
);

export default LibrarianPickRow;
