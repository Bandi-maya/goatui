"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The house drummer will sit in for a pint. */
export interface MicHouseDrummerRowProps extends React.HTMLAttributes<HTMLDivElement> {
  drummer?: string;
  price?: string;
  note?: string;
}

export const MicHouseDrummerRow = React.forwardRef<HTMLDivElement, MicHouseDrummerRowProps>(
  function MicHouseDrummerRow(
    {
      className,
      drummer = "Big Al",
      price = "a pint of the dark stuff",
      note = "he knows every pub standard and reads a chord chart at fifty paces",
      ...props
    },
    ref
  ) {
    const [booked, setBooked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Need a drummer?</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {drummer} sits in for {price}: {note}.
        </p>
        <button
          type="button"
          aria-pressed={booked}
          onClick={() => setBooked((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            booked ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {booked ? "Al's got you" : "Book Al for my slot"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {booked
            ? "He'll find you before you go on. Have your songs written down, even scruffy."
            : "He plays most weeks. Book him early, he is popular and he is seventy-one."}
        </p>
      </div>
    );
  }
);

export default MicHouseDrummerRow;
