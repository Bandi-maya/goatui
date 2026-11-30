"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairGuestsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Guests expected in the studio. */
  guests: StudioonairGuest[];
}

export interface StudioonairGuest {
  id: string;
  /** Guest as written. */
  label: string;
  /** Whether the guest has arrived. */
  arrived: boolean;
}

/** A studio guests row. A round initials badge for each guest, solid when arrived and dashed when not yet, and a line in words (Guests 2 of 3 arrived). States are props from the desk, display only. */
const StudioonairGuestsRow = React.forwardRef<HTMLDivElement, StudioonairGuestsRowProps>(({ guests, className, ...props }, ref) => {
  const n = guests.filter((g) => g.arrived).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{guests.map((g) => (<li key={g.id} className="flex flex-col items-center gap-1 text-xs font-semibold text-foreground"><span className={cn("flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground font-bold", g.arrived ? "bg-foreground text-card" : "border-dashed")}>{g.label.slice(0, 2).toUpperCase()}</span><span>{g.arrived ? "in" : "due"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Guests ${n} of ${guests.length} arrived`}</p>
    </div>
  );
});
StudioonairGuestsRow.displayName = "StudioonairGuestsRow";

export { StudioonairGuestsRow };
