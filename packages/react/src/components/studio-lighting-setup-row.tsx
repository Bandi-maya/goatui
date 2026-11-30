"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface StudioLightingSetupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  setup?: string;
  detail?: string;
  ready?: boolean;
  onReadyChange?: (ready: boolean) => void;
}

/** Studio lighting setup row: a lighting setup with its key light position and a ready check. */
export const StudioLightingSetupRow = React.forwardRef<HTMLDivElement, StudioLightingSetupRowProps>(function StudioLightingSetupRow(
  { className, setup = "Soft Rembrandt, warm", detail = "Key light 45 degrees left, reflector right, 1/125 at f/5.6", ready = false, onReadyChange, ...props }, ref
) {
  const [on, setOn] = React.useState(ready);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{setup}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{detail}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onReadyChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Set up" : "Set up lights"}</button>
    </div>
  );
});
