"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ShotListItemRowPropsExtra2 extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  shot?: string;
  framing?: string;
  captured?: boolean;
  onCapturedChange?: (captured: boolean) => void;
}

/** Shot list item row: a planned shot with its framing and a captured toggle. */
export const ShotListItemRowExtra2 = React.forwardRef<HTMLDivElement, ShotListItemRowPropsExtra2>(function ShotListItemRowExtra2(
  { className, shot = "Couple laughing on the old stone steps", framing = "Wide, 35 mm, eye level", captured = false, onCapturedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(captured);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", on ? "text-muted-foreground line-through" : "text-foreground")}>{shot}</p>
        <p className="break-words text-xs text-muted-foreground">{framing}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onCapturedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Captured" : "Capture"}</button>
    </div>
  );
});
