"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Phones pocketed for the ceremony. */
export interface UnpluggedCeremonyRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
  photographer?: string;
}

export const UnpluggedCeremonyRow = React.forwardRef<HTMLDivElement, UnpluggedCeremonyRowProps>(
  function UnpluggedCeremonyRow(
    {
      className,
      note = "the registrar asks for phones away until the confetti",
      photographer = "Freya is covering every angle",
      ...props
    },
    ref
  ) {
    const [promised, setPromised] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Unplugged ceremony</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            phones away
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          It's an unplugged ceremony: {note}, and {photographer}.
        </p>
        <button
          type="button"
          aria-pressed={promised}
          onClick={() => setPromised((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            promised ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {promised ? "Phone stays pocketed" : "I'll keep mine pocketed"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {promised
            ? "Thank you. Every photo gets shared the week after."
            : "From confetti onwards, snap away to your heart's content."}
        </p>
      </div>
    );
  }
);

export default UnpluggedCeremonyRow;
