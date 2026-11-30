"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type BackdropTone = "neutral" | "primary" | "success" | "warning" | "destructive";

export interface BackdropColorChoiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  backdrop?: string;
  tone?: BackdropTone;
  chosen?: boolean;
  onChosenChange?: (chosen: boolean) => void;
}

const SWATCH: Record<BackdropTone, string> = {
  neutral: "bg-muted",
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};

/** Backdrop colour choice row: a studio backdrop with its swatch and a chosen toggle. */
export const BackdropColorChoiceRow = React.forwardRef<HTMLDivElement, BackdropColorChoiceRowProps>(function BackdropColorChoiceRow(
  { className, backdrop = "Seamless paper, storm grey", tone = "neutral", chosen = false, onChosenChange, ...props }, ref
) {
  const [on, setOn] = React.useState(chosen);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span role="img" aria-label={`${tone} swatch`} className={cn("h-6 w-6 shrink-0 rounded-md border border-border", SWATCH[tone])} />
      <p className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">{backdrop}</p>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onChosenChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Chosen" : "Choose"}</button>
    </div>
  );
});
