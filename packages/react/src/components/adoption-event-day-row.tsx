"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Saturday at the park: half the month's adoptions happen offsite. */
export interface AdoptionEventDayRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRsvp"> {
  eventLabel?: string;
  initialCount?: number;
  onRsvp?: (count: number) => void;
}

export const AdoptionEventDayRow = React.forwardRef<HTMLDivElement, AdoptionEventDayRowProps>(
  function AdoptionEventDayRow(
    {
      className,
      eventLabel = "Adoption day, Sample Park, 11 to 3",
      initialCount = 6,
      onRsvp,
      ...props
    },
    ref
  ) {
    const [count, setCount] = React.useState(initialCount);
    const [going, setGoing] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">{eventLabel}</p>
        <p role="status" aria-live="polite" className="mt-0.5 text-xs tabular-nums text-muted-foreground">
          {count} {count === 1 ? "pet" : "pets"} attending{going ? ", you are helping" : ""}.
        </p>
        <button
          type="button"
          aria-pressed={going}
          onClick={() => {
            const next = !going;
            setGoing(next);
            setCount(count + (next ? 1 : -1));
            if (next) onRsvp?.(count + 1);
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            going
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {going ? "Cancel RSVP" : "Count me in"}
        </button>
        <p className="mt-2 text-xs text-muted-foreground">
          Bring shade, water, and the calm ones first.
        </p>
      </div>
    );
  }
);

export default AdoptionEventDayRow;
