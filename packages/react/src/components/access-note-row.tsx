"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type AccessKind = "ground" | "stairs" | "lift";

export interface AccessNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Address or building. */
  place: string;
  /** Access type. */
  kind: AccessKind;
  /** Floors up, used for stairs and lift. */
  floor?: number;
  /** Lift inner size text, for example 110 x 210 cm. */
  liftSize?: string;
  /** Carry distance in metres from the van. */
  carry?: number;
  /** Customer note. */
  note?: string;
}

/** A stairs and lift access note row. Place, the access in words (Ground floor, no steps, Stairs, floor 3, Lift to floor 3, inner size 110 x 210 cm), the carry distance and a customer note. A plain frame, the facts are all props. */
const AccessNoteRow = React.forwardRef<HTMLDivElement, AccessNoteRowProps>(({ place, kind, floor, liftSize, carry, note, className, ...props }, ref) => {
  const lead = kind === "ground" ? "Ground floor, no steps" : kind === "stairs" ? `Stairs${floor !== undefined ? `, floor ${floor}` : ""}` : `Lift${floor !== undefined ? ` to floor ${floor}` : ""}${liftSize ? `, inner size ${liftSize}` : ""}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{place}</p>
      <p className="text-xs font-semibold text-foreground">{lead}</p>
      {carry !== undefined && <p className="text-xs text-muted-foreground">Carry distance {carry} m</p>}
      {note && <p className="mt-0.5 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
AccessNoteRow.displayName = "AccessNoteRow";

export { AccessNoteRow };
