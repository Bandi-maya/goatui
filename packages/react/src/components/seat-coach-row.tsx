"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SeatKind = "window" | "aisle" | "table";

export interface SeatCoachRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coach label, for example C. */
  coach: string;
  /** Seat label, for example 42. */
  seat?: string;
  /** Seat kind. */
  kind?: SeatKind;
  /** Whether the seat is reserved. When false it reads No seat reserved. */
  reserved: boolean;
  /** Extra note, for example Facing the direction of travel. */
  note?: string;
}

const KW: Record<SeatKind, string> = { window: "Window seat", aisle: "Aisle seat", table: "Table seat" };

/** A seat and coach row. The coach and seat in two bordered badges, the kind in words (Window seat, Aisle seat, Table seat) and the state (Seat reserved, No seat reserved) with a mark. A primary frame when reserved. Values are props. */
const SeatCoachRow = React.forwardRef<HTMLDivElement, SeatCoachRowProps>(({ coach, seat, kind, reserved, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-3", reserved ? "border-primary" : "border-border", className)} {...props}>
    <div aria-hidden className="flex gap-1.5"><span className="flex h-10 min-w-[2.5rem] items-center justify-center rounded-md border-2 border-foreground px-1 text-sm font-semibold text-foreground">{coach}</span>{reserved && seat && <span className="flex h-10 min-w-[2.5rem] items-center justify-center rounded-md border-2 border-border px-1 text-sm font-semibold text-foreground">{seat}</span>}</div>
    <div className="min-w-0"><p className="text-sm font-semibold text-foreground">Coach {coach}{reserved && seat ? `, seat ${seat}` : ""}</p>{reserved && kind && <p className="text-xs text-muted-foreground">{KW[kind]}</p>}<p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{reserved && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{reserved ? "Seat reserved" : "No seat reserved"}</p>{note && <p className="break-words text-xs text-muted-foreground">{note}</p>}</div>
  </div>
));
SeatCoachRow.displayName = "SeatCoachRow";

export { SeatCoachRow };
