"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type CoolantLevel = "low" | "ok" | "full";

export interface CoolantLevelCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  level?: CoolantLevel;
  toppedUp?: boolean;
  onToppedUpChange?: (toppedUp: boolean) => void;
}

const TONE: Record<CoolantLevel, string> = {
  low: "border-destructive/40 bg-destructive/10 text-destructive",
  ok: "border-success/40 bg-success/10 text-success",
  full: "border-success/40 bg-success/10 text-success",
};

/** Coolant level check row: the level found, with a topped up toggle when it was low. */
export const CoolantLevelCheckRow = React.forwardRef<HTMLDivElement, CoolantLevelCheckRowProps>(function CoolantLevelCheckRow(
  { className, level = "low", toppedUp = false, onToppedUpChange, ...props }, ref
) {
  const [on, setOn] = React.useState(toppedUp);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">Coolant level</p>
        <span className={cn("mt-0.5 inline-block rounded-full border px-2 py-0.5 text-xs font-medium capitalize", on ? "border-success/40 bg-success/10 text-success" : TONE[level])}>{on ? "Topped up" : level}</span>
      </div>
      {level === "low" ? (
        <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onToppedUpChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Done" : "Mark topped up"}</button>
      ) : null}
    </div>
  );
});
