"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type WardrobeVerdict = "suits" | "avoid";

export interface WardrobeColourAdviceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  colour?: string;
  reason?: string;
  verdict?: WardrobeVerdict;
}

/** Wardrobe colour advice row: a colour family to wear or avoid for the session, with the reason. */
export const WardrobeColourAdviceRow = React.forwardRef<HTMLDivElement, WardrobeColourAdviceRowProps>(function WardrobeColourAdviceRow(
  { className, colour = "Soft earth tones", reason = "They sit well against the cream backdrop", verdict = "suits", ...props }, ref
) {
  const good = verdict === "suits";
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{colour}</p>
        <p className="break-words text-xs text-muted-foreground">{reason}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", good ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive")}>{good ? "Wear" : "Avoid"}</span>
    </div>
  );
});
