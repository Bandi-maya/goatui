"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TripShareContactRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  relation?: string;
  shared?: boolean;
  onSharedChange?: (shared: boolean) => void;
}

/** Trip share contact row: a trusted contact who can follow the live trip, with a share toggle. */
export const TripShareContactRow = React.forwardRef<HTMLDivElement, TripShareContactRowProps>(function TripShareContactRow(
  { className, name = "Lakshmi Devi", relation = "Mother", shared = false, onSharedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(shared);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name}</p>
        <p className="break-words text-xs text-muted-foreground">{on ? `${relation} · Following your trip live` : relation}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onSharedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Sharing" : "Share trip"}</button>
    </div>
  );
});
