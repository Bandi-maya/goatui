"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export type AdoptionStepState = "done" | "current" | "todo";

export interface AdoptionChecklistRowProps extends React.HTMLAttributes<HTMLDivElement> {
  step?: string;
  detail?: string;
  state?: AdoptionStepState;
}

/** Adoption checklist row: one application step with done/current/todo state. */
export const AdoptionChecklistRow = React.forwardRef<HTMLDivElement, AdoptionChecklistRowProps>(function AdoptionChecklistRow(
  { className, step = "Home visit", detail = "Shelter volunteer checks the space", state = "current", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span
        aria-hidden="true"
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-full border",
          state === "done" ? "border-success bg-success text-success-foreground" : state === "current" ? "border-primary bg-primary/15 text-primary" : "border-border bg-background"
        )}
      >
        {state === "done" ? <TickIcon size={10} /> : state === "current" ? <span className="size-1.5 rounded-full bg-current" /> : null}
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", state === "done" ? "text-muted-foreground line-through" : "text-foreground")}>{step}</p>
        {detail && <p className="break-words text-xs text-muted-foreground">{detail}</p>}
      </div>
      <span className={cn("shrink-0 text-xs font-medium capitalize", state === "current" ? "text-primary" : "text-muted-foreground")}>
        {state === "todo" ? "Up next" : state}
      </span>
    </div>
  );
});
