"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type CustomsState = "not-started" | "done" | "officer-check";

export interface CustomsDeclarationStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  traveller?: string;
  state?: CustomsState;
  onStart?: () => void;
}

const LABEL: Record<CustomsState, string> = { "not-started": "Not started", done: "Done", "officer-check": "Officer check" };
const TONE: Record<CustomsState, string> = {
  "not-started": "border-warning/40 bg-warning/10 text-warning",
  done: "border-success/40 bg-success/10 text-success",
  "officer-check": "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Customs declaration status row: the arrival declaration for a traveller and whether it needs doing. */
export const CustomsDeclarationStatusRow = React.forwardRef<HTMLDivElement, CustomsDeclarationStatusRowProps>(function CustomsDeclarationStatusRow(
  { className, traveller = "Meera Rao", state = "not-started", onStart, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{traveller}</p>
        <p className="text-xs text-muted-foreground">Arrival declaration</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[state])}>{LABEL[state]}</span>
      {state === "not-started" ? <button type="button" onClick={onStart} className={cn("shrink-0 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Start</button> : null}
    </div>
  );
});
