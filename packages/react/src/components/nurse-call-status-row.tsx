"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type NurseCallState = "idle" | "waiting" | "coming";

export interface NurseCallStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Call state. */
  state: NurseCallState;
  /** Minutes since the call was sent. Supplied by the parent. */
  waitingMinutes?: number;
  /** Called when Call nurse is pressed. */
  onCall?: () => void;
  /** Called when Cancel call is pressed. */
  onCancel?: () => void;
}

/** A nurse call status row. The state in words (No call active, Call sent, waiting 3 min, A nurse is on the way), a button to call or cancel, and a fixed line that points to the emergency button for urgent help. The parent keeps the clock. */
const NurseCallStatusRow = React.forwardRef<HTMLDivElement, NurseCallStatusRowProps>(({ state, waitingMinutes = 0, onCall, onCancel, className, ...props }, ref) => {
  const word = state === "idle" ? "No call active" : state === "waiting" ? `Call sent, waiting ${waitingMinutes} min` : "A nurse is on the way";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", state === "idle" ? "border-border" : "border-foreground", className)} {...props}>
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-[10rem] flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Nurse call</p>
          <p role="status" className={cn("mt-1 inline-flex rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", state === "idle" ? "border-border bg-muted text-foreground" : state === "waiting" ? "border-dashed border-foreground text-foreground" : "border-foreground bg-foreground text-background")}>{word}</p>
        </div>
        {state === "idle" ? <button type="button" onClick={onCall} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Call nurse</button> : <button type="button" onClick={onCancel} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Cancel call</button>}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">For an emergency, press the emergency button on the wall.</p>
    </div>
  );
});
NurseCallStatusRow.displayName = "NurseCallStatusRow";

export { NurseCallStatusRow };
