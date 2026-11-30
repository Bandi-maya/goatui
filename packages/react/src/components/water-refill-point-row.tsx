"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type WaterQuality = "drinkable" | "treat" | "not-drinkable";

export interface WaterRefillPointRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Point name. */
  name: string;
  /** Kind text, for example Tap or Spring. */
  kind: string;
  /** Distance from camp in km. */
  distanceKm: number;
  /** Water quality. */
  quality: WaterQuality;
}

const Q: Record<WaterQuality, { word: string; cls: string }> = {
  drinkable: { word: "Safe to drink", cls: "border-success" },
  treat: { word: "Treat before drinking", cls: "border-warning" },
  "not-drinkable": { word: "Not for drinking", cls: "border-destructive" },
};

/** A water refill point row. Name, kind and distance, and the quality in words (Safe to drink, Treat before drinking, Not for drinking) with a drop mark and a coloured frame from the success, warning and destructive tokens. */
const WaterRefillPointRow = React.forwardRef<HTMLDivElement, WaterRefillPointRowProps>(({ name, kind, distanceKm, quality, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-3", Q[quality].cls, className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2.5c3 4 5 6.5 5 9a5 5 0 01-10 0c0-2.5 2-5 5-9z" /></svg>
    <div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold text-foreground">{name}</p><p className="text-xs text-muted-foreground">{kind}, {distanceKm} km from camp</p></div>
    <p role="status" className="max-w-[8rem] text-right text-xs font-semibold text-foreground">{Q[quality].word}</p>
  </div>
));
WaterRefillPointRow.displayName = "WaterRefillPointRow";

export { WaterRefillPointRow };
