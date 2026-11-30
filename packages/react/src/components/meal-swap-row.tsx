"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MealSwapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Slot text, for example Thursday dinner. */
  slot: string;
  current: string;
  suggestion: string;
  /** Why the swap helps, one line. */
  reason: string;
  onSwap?: () => void;
  onKeep?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A suggested swap for a planned meal. The slot, the current meal struck through next to the suggestion with a chevron between them, the reason in a line, and Swap and Keep buttons. After a choice the row says Swapped or Kept. */
const MealSwapRow = React.forwardRef<HTMLDivElement, MealSwapRowProps>(({ slot, current, suggestion, reason, onSwap, onKeep, className, ...props }, ref) => {
  const [choice, setChoice] = React.useState<"swap" | "keep" | undefined>();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{slot}</p>
      <div className="mt-1 flex items-center gap-2">
        <p className={cn("min-w-0 flex-1 break-words text-sm", choice === "swap" ? "text-muted-foreground line-through" : "font-semibold text-foreground")}>{current}</p>
        <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg>
        <p className={cn("min-w-0 flex-1 break-words text-sm", choice === "keep" ? "text-muted-foreground line-through" : "font-semibold text-foreground")}>{suggestion}</p>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{reason}</p>
      <div className="mt-2 flex items-center gap-2">
        {choice ? <p className="text-sm font-semibold text-foreground" aria-live="polite">{choice === "swap" ? "Swapped" : "Kept"}</p> : <>
          <button type="button" onClick={() => { setChoice("swap"); onSwap?.(); }} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Swap</button>
          <button type="button" onClick={() => { setChoice("keep"); onKeep?.(); }} className={cn("min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>Keep</button>
        </>}
      </div>
    </div>
  );
});
MealSwapRow.displayName = "MealSwapRow";

export { MealSwapRow };
