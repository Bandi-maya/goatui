"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Announce the new lad. */
export interface NewSigningRowProps extends React.HTMLAttributes<HTMLDivElement> {
  player?: string;
  from?: string;
  gafferQuote?: string;
}

export const NewSigningRow = React.forwardRef<HTMLDivElement, NewSigningRowProps>(
  function NewSigningRow(
    {
      className,
      player = "Kofi Mensah",
      from = "Oldbury Athletic",
      gafferQuote = "He wins headers I had no business contesting, says the gaffer, beaming.",
      ...props
    },
    ref
  ) {
    const [welcomed, setWelcomed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">New signing</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            done deal
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Delighted to confirm {player} joins from {from}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">"{gafferQuote}"</p>
        <button
          type="button"
          aria-pressed={welcomed}
          onClick={() => setWelcomed((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            welcomed ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {welcomed ? "Welcomed" : "Give him a welcome"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {welcomed
            ? "Lovely. First training session is Thursday; someone show him where the good bibs are."
            : "He'll be nervous enough without a quiet group chat."}
        </p>
      </div>
    );
  }
);

export default NewSigningRow;
