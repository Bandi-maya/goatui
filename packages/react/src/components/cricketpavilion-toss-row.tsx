"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionTossRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Side that won the toss. */
  winner: string;
  /** What the winner chose. */
  choice: "bat" | "field";
}


/** A toss result row. A round coin mark with the winner initial and the choice in words, and a line in words (Toss Village won, chose to bat, or Toss Village won, chose to field). The result is a prop from the desk, display only. */
const CricketpavilionTossRow = React.forwardRef<HTMLDivElement, CricketpavilionTossRowProps>(({ winner, choice, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-center gap-3 border-border", className)} {...props}>
    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-foreground text-sm font-bold text-card">{winner.slice(0, 1).toUpperCase()}</span>
    <p role="status" className="text-sm font-bold text-foreground">{`Toss ${winner} won, chose to ${choice}`}</p>
  </div>
));
CricketpavilionTossRow.displayName = "CricketpavilionTossRow";

export { CricketpavilionTossRow };
