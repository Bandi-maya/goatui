"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LaunchWindow = "open" | "closing" | "closed";

export interface TideLaunchWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Launch point name. */
  launch: string;
  /** Window start time text. */
  start: string;
  /** Window end time text. */
  end: string;
  /** Tide height in metres at the start. */
  heightM: number;
  /** Window state, set by the operator. */
  state: LaunchWindow;
}

const WIN: Record<LaunchWindow, { word: string; frame: string }> = {
  open: { word: "Launch window open", frame: "border-success" },
  closing: { word: "Window closing soon", frame: "border-warning" },
  closed: { word: "Window closed", frame: "border-border" },
};

/** A tide window launch row. Launch point, the time range and tide height, and the window state in words (Launch window open, Window closing soon, Window closed) with a frame from the success, warning and plain tokens. Times and state come from the parent. */
const TideLaunchWindowRow = React.forwardRef<HTMLDivElement, TideLaunchWindowRowProps>(({ launch, start, end, heightM, state, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-md border-2 bg-card p-3", WIN[state].frame, className)} {...props}>
    <div className="min-w-[8rem]"><p className="break-words text-sm font-semibold text-foreground">{launch}</p><p className="text-xs text-muted-foreground">{start} to {end}, tide {heightM} m</p></div>
    <p role="status" className="text-xs font-semibold text-foreground">{WIN[state].word}</p>
  </div>
));
TideLaunchWindowRow.displayName = "TideLaunchWindowRow";

export { TideLaunchWindowRow };
