"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TurnKind = "left" | "right" | "straight" | "slight-left" | "slight-right" | "uturn" | "roundabout" | "arrive";

export interface TurnInstructionCardProps extends React.HTMLAttributes<HTMLDivElement> {
  kind: TurnKind;
  /** Distance to the turn, for example 300 m. */
  distance: string;
  /** Street name or place. */
  street: string;
  /** Next turn preview, for example Then turn right in 120 m. */
  then?: string;
}

const PATHS: Record<TurnKind, string> = {
  left: "M14 17V9H6M10 5L6 9l4 4",
  right: "M6 17V9h8M10 5l4 4-4 4",
  straight: "M10 17V4M6 8l4-4 4 4",
  "slight-left": "M13 17V10L7 5M7 10V5h5",
  "slight-right": "M7 17V10l6-5M13 10V5H8",
  uturn: "M6 17V8a4 4 0 018 0v3M11 9l3 3 3-3",
  roundabout: "M10 17v-3M10 14a4 4 0 110-8 4 4 0 010 8M6 6L4 4",
  arrive: "M10 3a5 5 0 015 5c0 4-5 9-5 9S5 12 5 8a5 5 0 015-5zM10 6.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z",
};
const WORD: Record<TurnKind, string> = { left: "Turn left", right: "Turn right", straight: "Continue straight", "slight-left": "Bear left", "slight-right": "Bear right", uturn: "Make a U-turn", roundabout: "Take the roundabout", arrive: "Arrive" };

/** A turn by turn instruction. A large arrow glyph, the distance to the turn, the action in words, the street, and an optional preview of the next turn. Arrows are drawn with strokes only, and left and right are mirrored shapes with the words beside them. */
const TurnInstructionCard = React.forwardRef<HTMLDivElement, TurnInstructionCardProps>(({ kind, distance, street, then, className, ...props }, ref) => (
  <div ref={ref} role="status" aria-live="polite" className={cn("w-full max-w-sm rounded-md border-2 border-foreground bg-card p-3", className)} {...props}>
    <div className="flex items-center gap-3">
      <span aria-hidden className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-foreground text-background"><svg viewBox="0 0 20 20" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={PATHS[kind]} /></svg></span>
      <div className="min-w-0 flex-1"><p className="text-2xl font-semibold tabular-nums leading-tight text-foreground">{distance}</p><p className="text-sm font-semibold text-foreground">{WORD[kind]}</p><p className="break-words text-sm text-muted-foreground">{kind === "arrive" ? "at " : "onto "}{street}</p></div>
    </div>
    {then && <p className="mt-2 border-t border-border pt-1.5 text-xs text-muted-foreground">{then}</p>}
  </div>
));
TurnInstructionCard.displayName = "TurnInstructionCard";

export { TurnInstructionCard };
