"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LyricLineRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** The lyric line. */
  line: string;
  /** Time text, for example 1:12. */
  time: string;
  state: "past" | "current" | "upcoming";
}

/** One line of synced lyrics, as a button that seeks to its time. The current line is larger and bold with a bar and aria-current, past lines are muted and upcoming lines are normal, so the highlight is size, weight and a bar and not colour alone. */
const LyricLineRow = React.forwardRef<HTMLButtonElement, LyricLineRowProps>(({ line, time, state, className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} aria-current={state === "current" ? "true" : undefined} className={cn("flex w-full max-w-md items-baseline gap-3 rounded-md border-l-4 px-3 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", state === "current" ? "border-foreground text-xl font-bold text-foreground" : state === "past" ? "border-transparent text-sm text-muted-foreground" : "border-transparent text-base text-foreground", className)} {...props}>
    <span className="shrink-0 text-xs font-normal tabular-nums text-muted-foreground">{time}</span><span className="min-w-0 flex-1">{line}</span>
  </button>
));
LyricLineRow.displayName = "LyricLineRow";

export { LyricLineRow };
