"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface OwnerWaitingRoomRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  owner?: string;
  pet?: string;
  state?: "waiting" | "called" | "with-vet";
}

/** Owner waiting room row: an owner and pet with where they are and whether they are waiting, called through or with the vet. */
export const OwnerWaitingRoomRow = React.forwardRef<HTMLDivElement, OwnerWaitingRoomRowProps>(function OwnerWaitingRoomRow(
  { className, owner = "Kavya Reddy", pet = "With Biscuit, beagle", state = "waiting", ...props }, ref
) {
  const labels = { waiting: "Waiting", called: "Called through", "with-vet": "With the vet" } as const;
  const tone = { waiting: "border-border bg-muted text-muted-foreground", called: "border-warning/40 bg-warning/10 text-warning", "with-vet": "border-primary/40 bg-primary/10 text-primary" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{owner}</p>
        <p className="break-words text-xs text-muted-foreground">{pet}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[state])}>{labels[state]}</span>
    </div>
  );
});
