"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BoardingState = "waiting" | "boarding" | "closed";

export interface BoardingGroupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Group label, for example B. */
  group: string;
  /** Who is in the group, for example Vehicles, row 3 to 6. */
  who: string;
  /** Boarding state, set by the operator feed in the parent. */
  state: BoardingState;
  /** Boarding start text, shown while waiting. */
  starts?: string;
}

const BSW: Record<BoardingState, string> = { waiting: "Waiting", boarding: "Boarding now", closed: "Boarding closed" };

/** A boarding group row. The group label in a bordered badge, who is in it, and the state in words (Waiting, Boarding now, Boarding closed) with a frame from the plain, primary and destructive tokens. The state is a prop. */
const BoardingGroupRow = React.forwardRef<HTMLDivElement, BoardingGroupRowProps>(({ group, who, state, starts, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-3", state === "boarding" ? "border-primary" : state === "closed" ? "border-destructive" : "border-border", className)} {...props}>
    <span aria-hidden className="flex h-10 min-w-[2.5rem] shrink-0 items-center justify-center rounded-md border-2 border-foreground px-1 text-sm font-semibold text-foreground">{group}</span>
    <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">Group {group}</p><p className="break-words text-xs text-muted-foreground">{who}</p><p role="status" className="text-xs font-semibold text-foreground">{BSW[state]}{state === "waiting" && starts ? `, starts ${starts}` : ""}</p></div>
  </div>
));
BoardingGroupRow.displayName = "BoardingGroupRow";

export { BoardingGroupRow };
