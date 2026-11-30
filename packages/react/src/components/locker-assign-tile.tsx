"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockerAssignTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Locker number text. */
  number: string;
  bank?: string;
  /** Who holds it. Leave out when free. */
  assignedTo?: string;
  /** Date it is held until, as text. */
  until?: string;
  onAssign?: () => void;
  onRelease?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** One locker. A big number, the bank, and a plain state: Free with a dashed border, or Assigned to a name with an end date. The button fits the state, Assign to me or Release. */
const LockerAssignTile = React.forwardRef<HTMLDivElement, LockerAssignTileProps>(({ number, bank, assignedTo, until, onAssign, onRelease, className, ...props }, ref) => {
  const free = !assignedTo;
  return (
    <div ref={ref} className={cn("w-full max-w-[11rem] rounded-md border-2 bg-card p-3", free ? "border-dashed border-border" : "border-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">{bank ?? "Locker"}</p>
      <p className="text-3xl font-semibold tabular-nums text-foreground">{number}</p>
      <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{free ? <path d="M6 9V6a4 4 0 017.5-2M4.5 9h11v8h-11z" /> : <path d="M6 9V6a4 4 0 018 0v3M4.5 9h11v8h-11z" />}</svg>{free ? "Free" : "Assigned"}</p>
      <p className="min-h-4 break-words text-xs text-muted-foreground">{free ? "" : `${assignedTo}${until ? `, until ${until}` : ""}`}</p>
      {free && onAssign && <button type="button" onClick={onAssign} className={cn("mt-2 min-h-10 w-full rounded-md border-2 border-foreground bg-foreground px-2 text-sm font-semibold text-background", focus)}>Assign to me</button>}
      {!free && onRelease && <button type="button" onClick={onRelease} className={cn("mt-2 min-h-10 w-full rounded-md border-2 border-foreground px-2 text-sm font-semibold text-foreground", focus)}>Release</button>}
    </div>
  );
});
LockerAssignTile.displayName = "LockerAssignTile";

export { LockerAssignTile };
