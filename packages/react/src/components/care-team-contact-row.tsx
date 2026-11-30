"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CareTeamContactRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Person's name. */
  name: string;
  /** Role, for example Ward nurse. */
  role: string;
  /** Extension text, for example 4120. */
  extension: string;
  /** Whether the person is on shift now. Supplied by the parent. */
  onShift: boolean;
  /** Shift end or return text, for example 7:00 pm or Mon. */
  shiftNote: string;
  /** Called when Ask for a call back is pressed. */
  onRequest?: () => void;
}

/** A care team contact row. Initials in a square, name, role and extension, a shift state in words (On shift until 7:00 pm, Off shift, back Mon) and an Ask for a call back button only while the person is on shift. */
const CareTeamContactRow = React.forwardRef<HTMLDivElement, CareTeamContactRowProps>(({ name, role, extension, onShift, shiftNote, onRequest, className, ...props }, ref) => {
  const initials = name.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", onShift ? "border-border" : "border-dashed border-border", className)} {...props}>
      <span aria-hidden className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-sm font-bold", onShift ? "bg-foreground text-background" : "text-foreground")}>{initials}</span>
      <div className="min-w-[8rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{name}</p>
        <p className="text-xs text-muted-foreground">{role}, ext {extension}</p>
        <p className="text-xs font-semibold text-foreground">{onShift ? `On shift until ${shiftNote}` : `Off shift, back ${shiftNote}`}</p>
      </div>
      {onShift && <button type="button" onClick={onRequest} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Ask for a call back</button>}
    </div>
  );
});
CareTeamContactRow.displayName = "CareTeamContactRow";

export { CareTeamContactRow };
