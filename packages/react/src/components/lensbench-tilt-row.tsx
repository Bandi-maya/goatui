"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchTiltRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Height difference between the two sides in millimetres. Positive when the right side sits higher. */
  tiltMm: number;
  /** Most the stall lists as level, in millimetres. */
  limitMm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** An arm tilt row. A scale from left higher to right higher with a mark at the middle and a marker at the measured difference, and the result in words (Level, Right side 2 mm higher, Left side 3 mm higher, over the 1 mm limit). The frame turns to the warning token over the limit. Numbers are props from the bench, nothing is advised. */
const LensbenchTiltRow = React.forwardRef<HTMLDivElement, LensbenchTiltRowProps>(({ tiltMm, limitMm, className, ...props }, ref) => {
  const top = Math.max(Math.abs(tiltMm), limitMm, 1);
  const over = Math.abs(tiltMm) > limitMm;
  const pos = 50 + (tiltMm / top) * 50;
  const word = tiltMm === 0 ? "Level" : `${tiltMm > 0 ? "Right" : "Left"} side ${Math.abs(tiltMm)} mm higher`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div className="flex justify-between text-xs text-muted-foreground"><span>Left higher</span><span>Right higher</span></div>
      <div role="meter" aria-label="Arm tilt" aria-valuemin={-top} aria-valuemax={top} aria-valuenow={tiltMm} className="relative mt-1 h-3 w-full rounded-md border-2 border-foreground bg-card"><span aria-hidden className="absolute -top-1 left-1/2 h-5 w-0.5 bg-foreground" /><span aria-hidden className="absolute -top-1 h-5 w-2 -translate-x-1/2 rounded-md border-2 border-foreground bg-foreground" style={{ left: `${pos}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`${word}${over ? `, over the ${limitMm} mm limit` : ""}`}</p>
    </div>
  );
});
LensbenchTiltRow.displayName = "LensbenchTiltRow";

export { LensbenchTiltRow };
