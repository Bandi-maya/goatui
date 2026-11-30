"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The little things a new walker should know before the first walk. */
export interface PetQuirksRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSave"> {
  petName?: string;
  quirks?: string[];
  onSave?: (quirks: string[]) => void;
}

export const PetQuirksRow = React.forwardRef<HTMLDivElement, PetQuirksRowProps>(
  function PetQuirksRow(
    {
      className,
      petName = "Sample Dog",
      quirks = ["Barks at the mail carrier", "Loves puddles", "Scared of skateboards"],
      onSave,
      ...props
    },
    ref
  ) {
    const [saved, setSaved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">{petName}'s quirks</p>
        <ul className="mt-2 space-y-1">
          {quirks.map((q) => (
            <li key={q} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
              {q}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            setSaved(true);
            onSave?.(quirks);
          }}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
        >
          {saved ? "Shared with walker" : "Share with walker"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved
            ? "Your walker sees this list before every walk."
            : "Quirks travel with the booking, not just the first walk."}
        </p>
      </div>
    );
  }
);

export default PetQuirksRow;
