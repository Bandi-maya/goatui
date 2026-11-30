"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FormResult = "W" | "D" | "L";
export interface TeamFormChipsProps extends React.HTMLAttributes<HTMLOListElement> {
  /** Results oldest first. */
  recent: readonly FormResult[];
  /** Show only the latest n. */
  limit?: number;
}

const WORD: Record<FormResult, string> = { W: "Win", D: "Draw", L: "Loss" };

/** Last results as letter chips. Win is solid, draw outlined, loss dashed, so no colour is needed. The newest is on the right. */
const TeamFormChips = React.forwardRef<HTMLOListElement, TeamFormChipsProps>(({ recent, limit = 5, className, ...props }, ref) => {
  const r = recent.slice(-limit);
  return (
    <ol ref={ref} aria-label={`Recent form, oldest to newest: ${r.map((x) => WORD[x]).join(", ")}`} className={cn("flex gap-1", className)} {...props}>
      {r.map((x, i) => <li key={i} aria-hidden className={cn("flex h-7 w-7 items-center justify-center rounded-md text-xs font-semibold", x === "W" && "bg-foreground text-background", x === "D" && "border border-foreground text-foreground", x === "L" && "border border-dashed border-muted-foreground text-muted-foreground")}>{x}</li>)}
    </ol>
  );
});
TeamFormChips.displayName = "TeamFormChips";

export { TeamFormChips };
