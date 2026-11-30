"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type CakeCare = "keep-flat" | "chill" | "room-temperature";

export interface CakeTransportCareNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  care?: CakeCare;
  note?: string;
}

const LABEL: Record<CakeCare, string> = { "keep-flat": "Keep flat", chill: "Keep chilled", "room-temperature": "Room temperature" };
const TONE: Record<CakeCare, string> = {
  "keep-flat": "border-warning/40 bg-warning/10 text-warning",
  chill: "border-primary/40 bg-primary/10 text-primary",
  "room-temperature": "border-success/40 bg-success/10 text-success",
};
const DEFAULT_NOTE: Record<CakeCare, string> = {
  "keep-flat": "Carry the box on a flat surface, never on a seat. Drive slowly and avoid sharp turns.",
  chill: "Fridge it as soon as you get home and take it out one hour before serving.",
  "room-temperature": "Store in a cool room away from sun. Do not refrigerate.",
};

/** Cake transport care note row: how to carry and store the cake, with the key care instruction as a badge. */
export const CakeTransportCareNoteRow = React.forwardRef<HTMLDivElement, CakeTransportCareNoteRowProps>(function CakeTransportCareNoteRow(
  { className, care = "keep-flat", note, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <p className="min-w-0 flex-1 break-words text-sm text-foreground">{note ?? DEFAULT_NOTE[care]}</p>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[care])}>{LABEL[care]}</span>
    </div>
  );
});
